<template>
  <view class="product-detail-page">
    <!-- 图片轮播 -->
    <ProductCarousel v-if="product" :images="product.images" :show-dots="true" />

    <!-- 商品信息 -->
    <view v-if="product" class="detail-body">
      <!-- 价格行 -->
      <view class="price-line">
        <text class="price-mono">{{ formatPrice(product.price) }}</text>
        <text v-if="product.originalPrice" class="original-price">{{ formatPrice(product.originalPrice) }}</text>
        <AppTag :label="conditionLabel" :color="conditionColor" size="sm" />
        <view class="price-views">
          <FaIcon icon="eye" size="24rpx" color="var(--text-tertiary)" />
          <text>{{ product.viewCount }}</text>
        </view>
      </view>

      <!-- 标题 + 描述 -->
      <text class="product-title">{{ product.title }}</text>
      <text class="product-desc">{{ product.description }}</text>

      <!-- 面交地点 -->
      <view v-if="product.meetupLocation" class="location-row">
        <FaIcon icon="location-dot" size="28rpx" color="var(--accent-warm)" />
        <text class="location-text">{{ product.meetupLocation.name }} · {{ product.meetupLocation.address }}</text>
      </view>

      <!-- 卖家卡片 -->
      <view class="seller-card" @click="goToSeller">
        <image :src="product.sellerAvatar || defaultAvatar" mode="aspectFill" class="seller-avatar" />
        <view class="seller-info">
          <text class="seller-name">{{ product.sellerName }}</text>
          <AppStarRating :model-value="sellerRating" readonly size="sm" />
        </view>
        <FaIcon icon="chevron-right" size="32rpx" color="var(--text-tertiary)" />
      </view>

      <!-- 商品评价 -->
      <view v-if="productReviews.length > 0" class="reviews-section">
        <view class="reviews-header">
          <text class="reviews-title">
            宝贝评价
            <text class="reviews-count">({{ productReviews.length }})</text>
          </text>
          <text class="reviews-more" @click="viewAllReviews">
            查看全部 <FaIcon icon="chevron-right" size="22rpx" />
          </text>
        </view>
        <view class="reviews-list">
          <view v-for="review in productReviews.slice(0, 3)" :key="review._id" class="review-item">
            <view class="review-item__header">
              <image :src="review.userAvatar" mode="aspectFill" class="review-item__avatar" />
              <view class="review-item__info">
                <text class="review-item__name">{{ review.userNickname }}</text>
                <text class="review-item__time">{{ formatRelativeTime(review.createdAt) }}</text>
              </view>
              <view class="review-item__rating">
                <text v-for="i in 5" :key="i" class="review-star" :class="{ 'review-star--active': i <= review.rating }">
                  <FaIcon icon="star" :solid="i <= review.rating" size="24rpx" :color="i <= review.rating ? 'var(--trust-gold)' : 'var(--text-tertiary)'" />
                </text>
              </view>
            </view>
            <text class="review-item__content">{{ review.content }}</text>
            <view v-if="review.images.length > 0" class="review-item__images">
              <image
                v-for="(img, idx) in review.images"
                :key="idx"
                :src="img"
                mode="aspectFill"
                class="review-item__image"
                @click="previewReviewImages(review.images, idx)"
              />
            </view>
          </view>
        </view>
      </view>

      <AppEmpty
        v-else
        icon="star"
        title="暂无评价"
        description="快来成为第一个评价的人吧"
      />
    </view>

    <!-- 加载中 -->
    <AppLoading v-if="loading" variant="skeleton-detail" />

    <!-- 底部操作栏 -->
    <view v-if="product" class="detail-footer safe-bottom">
      <view class="footer-left">
        <view class="footer-action" @click="toggleFavorite">
          <FaIcon :icon="isFavorited ? 'heart' : 'heart'" :solid="isFavorited" size="36rpx" :color="isFavorited ? 'var(--danger)' : 'var(--text-secondary)'" />
          <text :style="{ color: isFavorited ? 'var(--danger)' : 'var(--text-secondary)' }">{{ isFavorited ? '已收藏' : '收藏' }}</text>
        </view>
        <view class="footer-action" @click="addToCart">
          <FaIcon icon="cart-shopping" size="36rpx" color="var(--text-secondary)" />
          <text>购物车</text>
        </view>
      </view>
      <view class="footer-right">
        <AppButton variant="primary" size="md" @click="contactSeller">
          <FaIcon icon="comments" size="28rpx" color="#fff" />
          联系卖家
        </AppButton>
        <AppButton variant="warm" size="md" @click="initiateTrade">
          <FaIcon icon="handshake" size="28rpx" color="#fff" />
          立即交易
        </AppButton>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { PRODUCT_CONDITIONS } from '@/utils/constants'
import { formatPrice, formatRelativeTime } from '@/utils/format'
import { mockReviews } from '@/api/mock'
import type { MockReview } from '@/api/mock'
import AppStarRating from '@/components/common/AppStarRating.vue'
import AppButton from '@/components/common/AppButton.vue'
import ProductCarousel from '@/components/business/ProductCarousel.vue'

const productStore = useProductStore()
const userStore = useUserStore()
const cartStore = useCartStore()
const loading = ref(true)
const isFavorited = ref(false)
const defaultAvatar = '/static/images/default-avatar.png'

const product = computed(() => productStore.currentProduct)
const productReviews = computed<MockReview[]>(() => {
  if (!product.value) return []
  return mockReviews[product.value._id] || []
})

const sellerRating = computed(() => {
  if (productReviews.value.length === 0) return 0
  const avg = productReviews.value.reduce((s, r) => s + r.rating, 0) / productReviews.value.length
  return Math.round(avg * 10) / 10
})

const conditionInfo = computed(() => {
  if (!product.value) return null
  return PRODUCT_CONDITIONS.find(c => c.key === product.value.condition)
})
const conditionLabel = computed(() => conditionInfo.value?.label || '')
const conditionColor = computed(() => conditionInfo.value?.color || '#9aaba2')

onMounted(async () => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1] as { options: { id?: string } }
  const id = current.options?.id
  if (id) {
    try { await productStore.fetchDetail(id) }
    catch { uni.showToast({ title: '商品不存在', icon: 'none' }) }
  }
  loading.value = false
})

function toggleFavorite() {
  isFavorited.value = !isFavorited.value
  uni.showToast({ title: isFavorited.value ? '已收藏' : '已取消收藏', icon: 'none' })
}

function addToCart() {
  if (product.value) {
    cartStore.addItem(product.value)
    uni.showToast({ title: '已加入购物车', icon: 'success' })
  }
}

function contactSeller() {
  if (!userStore.isLoggedIn) { uni.navigateTo({ url: '/pages/user/auth' }); return }
  uni.navigateTo({ url: `/pages/message/chat?sellerId=${product.value?.sellerId}&productId=${product.value?._id}` })
}

function initiateTrade() {
  if (!userStore.isLoggedIn) { uni.navigateTo({ url: '/pages/user/auth' }); return }
  uni.showToast({ title: '交易功能需后台支持', icon: 'none' })
}

function goToSeller() {
  uni.navigateTo({ url: `/pages/user/center?userId=${product.value?.sellerId}` })
}

function viewAllReviews() {
  uni.showToast({ title: '全部评价功能开发中', icon: 'none' })
}

function previewReviewImages(images: string[], current: number) {
  uni.previewImage({ urls: images, current })
}
</script>

<style lang="scss" scoped>
.product-detail-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding-bottom: 160rpx;
}

.detail-body {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

// 价格行
.price-line {
  display: flex;
  align-items: baseline;
  gap: var(--space-md);
}

.price-mono {
  font-family: var(--font-mono);
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--accent-warm);
}

.original-price {
  font-family: var(--font-mono);
  font-size: var(--font-size-md);
  color: var(--text-tertiary);
  text-decoration: line-through;
}

.price-views {
  display: flex;
  align-items: center;
  gap: 4rpx;
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-left: auto;
}

// 标题 + 描述
.product-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

.product-desc {
  font-size: var(--font-size-md);
  color: var(--text-secondary);
  line-height: 1.8;
  white-space: pre-wrap;
}

// 地点
.location-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--accent-glow);
  border-radius: var(--radius-md);
}

.location-text {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

// 卖家卡片
.seller-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  border: 1rpx solid var(--border-color);

  &:active {
    background: var(--bg-primary);
  }
}

.seller-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
}

.seller-info {
  flex: 1;
}

.seller-name {
  font-size: var(--font-size-md);
  font-weight: 500;
  color: var(--text-primary);
}

// 评价区域
.reviews-section {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1rpx solid var(--border-color);
}

.reviews-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1rpx solid var(--border-color);
}

.reviews-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.reviews-count {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
  font-weight: 400;
}

.reviews-more {
  font-size: var(--font-size-sm);
  color: var(--accent);
}

.reviews-list {
  padding: 0 var(--space-lg);
}

.review-item {
  padding: var(--space-md) 0;
  border-bottom: 1rpx solid var(--border-color);

  &:last-child {
    border-bottom: none;
  }
}

.review-item__header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.review-item__avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  flex-shrink: 0;
}

.review-item__info {
  flex: 1;
}

.review-item__name {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--text-primary);
}

.review-item__time {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  display: block;
  margin-top: 2rpx;
}

.review-item__rating {
  display: flex;
  gap: 2rpx;
}

.review-item__content {
  font-size: var(--font-size-md);
  color: var(--text-primary);
  line-height: 1.6;
  margin-top: var(--space-sm);
  padding-left: 76rpx;
}

.review-item__images {
  display: flex;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
  padding-left: 76rpx;
}

.review-item__image {
  width: 120rpx;
  height: 120rpx;
  border-radius: var(--radius-sm);
}

// 底部操作栏
.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  padding: var(--space-sm) var(--space-lg);
  background: var(--bg-card);
  border-top: 1rpx solid var(--border-color);
  box-shadow: var(--shadow-sm);
  z-index: 50;
}

.footer-left {
  display: flex;
  gap: var(--space-lg);
  margin-right: var(--space-md);
}

.footer-action {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rpx;

  text {
    font-size: var(--font-size-xs);
  }
}

.footer-right {
  display: flex;
  gap: var(--space-sm);
  flex: 1;

  :deep(.app-btn) {
    flex: 1;
  }
}
</style>
