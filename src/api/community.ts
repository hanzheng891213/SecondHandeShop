import { callCloudFunction } from './cloud'
import type { FeedPost, Comment, Rating, Report } from '@/types'

export const communityApi = {
  /** 获取校园动态流 */
  getFeed(page = 1, pageSize = 10) {
    return callCloudFunction<{ list: FeedPost[]; hasMore: boolean }>('community', {
      action: 'feed',
      page,
      pageSize
    })
  },

  /** 获取帖子详情 */
  getPostDetail(postId: string) {
    return callCloudFunction<{ post: FeedPost; comments: Comment[] }>('community', {
      action: 'postDetail',
      postId
    })
  },

  /** 发布动态 */
  publishPost(content: string, images: string[], location?: string) {
    return callCloudFunction<FeedPost>('community', {
      action: 'publishPost',
      data: { content, images, location }
    })
  },

  /** 点赞/取消点赞 */
  toggleLike(postId: string, liked: boolean) {
    return callCloudFunction<void>('community', { action: 'toggleLike', postId, liked })
  },

  /** 收藏/取消收藏 */
  toggleBookmark(postId: string, bookmarked: boolean) {
    return callCloudFunction<void>('community', { action: 'toggleBookmark', postId, bookmarked })
  },

  /** 发表评论 */
  addComment(postId: string, content: string, replyTo?: string) {
    return callCloudFunction<Comment>('community', {
      action: 'addComment',
      postId,
      content,
      replyTo
    })
  },

  /** 提交评价 */
  submitRating(data: Omit<Rating, '_id' | 'createdAt'>) {
    return callCloudFunction<Rating>('community', { action: 'submitRating', data })
  },

  /** 举报 */
  submitReport(data: Omit<Report, '_id' | 'reporterId' | 'status' | 'createdAt'>) {
    return callCloudFunction<void>('community', { action: 'report', data })
  }
}
