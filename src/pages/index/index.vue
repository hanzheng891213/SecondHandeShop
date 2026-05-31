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
      <swiper
        v-if="productStore.hotProducts.length > 0"
        class="hot-swiper"
        :autoplay="true"
        :circular="true"
        :interval="3500"
        :duration="500"
        indicator-dots
        indicator-color="rgba(0,0,0,0.2)"
        indicator-active-color="var(--accent-warm)"
      >
        <swiper-item v-for="product in productStore.hotProducts" :key="product._id">
          <view class="swiper-card" @click="goToDetail(product._id)">
            <image :src="product.images[0]" mode="aspectFill" class="swiper-card__img" />
            <view class="swiper-card__info">
              <text class="swiper-card__title">{{ product.title }}</text>
              <view class="swiper-card__bottom">
                <view class="swiper-card__price-row">
                  <text class="swiper-card__price">¥{{ product.price }}</text>
                  <text v-if="product.originalPrice" class="swiper-card__original">¥{{ product.originalPrice }}</text>
                </view>
                <view class="swiper-card__add-btn" @click.stop="addToCart(product)">
                  <FaIcon icon="cart-plus" color="#fff" size="32rpx" />
                </view>
              </view>
            </view>
          </view>
        </swiper-item>
      </swiper>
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
import { useCartStore } from '@/stores/cart'
import type { Product } from '@/types'

const productStore = useProductStore()
const communityStore = useCommunityStore()
const userStore = useUserStore()
const cartStore = useCartStore()

const recentPosts = computed(() => communityStore.feedPosts.slice(0, 3))

onMounted(() => {
  productStore.fetchHotProducts()
  communityStore.fetchFeed(true)
})

function addToCart(product: Product) {
  cartStore.addItem(product)
  uni.showToast({ title: '已加入购物车', icon: 'success' })
}

function goToList(_category?: string) {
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
  padding: var(--space-md);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-md);
  padding: 0 var(--space-sm);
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

.hot-swiper {
  width: 100%;
  height: 480rpx;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.swiper-card {
  position: relative;
  width: 100%;
  height: 100%;
}

.swiper-card__img {
  width: 100%;
  height: 100%;
}

.swiper-card__info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-lg) var(--space-md) var(--space-md);
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
}

.swiper-card__title {
  color: #fff;
  font-size: var(--font-size-lg);
  font-weight: 600;
  display: block;
  margin-bottom: var(--space-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.swiper-card__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.swiper-card__price-row {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
}

.swiper-card__price {
  color: var(--accent-warm);
  font-size: var(--font-size-xl);
  font-weight: 700;
}

.swiper-card__original {
  color: rgba(255, 255, 255, 0.6);
  font-size: var(--font-size-sm);
  text-decoration: line-through;
}

.swiper-card__add-btn {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: var(--accent-warm);
  display: flex;
  align-items: center;
  justify-content: center;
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
