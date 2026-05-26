<!--
  AppTag - 标签芯片组件
-->
<template>
  <view class="app-tag" :class="[`app-tag--${size}`]" :style="{ color: color, background: color + '18', borderColor: color + '30' }">
    <text class="app-tag__label">{{ label }}</text>
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  color?: string
  size?: 'sm' | 'md'
}>(), {
  color: '#0d9488',
  size: 'md'
})
</script>

<style lang="scss" scoped>
.app-tag {
  display: inline-flex;
  align-items: center;
  padding: 2rpx 16rpx;
  border: 1rpx solid;
  border-radius: var(--radius-full);

  &--sm {
    padding: 2rpx 10rpx;
    font-size: var(--font-size-xs);
  }

  &--md {
    padding: 4rpx 16rpx;
    font-size: var(--font-size-sm);
  }
}
</style>
