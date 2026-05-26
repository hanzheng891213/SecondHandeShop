/** 校园动态帖子 */
export interface FeedPost {
  _id: string
  userId: string
  userNickname: string
  userAvatar: string
  content: string
  images: string[]
  location?: string
  likeCount: number
  commentCount: number
  isLiked: boolean
  isBookmarked: boolean
  createdAt: number
}

/** 评论 */
export interface Comment {
  _id: string
  postId: string
  userId: string
  userNickname: string
  userAvatar: string
  content: string
  replyTo?: string
  replyToNickname?: string
  createdAt: number
}

/** 评价 */
export interface Rating {
  _id: string
  fromUserId: string
  toUserId: string
  tradeId: string
  score: number
  content: string
  tags: string[]
  createdAt: number
}

/** 举报 */
export interface Report {
  _id: string
  reporterId: string
  targetType: 'product' | 'user' | 'post' | 'message'
  targetId: string
  reason: string
  description: string
  status: 'pending' | 'reviewed' | 'resolved'
  createdAt: number
}
