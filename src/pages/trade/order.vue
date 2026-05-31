<template>
  <view class="order-page">
    <AppNavbar title="我的交易" show-back />

    <uni-segmented-control
      :current="currentTab"
      :values="tabValues"
      active-color="var(--accent)"
      @clickItem="onTabClick"
    />

    <AppEmpty
      icon="🤝"
      title="暂无交易"
      description="浏览商品可以发起交易"
    />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tabValues = ['全部', '已预约', '已面交', '已完成']
const currentTab = ref(0)

function onTabClick(e: { currentIndex: number }) {
  currentTab.value = e.currentIndex
}
</script>

<style lang="scss" scoped>
.order-page {
  background: var(--bg-primary);
  min-height: 100vh;
}

.uni-segmented-control {
  margin: var(--space-md) var(--space-lg);
}
</style>
