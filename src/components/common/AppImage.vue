<template>
  <view class="app-image" :style="{ paddingBottom: (1 / aspectRatio * 100) + '%' }">
    <view v-if="loading" class="app-image__shimmer" />
    <view v-else-if="error" class="app-image__error">
      <FaIcon icon="image" size="48rpx" color="var(--text-tertiary)" />
    </view>
    <image
      v-else
      :src="resolvedSrc"
      :mode="mode"
      class="app-image__img"
      @load="onLoad"
      @error="onError"
    />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  mode?: 'aspectFill' | 'aspectFit' | 'widthFix'
  aspectRatio?: number
  lazy?: boolean
}>(), {
  mode: 'aspectFill',
  aspectRatio: 1,
  lazy: true
})

const loading = ref(true)
const error = ref(false)
const resolvedSrc = ref('')

onMounted(() => {
  resolvedSrc.value = props.src
})

function onLoad() {
  loading.value = false
}

function onError() {
  loading.value = false
  error.value = true
}
</script>

<style lang="scss" scoped>
.app-image {
  position: relative;
  width: 100%;
  height: 0;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
}

.app-image__img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.app-image__shimmer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    var(--bg-secondary) 25%,
    var(--bg-card) 50%,
    var(--bg-secondary) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.app-image__error {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
