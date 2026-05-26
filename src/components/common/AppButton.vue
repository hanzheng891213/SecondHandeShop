<!--
  AppButton - [front-skill: hover-effects.md] Sliding background button
  支持 primary / ghost / warm / danger 四种变体
-->
<template>
  <button
    class="app-btn"
    :class="[`app-btn--${variant}`, { 'app-btn--sm': size === 'sm', 'app-btn--lg': size === 'lg', 'app-btn--disabled': disabled, 'app-btn--loading': loading }]"
    :disabled="disabled || loading"
    hover-class="none"
    @click="handleClick"
  >
    <view v-if="loading" class="app-btn__spinner" />
    <slot v-else />
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'ghost' | 'warm' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
}>(), {
  variant: 'primary',
  size: 'md'
})

const emit = defineEmits<{ click: [] }>()

function handleClick() {
  if (!props.disabled && !props.loading) {
    emit('click')
  }
}
</script>

<style lang="scss" scoped>
.app-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: 18rpx 40rpx;
  border: 2rpx solid var(--accent);
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
  font-weight: 500;
  background: transparent;
  color: var(--accent);
  overflow: hidden;
  transition: color var(--duration-normal) var(--ease-out),
              border-color var(--duration-normal) var(--ease-out);

  /* [front-skill hover-effects] ::after pseudo-element slides up from below */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--accent);
    transform: translateY(100%);
    transition: transform var(--duration-normal) var(--ease-out);
    z-index: -1;
  }

  &:active::after {
    transform: translateY(0);
  }

  &:active {
    color: var(--text-inverse);
    border-color: var(--accent);
  }

  /* Variants */
  &--primary {
    background: var(--accent);
    color: var(--text-inverse);
    border-color: var(--accent);

    &::after {
      background: var(--accent-dim);
    }
  }

  &--ghost {
    border-color: var(--border-color);
    color: var(--text-secondary);

    &::after {
      background: var(--bg-secondary);
    }
  }

  &--warm {
    background: var(--accent-warm);
    color: #fff;
    border-color: var(--accent-warm);

    &::after {
      background: var(--accent-warm-dim);
    }
  }

  &--danger {
    color: var(--danger);
    border-color: var(--danger);

    &::after {
      background: var(--danger);
    }
  }

  /* Sizes */
  &--sm {
    padding: 10rpx 28rpx;
    font-size: var(--font-size-sm);
  }

  &--lg {
    padding: 24rpx 56rpx;
    font-size: var(--font-size-lg);
  }

  /* States */
  &--disabled {
    opacity: 0.4;
  }

  &--loading {
    cursor: wait;
  }
}

.app-btn__spinner {
  width: 32rpx;
  height: 32rpx;
  border: 3rpx solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
</style>
