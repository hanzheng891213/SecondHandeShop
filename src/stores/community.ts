import { defineStore } from 'pinia'
import { ref } from 'vue'
import { communityApi } from '@/api/community'
import { mockFeedPosts } from '@/api/mock'
import { getStorage, setStorage } from '@/utils/storage'
import type { FeedPost, Comment } from '@/types'

export const useCommunityStore = defineStore('community', () => {
  const feedPosts = ref<FeedPost[]>([])
  const currentPost = ref<FeedPost | null>(null)
  const comments = ref<Comment[]>([])
  const likedIds = ref<Set<string>>(new Set(getStorage('liked_ids', [])))
  const bookmarkedIds = ref<Set<string>>(new Set(getStorage('bookmarked_ids', [])))
  const hasMore = ref(true)
  const loading = ref(false)

  async function fetchFeed(reset = false) {
    if (loading.value) return
    loading.value = true
    const page = reset ? 1 : Math.ceil(feedPosts.value.length / 10) + 1

    try {
      const res = await communityApi.getFeed(page)
      if (res.code === 0 && res.data) {
        if (reset) {
          feedPosts.value = res.data.list
        } else {
          feedPosts.value.push(...res.data.list)
        }
        hasMore.value = res.data.hasMore
        // 同步点赞/收藏状态
        feedPosts.value.forEach(post => {
          post.isLiked = likedIds.value.has(post._id)
          post.isBookmarked = bookmarkedIds.value.has(post._id)
        })
      }
    } catch (err) {
      console.error('获取动态失败:', err)
    } finally {
      loading.value = false
      if (feedPosts.value.length === 0) {
        feedPosts.value = [...mockFeedPosts]
        hasMore.value = false
      }
    }
  }

  async function fetchPostDetail(postId: string) {
    const res = await communityApi.getPostDetail(postId)
    if (res.code === 0 && res.data) {
      currentPost.value = res.data.post
      comments.value = res.data.comments
    }
  }

  async function toggleLike(postId: string) {
    const liked = !likedIds.value.has(postId)
    await communityApi.toggleLike(postId, liked)
    if (liked) {
      likedIds.value.add(postId)
    } else {
      likedIds.value.delete(postId)
    }
    setStorage('liked_ids', [...likedIds.value])
    // 更新列表中的状态
    const post = feedPosts.value.find(p => p._id === postId)
    if (post) {
      post.isLiked = liked
      post.likeCount += liked ? 1 : -1
    }
  }

  async function toggleBookmark(postId: string) {
    const bookmarked = !bookmarkedIds.value.has(postId)
    await communityApi.toggleBookmark(postId, bookmarked)
    if (bookmarked) {
      bookmarkedIds.value.add(postId)
    } else {
      bookmarkedIds.value.delete(postId)
    }
    setStorage('bookmarked_ids', [...bookmarkedIds.value])
  }

  async function addComment(postId: string, content: string, replyTo?: string) {
    const res = await communityApi.addComment(postId, content, replyTo)
    if (res.code === 0 && res.data) {
      comments.value.push(res.data)
      if (currentPost.value) currentPost.value.commentCount++
    }
  }

  return {
    feedPosts, currentPost, comments,
    likedIds, bookmarkedIds, hasMore, loading,
    fetchFeed, fetchPostDetail,
    toggleLike, toggleBookmark, addComment
  }
})
