import cloud from 'wx-server-sdk'

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

export async function main(event: {
  action: string
  conversationId?: string
  content?: string
  type?: string
  page?: number
  pageSize?: number
  extra?: Record<string, unknown>
}) {
  const wxCtx = cloud.getWXContext()
  const openid = wxCtx.OPENID
  const { action } = event

  switch (action) {
    case 'conversations': {
      const res = await db.collection('conversations')
        .where({ participants: openid })
        .orderBy('updatedAt', 'desc')
        .get()
      return { code: 0, data: res.data, message: 'ok' }
    }

    case 'messages': {
      const { conversationId, page = 1, pageSize = 20 } = event
      const res = await db.collection('messages')
        .where({ conversationId })
        .orderBy('createdAt', 'desc')
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .get()
      return {
        code: 0,
        data: { list: res.data.reverse(), hasMore: res.data.length === pageSize },
        message: 'ok'
      }
    }

    case 'send': {
      const { conversationId, content, type = 'text', extra } = event
      if (!conversationId || !content) {
        return { code: -1, data: null, message: '参数不完整' }
      }

      const msg = {
        conversationId,
        senderId: openid,
        content,
        type,
        status: 'sent',
        createdAt: Date.now(),
        ...(extra || {})
      }
      const res = await db.collection('messages').add({ data: msg })

      // 更新会话
      await db.collection('conversations').doc(conversationId).update({
        data: {
          lastMessage: { _id: res._id, ...msg },
          updatedAt: Date.now(),
          unreadCount: _.inc(1)
        }
      })

      return { code: 0, data: { _id: res._id, ...msg }, message: 'ok' }
    }

    case 'markRead': {
      const { conversationId } = event
      await db.collection('conversations').doc(conversationId as string).update({
        data: { unreadCount: 0 }
      })
      return { code: 0, data: null, message: 'ok' }
    }

    case 'notifications': {
      const { page = 1 } = event
      const res = await db.collection('notifications')
        .where({ userId: openid })
        .orderBy('createdAt', 'desc')
        .skip((page - 1) * 20)
        .limit(20)
        .get()
      return {
        code: 0,
        data: { list: res.data, hasMore: res.data.length === 20 },
        message: 'ok'
      }
    }

    default:
      return { code: -1, data: null, message: '未知操作' }
  }
}
