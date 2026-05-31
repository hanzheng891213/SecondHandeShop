import { callCloudFunction, isCloudReady } from './cloud'
import { mockFeedPosts, mockComments, mockPaginated } from './mock'
import type { FeedPost, Comment, Rating, Report } from '@/types'

export const communityApi = {
  /** 获取校园动态流 */
  getFeed(page = 1, pageSize = 10) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: mockPaginated(mockFeedPosts, page, pageSize), message: 'ok (mock)' })
    }
    return callCloudFunction<{ list: FeedPost[]; hasMore: boolean }>('community', {
      action: 'feed',
      page,
      pageSize
    })
  },

  /** 获取帖子详情 */
  getPostDetail(postId: string) {
    if (!isCloudReady()) {
      const post = mockFeedPosts.find(p => p._id === postId) || null
      const comments = mockComments[postId] || []
      return Promise.resolve({ code: 0, data: { post: post!, comments }, message: post ? 'ok (mock)' : 'not found' })
    }
    return callCloudFunction<{ post: FeedPost; comments: Comment[] }>('community', {
      action: 'postDetail',
      postId
    })
  },

  /** 发布动态 */
  publishPost(content: string, images: string[], location?: string) {
    if (!isCloudReady()) {
      const newPost: FeedPost = {
        _id: 'mock_post_' + Date.now(),
        userId: 'dev_user_001',
        userNickname: '校园小助手',
        userAvatar: 'https://picsum.photos/seed/avatar/200/200',
        content, images, location,
        likeCount: 0, commentCount: 0,
        isLiked: false, isBookmarked: false,
        createdAt: Date.now()
      }
      mockFeedPosts.unshift(newPost)
      return Promise.resolve({ code: 0, data: newPost, message: 'ok (mock)' })
    }
    return callCloudFunction<FeedPost>('community', {
      action: 'publishPost',
      data: { content, images, location }
    })
  },

  /** 点赞/取消点赞 */
  toggleLike(_postId: string, _liked: boolean) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: undefined, message: 'ok (mock)' })
    }
    return callCloudFunction<void>('community', { action: 'toggleLike', postId: _postId, liked: _liked })
  },

  /** 收藏/取消收藏 */
  toggleBookmark(_postId: string, _bookmarked: boolean) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: undefined, message: 'ok (mock)' })
    }
    return callCloudFunction<void>('community', { action: 'toggleBookmark', postId: _postId, bookmarked: _bookmarked })
  },

  /** 发表评论 */
  addComment(postId: string, content: string, replyTo?: string) {
    if (!isCloudReady()) {
      const newComment: Comment = {
        _id: 'mock_cmt_' + Date.now(),
        postId, userId: 'dev_user_001', userNickname: '校园小助手',
        userAvatar: 'https://picsum.photos/seed/avatar/100/100',
        content, replyTo,
        createdAt: Date.now()
      }
      if (!mockComments[postId]) mockComments[postId] = []
      mockComments[postId].push(newComment)
      return Promise.resolve({ code: 0, data: newComment, message: 'ok (mock)' })
    }
    return callCloudFunction<Comment>('community', {
      action: 'addComment',
      postId,
      content,
      replyTo
    })
  },

  /** 提交评价 */
  submitRating(data: Omit<Rating, '_id' | 'createdAt'>) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: { ...data, _id: 'mock_rating_' + Date.now(), createdAt: Date.now() } as Rating, message: 'ok (mock)' })
    }
    return callCloudFunction<Rating>('community', { action: 'submitRating', data })
  },

  /** 举报 */
  submitReport(data: Omit<Report, '_id' | 'reporterId' | 'status' | 'createdAt'>) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: undefined, message: 'ok (mock)' })
    }
    return callCloudFunction<void>('community', { action: 'report', data })
  }
}
