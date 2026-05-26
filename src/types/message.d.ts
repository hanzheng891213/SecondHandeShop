/** 会话 */
export interface Conversation {
  _id: string
  participants: string[]
  participantInfo: {
    userId: string
    nickname: string
    avatar: string
  }[]
  lastMessage?: Message
  unreadCount: number
  createdAt: number
  updatedAt: number
}

/** 消息 */
export interface Message {
  _id: string
  conversationId: string
  senderId: string
  receiverId: string
  content: string
  type: MessageType
  imageUrl?: string
  productCard?: {
    productId: string
    title: string
    price: number
    image: string
  }
  status: MessageStatus
  createdAt: number
  readAt?: number
}

/** 消息类型 */
export type MessageType = 'text' | 'image' | 'product_card'

/** 消息状态 */
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed'

/** 系统通知 */
export interface Notification {
  _id: string
  userId: string
  type: 'system' | 'trade' | 'community' | 'credit'
  title: string
  content: string
  isRead: boolean
  relatedId?: string
  createdAt: number
}
