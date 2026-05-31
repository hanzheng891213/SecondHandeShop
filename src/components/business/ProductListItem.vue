<template>
  <view class="product-list-item" @click="emit('click')">
    <view class="pli-image">
      <AppImage :src="product.images[0] || ''" :aspect-ratio="1" />
    </view>
    <view class="pli-body">
      <text class="pli-title text-clamp-2">{{ product.title }}</text>
      <view class="pli-tags">
        <AppTag :label="conditionLabel" :color="conditionColor" size="sm" />
        <AppTag v-if="product.meetupLocation" :label="product.meetupLocation.name" color="var(--text-tertiary)" size="sm" />
      </view>
      <view class="pli-price-row">
        <text class="pli-price">{{ formatPrice(product.price) }}</text>
        <text v-if="product.originalPrice" class="pli-original">{{ formatPrice(product.originalPrice) }}</text>
      </view>
      <view class="pli-footer">
        <view class="pli-views">
          <FaIcon icon="eye" size="22rpx" color="var(--text-tertiary)" />
          <text>{{ product.viewCount }}</text>
        </view>
        <view class="pli-cart-btn" @click.stop="emit('addToCart')">
          <FaIcon icon="cart-shopping" size="28rpx" color="#fff" />
          <text>加入购物车</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '@/types'
import { formatPrice } from '@/utils/format'
import { PRODUCT_CONDITIONS } from '@/utils/constants'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{
  click: []
  addToCart: []
}>()

const conditionInfo = computed(() => PRODUCT_CONDITIONS.find(c => c.key === props.product.condition))
const conditionLabel = computed(() => conditionInfo.value?.label || '')
const conditionColor = computed(() => conditionInfo.value?.color || '#9aaba2')
</script>

<style lang="scss" scoped>
.product-list-item {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-md);
  margin: 0 var(--space-md) var(--space-md);
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1rpx solid var(--border-color);

  &:active {
    background: var(--bg-secondary);
  }
}

.pli-image {
  width: 200rpx;
  height: 200rpx;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
}

.pli-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.pli-title {
  font-size: var(--font-size-md);
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.5;
}

.pli-tags {
  display: flex;
  gap: var(--space-xs);
  margin-top: var(--space-xs);
}

.pli-price-row {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
}

.pli-price {
  font-family: var(--font-mono);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--accent-warm);
}

.pli-original {
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  text-decoration: line-through;
}

.pli-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-sm);
}

.pli-views {
  display: flex;
  align-items: center;
  gap: 4rpx;
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}

.pli-cart-btn {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 8rpx 20rpx;
  background: linear-gradient(135deg, var(--accent-warm), #f97316);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  color: #fff;
  font-weight: 500;

  &:active {
    opacity: 0.85;
  }
}
</style>
