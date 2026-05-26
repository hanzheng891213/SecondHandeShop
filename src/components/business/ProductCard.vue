<template>
  <view class="product-card" data-reveal @click="emit('click')">
    <AppImage :src="product.images[0] || ''" :aspect-ratio="0.75" class="product-card__image" />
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

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ click: [] }>()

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
  transition: border-color var(--duration-normal) var(--ease-out),
              transform var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2rpx;
    background: linear-gradient(to right, transparent, var(--accent-dim), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s var(--ease-out);
    z-index: 1;
  }

  &:active::before { transform: translateX(0); }

  &:active {
    border-color: var(--border-accent);
    transform: translateY(-2rpx);
    box-shadow: var(--shadow-card-hover);
  }
}

.product-card__image { width: 100%; }

.product-card__info {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.product-card__title {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: 1.5;
}

.product-card__price-row {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
}

.product-card__price {
  font-family: var(--font-mono);
  font-size: var(--font-size-lg);
  font-weight: 600;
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
