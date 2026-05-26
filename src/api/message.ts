import { callCloudFunction } from './cloud'
import type { Conversation, Message, Notification } from '@/types'

export const messageApi = {
  /** 获取会话列表 */
  getConversations() {
    return callCloudFunction<Conversation[]>('message', { action: 'conversations' })
  },

  /** 获取消息列表 */
  getMessages(conversationId: string, page = 1, pageSize = 20) {
    return callCloudFunction<{ list: Message[]; hasMore: boolean }>('message', {
      action: 'messages',
      conversationId,
      page,
      pageSize
    })
  },

  /** 发送消息 */
  sendMessage(conversationId: string, content: string, type = 'text', extra?: Record<string, unknown>) {
    return callCloudFunction<Message>('message', {
      action: 'send',
      conversationId,
      content,
      type,
      extra
    })
  },

  /** 标记已读 */
  markAsRead(conversationId: string) {
    return callCloudFunction<void>('message', { action: 'markRead', conversationId })
  },

  /** 获取系统通知 */
  getNotifications(page = 1) {
    return callCloudFunction<{ list: Notification[]; hasMore: boolean }>('message', {
      action: 'notifications',
      page
    })
  }
}
