<!--
  ProductSimpleSwiper - [front-skill: carousel-clone.md]
  克隆首图无缝循环轮播，相比椭圆遮罩轮播更轻量
  用于首页热门推荐等简单场景
-->
<template>
  <view class="simple-swiper" @touchstart="onTouchStart" @touchend="onTouchEnd">
    <scroll-view
      class="simple-swiper__scroll"
      scroll-x
      :scroll-left="scrollLeft"
      :scroll-with-animation="isAnimating"
      @scroll="onScroll"
    >
      <view class="simple-swiper__track">
        <view
          v-for="(item, i) in items"
          :key="i"
          class="simple-swiper__item"
          @click="emit('itemClick', item)"
        >
          <slot name="item" :item="item" :index="i % realLength">
            <image
              :src="(item as unknown as { image: string }).image || ''"
              mode="aspectFill"
              class="simple-swiper__img"
            />
          </slot>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts" generic="T">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  items: T[]
  itemWidth?: number
  gap?: number
}>(), {
  itemWidth: 280,
  gap: 16
})

const emit = defineEmits<{
  itemClick: [item: T]
}>()

const realLength = computed(() => props.items.length)
const step = computed(() => props.itemWidth + props.gap)
const currentIndex = ref(0)
const isAnimating = ref(true)
const scrollLeft = ref(0)
let autoTimer: ReturnType<typeof setInterval> | null = null
let touchStartX = 0

function smoothNext() {
  if (props.items.length <= 1) return
  currentIndex.value++
  isAnimating.value = true
  scrollLeft.value = currentIndex.value * step.value

  setTimeout(() => {
    if (currentIndex.value >= realLength.value) {
      currentIndex.value = 0
      isAnimating.value = false
      scrollLeft.value = 0
    }
  }, 400)
}

function smoothPrev() {
  if (props.items.length <= 1) return
  if (currentIndex.value === 0) {
    currentIndex.value = realLength.value
    isAnimating.value = false
    scrollLeft.value = currentIndex.value * step.value
    setTimeout(() => {
      currentIndex.value--
      isAnimating.value = true
      scrollLeft.value = currentIndex.value * step.value
    }, 50)
  } else {
    currentIndex.value--
    isAnimating.value = true
    scrollLeft.value = currentIndex.value * step.value
  }
}

/* Touch */
function onTouchStart(e: TouchEvent) {
  touchStartX = e.touches[0].clientX
  stopAutoPlay()
}

function onTouchEnd(e: TouchEvent) {
  const dx = touchStartX - e.changedTouches[0].clientX
  if (Math.abs(dx) > 30) {
    if (dx > 0) smoothNext()
    else smoothPrev()
  }
  startAutoPlay()
}

function onScroll(e: { detail: { scrollLeft: number } }) {
  // Track scroll position for debugging
}

/* Auto-play */
function startAutoPlay() {
  stopAutoPlay()
  autoTimer = setInterval(smoothNext, 3500)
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
.simple-swiper {
  width: 100%;
  overflow: hidden;
}

.simple-swiper__scroll {
  width: 100%;
  white-space: nowrap;
}

.simple-swiper__track {
  display: inline-flex;
  gap: 16rpx;
  padding: 0 var(--space-lg);
}

.simple-swiper__item {
  flex-shrink: 0;
  width: 280rpx;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1rpx solid var(--border-color);
}

.simple-swiper__img {
  width: 100%;
  height: 360rpx;
}
</style>
