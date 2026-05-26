<template>
  <view class="feed-post" data-reveal @click="emit('click')">
    <view class="feed-post__header">
      <image :src="post.userAvatar || defaultAvatar" mode="aspectFill" class="feed-post__avatar" />
      <view class="feed-post__user-info">
        <text class="feed-post__nickname">{{ post.userNickname }}</text>
        <text v-if="post.location" class="feed-post__location">
          <FaIcon icon="location-dot" size="20rpx" /> {{ post.location }}
        </text>
      </view>
      <text class="feed-post__time">{{ formatRelativeTime(post.createdAt) }}</text>
    </view>

    <text class="feed-post__content">{{ post.content }}</text>

    <view v-if="post.images.length > 0" class="feed-post__images" :class="imageGridClass">
      <image
        v-for="(img, i) in post.images.slice(0, 9)"
        :key="i"
        :src="img"
        mode="aspectFill"
        class="feed-post__img"
        @click.stop="previewImages(i)"
      />
    </view>

    <view class="feed-post__actions">
      <view
        class="feed-post__action"
        :class="{ 'feed-post__action--active': post.isLiked }"
        @click.stop="emit('like')"
      >
        <FaIcon
          :icon="post.isLiked ? 'heart' : 'heart'"
          :solid="post.isLiked"
          :regular="!post.isLiked"
          size="32rpx"
        />
        <text>{{ formatCount(post.likeCount) }}</text>
      </view>
      <view class="feed-post__action" @click.stop="emit('comment')">
        <FaIcon icon="comment-dots" size="32rpx" />
        <text>{{ formatCount(post.commentCount) }}</text>
      </view>
      <view
        class="feed-post__action"
        :class="{ 'feed-post__action--active': post.isBookmarked }"
        @click.stop="emit('bookmark')"
      >
        <FaIcon
          :icon="'bookmark'"
          :solid="post.isBookmarked"
          :regular="!post.isBookmarked"
          size="32rpx"
        />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FeedPost } from '@/types'
import { formatRelativeTime, formatCount } from '@/utils/format'

const props = defineProps<{ post: FeedPost }>()
const emit = defineEmits<{ click: []; like: []; comment: []; bookmark: [] }>()
const defaultAvatar = '/static/images/default-avatar.png'

const imageGridClass = computed(() => {
  const len = props.post.images.length
  if (len === 1) return 'feed-post__images--1'
  if (len <= 4) return 'feed-post__images--4'
  return 'feed-post__images--9'
})

function previewImages(current: number) {
  uni.previewImage({ urls: props.post.images, current })
}
</script>

<style lang="scss" scoped>
.feed-post {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1rpx solid var(--border-color);
  padding: var(--space-lg);
  margin-bottom: var(--space-md);

  &:active {
    background: var(--bg-card-hover);
  }
}

.feed-post__header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.feed-post__avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
}

.feed-post__user-info {
  flex: 1;
}

.feed-post__nickname {
  font-size: var(--font-size-md);
  font-weight: 500;
  color: var(--text-primary);
}

.feed-post__location {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}

.feed-post__time {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}

.feed-post__content {
  font-size: var(--font-size-md);
  color: var(--text-primary);
  line-height: 1.7;
  margin-bottom: var(--space-md);
  white-space: pre-wrap;
}

.feed-post__images {
  display: flex;
  flex-wrap: wrap;
  gap: 8rpx;
  margin-bottom: var(--space-md);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.feed-post__img {
  width: 100%;
  height: 200rpx;
  object-fit: cover;
}

/* image grid layouts */
.feed-post__images--1 .feed-post__img { width: 100%; height: 400rpx; }
.feed-post__images--4 .feed-post__img { width: calc(50% - 4rpx); height: 200rpx; }
.feed-post__images--9 .feed-post__img { width: calc(33.33% - 6rpx); height: 200rpx; }

.feed-post__actions {
  display: flex;
  gap: var(--space-xl);
  padding-top: var(--space-md);
  border-top: 1rpx solid var(--border-color);
}

.feed-post__action {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);

  &--active {
    color: var(--accent);
  }
}
</style>
