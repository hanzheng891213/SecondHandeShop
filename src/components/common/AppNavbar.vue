<template>
  <view
    class="app-navbar"
    :class="{ 'app-navbar--transparent': transparent }"
    :style="{ paddingTop: statusBarHeight + 'px' }"
  >
    <view class="app-navbar__inner">
      <view class="app-navbar__left">
        <FaIcon
          v-if="showBack"
          icon="chevron-left"
          size="40rpx"
          color="var(--accent)"
          class="app-navbar__back"
          @click="goBack"
        />
        <text v-if="title" class="app-navbar__title">{{ title }}</text>
      </view>
      <view class="app-navbar__right">
        <slot name="right" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

withDefaults(defineProps<{
  title?: string
  showBack?: boolean
  transparent?: boolean
}>(), {
  showBack: false,
  transparent: false
})

const statusBarHeight = ref(0)

onMounted(() => {
  try {
    statusBarHeight.value = uni.getWindowInfo().statusBarHeight || 20
  } catch {
    statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight || 20
  }
})

function goBack() {
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
.app-navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-primary);
}

.app-navbar--transparent {
  background: transparent;
}

.app-navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 var(--space-lg);
}

.app-navbar__left {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  flex: 1;
}

.app-navbar__back {
  padding: var(--space-sm);
}

.app-navbar__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.app-navbar__right {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}
</style>
