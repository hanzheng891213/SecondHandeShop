<template>
  <view class="product-card" data-reveal @click="emit('click')">
    <view class="product-card__image-wrap">
      <AppImage :src="product.images[0] || ''" :aspect-ratio="1" class="product-card__image" />
      <view class="product-card__cart" @click.stop="emit('addToCart')">
        <FaIcon icon="cart-shopping" size="28rpx" color="#fff" />
      </view>
    </view>
    <view class="product-card__info">
      <text class="product-card__title text-clamp-2">{{ product.title }}</text>
      <view class="product-card__price-row">
        <text class="product-card__price">{{ formatPrice(product.price) }}</text>
        <text v-if="product.originalPrice" class="product-card__original-price">
          {{ formatPrice(product.originalPrice) }}
        </text>
      </view>
      <view class="product-card__meta">
        <AppTag :label="conditionLabel" :color="conditionColor" size="sm" />
        <view class="product-card__views">
          <FaIcon icon="eye" size="22rpx" color="var(--text-tertiary)" />
          <text>{{ product.viewCount }}</text>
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
import AppImage from '@/components/common/AppImage.vue'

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
.product-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1rpx solid var(--border-color);
  box-shadow: var(--shadow-sm);
  transition: transform var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);

  &:active {
    transform: translateY(-2rpx);
    box-shadow: var(--shadow-card-hover);
  }
}

.product-card__image-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--bg-secondary);
}

.product-card__image {
  width: 100%;
  height: 100%;
}

.product-card__cart {
  position: absolute;
  bottom: var(--space-sm);
  right: var(--space-sm);
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: var(--accent-warm);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
  opacity: 0.9;

  &:active {
    opacity: 1;
    transform: scale(1.1);
  }
}

.product-card__info {
  padding: var(--space-sm) var(--space-md) var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.product-card__title {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: 1.4;
}

.product-card__price-row {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
}

.product-card__price {
  font-family: var(--font-mono);
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--accent-warm);
}

.product-card__original-price {
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  text-decoration: line-through;
}

.product-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-card__views {
  display: flex;
  align-items: center;
  gap: 4rpx;
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}
</style>
