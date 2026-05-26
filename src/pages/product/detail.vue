<template>
  <view class="product-detail-page">
    <ProductCarousel v-if="product" :images="product.images" :show-dots="true" />

    <view v-if="product" class="detail-body">
      <view class="price-line">
        <text class="price-mono">{{ formatPrice(product.price) }}</text>
        <text v-if="product.originalPrice" class="original-price">{{ formatPrice(product.originalPrice) }}</text>
        <AppTag :label="conditionLabel" :color="conditionColor" size="sm" />
      </view>

      <text class="product-title">{{ product.title }}</text>
      <text class="product-desc">{{ product.description }}</text>

      <view class="seller-card" @click="goToSeller">
        <image :src="product.sellerAvatar || defaultAvatar" mode="aspectFill" class="seller-avatar" />
        <view class="seller-info">
          <text class="seller-name">{{ product.sellerName }}</text>
          <AppStarRating :model-value="4.5" readonly size="sm" />
        </view>
        <FaIcon icon="chevron-right" size="32rpx" color="var(--text-tertiary)" />
      </view>

      <view v-if="product.meetupLocation" class="location-row">
        <FaIcon icon="location-dot" size="28rpx" color="var(--accent-warm)" />
        <text class="location-text">{{ product.meetupLocation.name }}</text>
      </view>
    </view>

    <AppLoading v-if="loading" variant="skeleton-detail" />

    <view v-if="product" class="detail-footer safe-bottom">
      <AppButton variant="ghost" @click="toggleFavorite">
        <FaIcon :icon="isFavorited ? 'heart' : 'heart'" :solid="isFavorited" size="28rpx" />
        {{ isFavorited ? '已收藏' : '收藏' }}
      </AppButton>
      <AppButton variant="primary" @click="contactSeller">
        <FaIcon icon="comments" size="28rpx" color="#fff" />
        联系卖家
      </AppButton>
      <AppButton variant="warm" @click="initiateTrade">
        <FaIcon icon="handshake" size="28rpx" color="#fff" />
        立即交易
      </AppButton>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useUserStore } from '@/stores/user'
import { PRODUCT_CONDITIONS } from '@/utils/constants'
import { formatPrice } from '@/utils/format'

const productStore = useProductStore()
const userStore = useUserStore()
const loading = ref(true)
const isFavorited = ref(false)
const defaultAvatar = '/static/images/default-avatar.png'

const product = computed(() => productStore.currentProduct)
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
</script>

<style lang="scss" scoped>
.product-detail-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding-bottom: 140rpx;
}

.detail-body {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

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

.seller-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  border: 1rpx solid var(--border-color);
}

.seller-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
}

.seller-info { flex: 1; }

.seller-name {
  font-size: var(--font-size-md);
  font-weight: 500;
  color: var(--text-primary);
}

.location-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.location-text {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--bg-card);
  border-top: 1rpx solid var(--border-color);
  box-shadow: var(--shadow-sm);
  z-index: 50;
}
</style>
