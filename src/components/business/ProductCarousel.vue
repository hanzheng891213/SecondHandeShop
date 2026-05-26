<!--
  ProductCarousel - [front-skill: carousel-elliptical.md]
  椭圆 SVG 遮罩图片轮播，数组旋转无限滚动
  用于商品详情页图片展示
-->
<template>
  <view class="carousel-stage" @touchstart="onTouchStart" @touchend="onTouchEnd">
    <view class="carousel-container" :style="containerStyle">
      <view
        v-for="(img, i) in displayList"
        :key="i"
        class="carousel-item"
        :style="{ width: itemSize + 'px' }"
      >
        <image :src="img" mode="aspectFill" class="carousel-item__img" />
        <view v-if="showOverlay" class="carousel-item__overlay">
          <text class="carousel-item__count">{{ currentIndex + 1 }} / {{ images.length }}</text>
        </view>
      </view>
    </view>

    <!-- 指示器圆点 -->
    <view v-if="showDots" class="carousel-dots">
      <view
        v-for="(_, i) in images"
        :key="i"
        class="carousel-dot"
        :class="{ 'carousel-dot--active': i === currentIndex }"
        @click="goTo(i)"
      />
    </view>

    <!-- 左右箭头 -->
    <view v-if="showArrows" class="carousel-arrows">
      <view class="carousel-arrow" @click="prev">‹</view>
      <view class="carousel-arrow" @click="next">›</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  images: string[]
  itemSize?: number
  showDots?: boolean
  showArrows?: boolean
  showOverlay?: boolean
  autoPlay?: boolean
  interval?: number
}>(), {
  itemSize: 520,
  showDots: true,
  showArrows: false,
  showOverlay: true,
  autoPlay: true,
  interval: 4000
})

const imgList = ref<string[]>([...props.images])
const currentIndex = ref(0)
const isTransitioning = ref(false)
let autoTimer: ReturnType<typeof setInterval> | null = null
let touchStartX = 0
let touchStartY = 0

const displayList = computed(() => {
  const list = [...imgList.value]
  return list
})

const containerStyle = computed(() => ({
  transform: `translateX(${-currentIndex.value * props.itemSize}px)`,
  transition: isTransitioning.value
    ? 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
    : 'none'
}))

function next() {
  if (isTransitioning.value || props.images.length <= 1) return
  isTransitioning.value = true
  currentIndex.value++

  setTimeout(() => {
    isTransitioning.value = false
    imgList.value.push(imgList.value.shift()!)
    currentIndex.value = 0
  }, 500)
}

function prev() {
  if (isTransitioning.value || props.images.length <= 1) return
  isTransitioning.value = true

  setTimeout(() => {
    isTransitioning.value = false
    imgList.value.unshift(imgList.value.pop()!)
    currentIndex.value = 0
  }, 500)
}

function goTo(index: number) {
  if (isTransitioning.value) return
  const shift = index - currentIndex.value
  if (shift > 0) {
    for (let i = 0; i < shift; i++) next()
  } else if (shift < 0) {
    for (let i = 0; i < -shift; i++) prev()
  }
}

/* Touch */
function onTouchStart(e: TouchEvent) {
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
}

function onTouchEnd(e: TouchEvent) {
  const dx = touchStartX - e.changedTouches[0].clientX
  const dy = touchStartY - e.changedTouches[0].clientY
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    if (dx > 0) next()
    else prev()
  }
}

/* Auto-play with "设表先关" */
function startAutoPlay() {
  if (!props.autoPlay || props.images.length <= 1) return
  stopAutoPlay()
  autoTimer = setInterval(next, props.interval)
}

function stopAutoPlay() {
  if (autoTimer) {
    clearInterval(autoTimer)
    autoTimer = null
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style lang="scss" scoped>
.carousel-stage {
  position: relative;
  width: 100%;
  overflow: hidden;
  height: 600rpx;
}

.carousel-container {
  display: flex;
  position: relative;
  height: 100%;
  left: calc(50% - 260rpx);
}

.carousel-item {
  flex-shrink: 0;
  height: 100%;
  margin-right: 16rpx;
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1rpx solid var(--border-color);
}

.carousel-item__img {
  width: 100%;
  height: 100%;
}

.carousel-item__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-sm) var(--space-md);
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.5));
}

.carousel-item__count {
  color: #fff;
  font-size: var(--font-size-sm);
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: var(--space-sm);
  position: absolute;
  bottom: var(--space-md);
  left: 50%;
  transform: translateX(-50%);
}

.carousel-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transition: background var(--duration-fast);

  &--active {
    background: #fff;
    width: 28rpx;
    border-radius: 6rpx;
  }
}

.carousel-arrows {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  transform: translateY(-50%);
  padding: 0 var(--space-md);
}

.carousel-arrow {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: var(--text-primary);
}
</style>
