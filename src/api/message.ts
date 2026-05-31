import { callCloudFunction, isCloudReady } from './cloud'
import { mockConversations, mockMessages, mockNotifications } from './mock'
import type { Conversation, Message, Notification } from '@/types'

export const messageApi = {
  /** 获取会话列表 */
  getConversations() {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: mockConversations, message: 'ok (mock)' })
    }
    return callCloudFunction<Conversation[]>('message', { action: 'conversations' })
  },

  /** 获取消息列表 */
  getMessages(conversationId: string, page = 1, pageSize = 20) {
    if (!isCloudReady()) {
      const msgs = mockMessages[conversationId] || []
      // 消息按时间正序（旧消息在前），分页取最新的
      const sorted = [...msgs].sort((a, b) => a.createdAt - b.createdAt)
      const total = sorted.length
      const start = Math.max(0, total - page * pageSize)
      const list = sorted.slice(start, total)
      return Promise.resolve({
        code: 0,
        data: { list, hasMore: start > 0 },
        message: 'ok (mock)'
      })
    }
    return callCloudFunction<{ list: Message[]; hasMore: boolean }>('message', {
      action: 'messages',
      conversationId,
      page,
      pageSize
    })
  },

  /** 发送消息 */
  sendMessage(conversationId: string, content: string, type = 'text', _extra?: Record<string, unknown>) {
    if (!isCloudReady()) {
      const newMsg: Message = {
        _id: 'mock_msg_' + Date.now(),
        conversationId,
        senderId: 'dev_user_001',
        receiverId: 'dev_user_002',
        content, type, status: 'sent',
        createdAt: Date.now()
      }
      if (!mockMessages[conversationId]) mockMessages[conversationId] = []
      mockMessages[conversationId].push(newMsg)
      return Promise.resolve({ code: 0, data: newMsg, message: 'ok (mock)' })
    }
    return callCloudFunction<Message>('message', {
      action: 'send',
      conversationId,
      content,
      type,
      extra: _extra
    })
  },

  /** 标记已读 */
  markAsRead(_conversationId: string) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: undefined, message: 'ok (mock)' })
    }
    return callCloudFunction<void>('message', { action: 'markRead', conversationId: _conversationId })
  },

  /** 获取系统通知 */
  getNotifications(_page = 1) {
    if (!isCloudReady()) {
      return Promise.resolve({
        code: 0,
        data: { list: mockNotifications, hasMore: false },
        message: 'ok (mock)'
      })
    }
    return callCloudFunction<{ list: Notification[]; hasMore: boolean }>('message', {
      action: 'notifications',
      page: _page
    })
  }
}
