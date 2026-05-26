<!--
  AppLoading - Skeleton screens and spinner
  variant: skeleton-card | skeleton-list | skeleton-detail | spinner
-->
<template>
  <view v-if="variant === 'spinner'" class="spinner-wrap">
    <view class="spinner" />
    <text v-if="text" class="spinner-text">{{ text }}</text>
  </view>

  <view v-else-if="variant === 'skeleton-list'" class="skeleton-list">
    <view v-for="i in count" :key="i" class="skeleton-list__item">
      <view class="skeleton-list__avatar skeleton-pulse" />
      <view class="skeleton-list__content">
        <view class="skeleton-list__line skeleton-list__line--1 skeleton-pulse" />
        <view class="skeleton-list__line skeleton-list__line--2 skeleton-pulse" />
      </view>
    </view>
  </view>

  <view v-else-if="variant === 'skeleton-card'" class="skeleton-cards">
    <view v-for="i in count" :key="i" class="skeleton-card skeleton-pulse" />
  </view>

  <view v-else-if="variant === 'skeleton-detail'" class="skeleton-detail">
    <view class="skeleton-detail__hero skeleton-pulse" />
    <view class="skeleton-detail__price skeleton-pulse" />
    <view class="skeleton-detail__title skeleton-pulse" />
    <view class="skeleton-detail__text skeleton-pulse" />
    <view class="skeleton-detail__text skeleton-pulse" />
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'spinner' | 'skeleton-list' | 'skeleton-card' | 'skeleton-detail'
  text?: string
  count?: number
}>(), {
  variant: 'spinner',
  count: 3
})
</script>

<style lang="scss" scoped>
/* Spinner */
.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-xl);
}

.spinner {
  width: 48rpx;
  height: 48rpx;
  border: 4rpx solid var(--border-color);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.spinner-text {
  margin-top: var(--space-md);
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

/* Skeleton pulse animation */
.skeleton-pulse {
  background: linear-gradient(90deg, var(--bg-secondary) 25%, var(--bg-card) 50%, var(--bg-secondary) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-sm);
}

/* Skeleton List */
.skeleton-list {
  padding: var(--space-lg);
}

.skeleton-list__item {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-md) 0;
}

.skeleton-list__avatar {
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
}

.skeleton-list__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.skeleton-list__line {
  height: 28rpx;

  &--1 { width: 60%; }
  &--2 { width: 35%; }
}

/* Skeleton Cards */
.skeleton-cards {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  padding: var(--space-lg);
}

.skeleton-card {
  width: calc(50% - var(--space-md) / 2);
  height: 360rpx;
}

/* Skeleton Detail */
.skeleton-detail {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.skeleton-detail__hero {
  width: 100%;
  height: 500rpx;
}

.skeleton-detail__price {
  width: 40%;
  height: 44rpx;
}

.skeleton-detail__title {
  width: 80%;
  height: 36rpx;
}

.skeleton-detail__text {
  width: 100%;
  height: 28rpx;
}
</style>
