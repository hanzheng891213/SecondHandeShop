<template>
  <view class="star-rating" :class="{ 'star-rating--readonly': readonly }">
    <FaIcon
      v-for="i in 5"
      :key="i"
      :icon="starIcon(i)"
      :solid="true"
      size="32rpx"
      :color="starColor(i)"
      :class="{ star: true }"
      @click="!readonly && setValue(i)"
    />
    <text v-if="showValue" class="star-value">{{ modelValue.toFixed(1) }}</text>
  </view>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: number
  readonly?: boolean
  showValue?: boolean
  size?: 'sm' | 'md'
}>(), {
  readonly: false,
  showValue: false,
  size: 'md'
})

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

function starIcon(index: number): string {
  const v = props.modelValue
  if (v >= index) return 'star'
  if (v >= index - 0.5) return 'star-half-stroke'
  return 'star'
}

function starColor(index: number): string {
  const v = props.modelValue
  if (v >= index) return 'var(--trust-gold)'
  if (v >= index - 0.5) return 'var(--accent-warm)'
  return 'var(--text-tertiary)'
}

function setValue(index: number) {
  emit('update:modelValue', index)
}
</script>

<style lang="scss" scoped>
.star-rating {
  display: inline-flex;
  align-items: center;
  gap: 4rpx;
}

.star {
  transition: transform var(--duration-fast) var(--ease-out);
}

.star-rating:not(.star-rating--readonly) .star:active {
  transform: scale(1.2);
}

.star-value {
  margin-left: var(--space-sm);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}
</style>
