<template>
  <view class="hero">
    <view class="hero__glow hero__glow--top" />
    <view class="hero__glow hero__glow--bottom" />

    <view class="hero__content">
      <text class="hero__greeting">{{ greeting }}</text>
      <text class="hero__title">二手校园</text>
      <text class="hero__subtitle">让闲置流转，让信任传递</text>
    </view>

    <view class="hero__categories">
      <view
        v-for="cat in categories"
        :key="cat.key"
        class="hero__cat-item"
        @click="emit('selectCategory', cat.key)"
      >
        <FaIcon :icon="cat.icon" size="44rpx" color="var(--accent)" />
        <text class="hero__cat-label">{{ cat.label }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProductCategory } from '@/types'

const emit = defineEmits<{ selectCategory: [key: string] }>()

const categories: { key: ProductCategory; label: string; icon: string }[] = [
  { key: 'book', label: '教材书籍', icon: 'book' },
  { key: 'electronics', label: '电子数码', icon: 'laptop' },
  { key: 'clothing', label: '服饰鞋包', icon: 'shirt' },
  { key: 'sports', label: '运动户外', icon: 'futbol' },
  { key: 'furniture', label: '生活家具', icon: 'couch' },
  { key: 'beauty', label: '美妆个护', icon: 'heart' },
  { key: 'stationery', label: '文具用品', icon: 'pencil' },
  { key: 'other', label: '其他宝贝', icon: 'gift' }
]

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '夜深了，还在找宝贝吗'
  if (h < 12) return '早上好，新的一天'
  if (h < 18) return '下午好，发现好物'
  return '晚上好，看看今天有什么'
})
</script>

<style lang="scss" scoped>
.hero {
  position: relative;
  padding: var(--space-2xl) var(--space-lg);
  overflow: hidden;
  background: var(--bg-primary);
}

.hero__glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;

  &--top {
    top: -200rpx;
    right: -120rpx;
    width: 600rpx;
    height: 600rpx;
    background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
  }

  &--bottom {
    bottom: -160rpx;
    left: -80rpx;
    width: 400rpx;
    height: 400rpx;
    background: radial-gradient(circle, rgba(249, 115, 22, 0.08) 0%, transparent 70%);
  }
}

.hero__content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: var(--space-xl) 0 var(--space-lg);
}

.hero__greeting {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
  display: block;
  margin-bottom: var(--space-md);
}

.hero__title {
  font-family: var(--font-display);
  font-size: 72rpx;
  color: var(--text-primary);
  display: block;
  margin-bottom: var(--space-sm);
}

.hero__subtitle {
  font-size: var(--font-size-md);
  color: var(--text-secondary);
}

.hero__categories {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.hero__cat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  width: calc(25% - var(--space-md) * 3 / 4);
  padding: var(--space-md) var(--space-sm);
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1rpx solid var(--border-color);
  transition: transform var(--duration-fast);
}

.hero__cat-item:active {
  transform: scale(0.95);
}

.hero__cat-label {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}
</style>
