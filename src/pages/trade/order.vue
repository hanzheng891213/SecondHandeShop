<template>
  <view class="order-page">
    <AppNavbar title="我的交易" show-back />

    <!-- 标签切换 -->
    <view class="order-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        class="order-tab"
        :class="{ 'order-tab--active': activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </view>
    </view>

    <AppEmpty
      icon="🤝"
      title="暂无交易"
      description="浏览商品可以发起交易"
    />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'reserved', label: '已预约' },
  { key: 'met', label: '已面交' },
  { key: 'completed', label: '已完成' }
]
const activeTab = ref('all')
</script>

<style lang="scss" scoped>
.order-page {
  background: var(--bg-primary);
  min-height: 100vh;
}

.order-tabs {
  display: flex;
  background: var(--bg-card);
  border-bottom: 1rpx solid var(--border-color);
}

.order-tab {
  flex: 1;
  text-align: center;
  padding: var(--space-md);
  font-size: var(--font-size-md);
  color: var(--text-secondary);
  position: relative;

  &--active {
    color: var(--accent);
    font-weight: 500;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 40rpx;
      height: 4rpx;
      background: var(--accent);
      border-radius: 2rpx;
    }
  }
}
</style>
