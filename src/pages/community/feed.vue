<template>
  <view class="feed-page">
    <view v-if="userStore.isLoggedIn" class="feed-composer" @click="goToPublish">
      <image :src="userStore.userInfo?.avatar || defaultAvatar" mode="aspectFill" class="feed-composer__avatar" />
      <text class="feed-composer__placeholder">
        <FaIcon icon="pen-to-square" size="28rpx" color="var(--text-tertiary)" />
        分享校园新鲜事...
      </text>
    </view>

    <FeedPost
      v-for="post in communityStore.feedPosts"
      :key="post._id"
      :post="post"
      @click="goToDetail(post._id)"
      @like="communityStore.toggleLike(post._id)"
      @comment="goToDetail(post._id)"
      @bookmark="communityStore.toggleBookmark(post._id)"
    />

    <AppLoading v-if="communityStore.loading" variant="spinner" />

    <AppEmpty
      v-if="!communityStore.loading && communityStore.feedPosts.length === 0"
      icon="newspaper"
      title="校园圈空空如也"
      description="分享你的第一条校园动态吧"
      action-text="发布动态"
      @action="goToPublish"
    />
  </view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useCommunityStore } from '@/stores/community'
import { useUserStore } from '@/stores/user'

const communityStore = useCommunityStore()
const userStore = useUserStore()
const defaultAvatar = '/static/images/default-avatar.png'

onMounted(() => { communityStore.fetchFeed(true) })

function goToDetail(id: string) {
  if (!userStore.isLoggedIn) { uni.navigateTo({ url: '/pages/user/auth' }); return }
  uni.navigateTo({ url: `/pages/community/feed-detail?id=${id}` })
}
function goToPublish() {
  if (!userStore.isLoggedIn) { uni.navigateTo({ url: '/pages/user/auth' }); return }
  uni.navigateTo({ url: '/pages/community/publish-post' })
}
</script>

<style lang="scss" scoped>
.feed-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding: var(--space-lg);
  padding-bottom: var(--space-3xl);
}

.feed-composer {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  margin-bottom: var(--space-lg);
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1rpx solid var(--border-color);
}

.feed-composer__avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
}

.feed-composer__placeholder {
  flex: 1;
  font-size: var(--font-size-md);
  color: var(--text-tertiary);
}
</style>
