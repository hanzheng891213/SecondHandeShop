import cloud from 'wx-server-sdk'

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

export async function main(event: { code: string }) {
  const wxCtx = cloud.getWXContext()
  const openid = wxCtx.OPENID
  const users = db.collection('users')
  const { data: exist } = await users.where({ openid }).get()

  let user: Record<string, unknown>

  if (exist.length === 0) {
    user = {
      openid,
      nickname: '新用户',
      avatar: '',
      phone: '',
      university: '',
      campus: '',
      creditScore: 100,
      verified: false,
      verificationStatus: 'none',
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    const result = await users.add({ data: user })
    user._id = result._id
  } else {
    user = exist[0] as Record<string, unknown>
  }

  return {
    code: 0,
    data: { token: openid, user },
    message: 'ok'
  }
}
