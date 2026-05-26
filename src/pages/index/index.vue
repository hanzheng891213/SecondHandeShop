<template>
  <view class="home-page">
    <HeroSection @select-category="goToList" />

    <view class="home-section">
      <view class="section-header">
        <text class="section-title">
          <FaIcon icon="fire" color="var(--accent-warm)" size="36rpx" />
          热门推荐
        </text>
        <text class="section-more" @click="goToList('')">
          更多 <FaIcon icon="chevron-right" size="24rpx" />
        </text>
      </view>
      <view class="hot-products">
        <ProductCard
          v-for="product in productStore.hotProducts.slice(0, 4)"
          :key="product._id"
          :product="product"
          @click="goToDetail(product._id)"
        />
      </view>
      <AppEmpty
        v-if="productStore.hotProducts.length === 0"
        icon="tag"
        title="暂无推荐"
        description="还没有人发布商品"
      />
    </view>

    <view class="home-section">
      <view class="section-header">
        <text class="section-title">
          <FaIcon icon="newspaper" color="var(--accent)" size="36rpx" />
          校园动态
        </text>
        <text class="section-more" @click="goToFeed">
          更多 <FaIcon icon="chevron-right" size="24rpx" />
        </text>
      </view>
      <FeedPost
        v-for="post in recentPosts"
        :key="post._id"
        :post="post"
        @click="goToPostDetail(post._id)"
        @like="toggleLike(post._id)"
      />
      <AppEmpty
        v-if="recentPosts.length === 0"
        icon="pen-to-square"
        title="暂无动态"
        description="快去校园圈发一条动态吧"
      />
    </view>

    <view class="publish-fab" @click="goToPublish">
      <FaIcon icon="plus" color="#fff" size="48rpx" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useCommunityStore } from '@/stores/community'
import { useUserStore } from '@/stores/user'

const productStore = useProductStore()
const communityStore = useCommunityStore()
const userStore = useUserStore()

const recentPosts = computed(() => communityStore.feedPosts.slice(0, 3))

onMounted(() => {
  productStore.fetchHotProducts()
  communityStore.fetchFeed(true)
})

function goToList(category?: string) {
  uni.switchTab({ url: '/pages/product/list' })
}

function goToDetail(id: string) {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  uni.navigateTo({ url: `/pages/product/detail?id=${id}` })
}

function goToFeed() {
  uni.switchTab({ url: '/pages/community/feed' })
}

function goToPostDetail(id: string) {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  uni.navigateTo({ url: `/pages/community/feed-detail?id=${id}` })
}

function toggleLike(postId: string) {
  communityStore.toggleLike(postId)
}

function goToPublish() {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  uni.navigateTo({ url: '/pages/product/publish' })
}
</script>

<style lang="scss" scoped>
.home-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding-bottom: var(--space-3xl);
}

.home-section {
  padding: var(--space-lg);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-lg);
}

.section-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
}

.section-more {
  font-size: var(--font-size-sm);
  color: var(--accent);
}

.hot-products {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
}

.hot-products .product-card {
  width: calc(50% - var(--space-md) / 2);
}

.publish-fab {
  position: fixed;
  bottom: 180rpx;
  right: var(--space-xl);
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: var(--accent-warm);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
</style>
