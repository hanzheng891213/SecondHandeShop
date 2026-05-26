<template>
  <view class="feed-detail-page">
    <AppNavbar title="动态详情" show-back />

    <FeedPost
      v-if="communityStore.currentPost"
      :post="communityStore.currentPost"
      @like="communityStore.toggleLike(communityStore.currentPost!._id)"
      @bookmark="communityStore.toggleBookmark(communityStore.currentPost!._id)"
    />

    <view class="comments-section">
      <text class="comments-title">
        <FaIcon icon="comment-dots" size="28rpx" />
        评论 ({{ communityStore.comments.length }})
      </text>
      <view v-for="comment in communityStore.comments" :key="comment._id" class="comment-item">
        <image :src="comment.userAvatar || defaultAvatar" mode="aspectFill" class="comment-item__avatar" />
        <view class="comment-item__content">
          <text class="comment-item__name">{{ comment.userNickname }}</text>
          <text class="comment-item__text">{{ comment.content }}</text>
          <view class="comment-item__footer">
            <text class="comment-item__time">{{ formatRelativeTime(comment.createdAt) }}</text>
            <text class="comment-item__reply" @click="replyTo(comment)">
              <FaIcon icon="comment" size="22rpx" /> 回复
            </text>
          </view>
        </view>
      </view>
    </view>

    <view class="comment-input-bar safe-bottom">
      <input
        v-model="inputText"
        class="comment-input"
        :placeholder="replyHint"
        confirm-type="send"
        @confirm="submitComment"
      />
      <AppButton variant="primary" size="sm" :disabled="!inputText.trim()" @click="submitComment">
        <FaIcon icon="paper-plane" size="26rpx" color="#fff" />
      </AppButton>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCommunityStore } from '@/stores/community'
import { formatRelativeTime } from '@/utils/format'
import type { Comment } from '@/types'

const communityStore = useCommunityStore()
const defaultAvatar = '/static/images/default-avatar.png'
const inputText = ref('')
const replyToId = ref<string>()
const replyHint = ref('写下你的评论...')

onMounted(() => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1] as { options: { id?: string } }
  const id = current.options?.id
  if (id) communityStore.fetchPostDetail(id)
})

function replyTo(comment: Comment) {
  replyToId.value = comment._id
  replyHint.value = `回复 ${comment.userNickname}:`
}

async function submitComment() {
  const text = inputText.value.trim()
  if (!text || !communityStore.currentPost) return
  await communityStore.addComment(communityStore.currentPost._id, text, replyToId.value)
  inputText.value = ''
  replyToId.value = undefined
  replyHint.value = '写下你的评论...'
}
</script>

<style lang="scss" scoped>
.feed-detail-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding-bottom: 120rpx;
}

.comments-section {
  padding: var(--space-lg);
}

.comments-title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
  display: block;
}

.comment-item {
  display: flex;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.comment-item__avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
}

.comment-item__content { flex: 1; }

.comment-item__name {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--accent);
}

.comment-item__text {
  font-size: var(--font-size-md);
  color: var(--text-primary);
  display: block;
  margin-top: var(--space-xs);
}

.comment-item__footer {
  display: flex;
  gap: var(--space-lg);
  margin-top: var(--space-sm);
}

.comment-item__time { font-size: var(--font-size-xs); color: var(--text-tertiary); }
.comment-item__reply { font-size: var(--font-size-xs); color: var(--accent); }

.comment-input-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-lg);
  background: var(--bg-card);
  border-top: 1rpx solid var(--border-color);
  z-index: 50;
}

.comment-input {
  flex: 1;
  height: 72rpx;
  padding: 0 var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
}
</style>
