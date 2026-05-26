import cloud from 'wx-server-sdk'

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

/** 云函数 - 获取云存储上传链接（可选，也可前端直接上传） */
export async function main() {
  return {
    code: 0,
    data: { message: 'upload cloud function placeholder' },
    message: 'ok'
  }
}
