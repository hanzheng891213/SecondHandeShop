<template>
  <view v-if="visible" class="modal-mask" @click="maskClose && emit('close')">
    <view class="modal-sheet" :class="{ 'modal-sheet--show': visible }" @click.stop>
      <view v-if="showHandle" class="modal-sheet__handle" />
      <view class="modal-sheet__header" v-if="$slots.header || title">
        <text class="modal-sheet__title">{{ title }}</text>
        <FaIcon
          icon="xmark"
          size="36rpx"
          color="var(--text-tertiary)"
          class="modal-sheet__close"
          @click="emit('close')"
        />
      </view>
      <scroll-view class="modal-sheet__body" scroll-y>
        <slot />
      </scroll-view>
      <view v-if="$slots.footer" class="modal-sheet__footer safe-bottom">
        <slot name="footer" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  visible: boolean
  title?: string
  showHandle?: boolean
  maskClose?: boolean
}>(), {
  showHandle: true,
  maskClose: true
})

const emit = defineEmits<{ close: [] }>()
</script>

<style lang="scss" scoped>
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  background: var(--bg-overlay);
  display: flex;
  align-items: flex-end;
  animation: fade-in 0.3s var(--ease-out);
}

.modal-sheet {
  width: 100%;
  max-height: 80vh;
  background: var(--bg-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  display: flex;
  flex-direction: column;
  animation: slide-up-fade 0.3s var(--ease-spring);
}

.modal-sheet__handle {
  width: 60rpx;
  height: 8rpx;
  margin: var(--space-md) auto 0;
  background: var(--border-color);
  border-radius: var(--radius-full);
}

.modal-sheet__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg);
  border-bottom: 1rpx solid var(--border-color);
}

.modal-sheet__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.modal-sheet__close {
  padding: var(--space-sm);
}

.modal-sheet__body {
  flex: 1;
  padding: var(--space-lg);
  max-height: 50vh;
}

.modal-sheet__footer {
  padding: var(--space-lg);
  border-top: 1rpx solid var(--border-color);
}
</style>
