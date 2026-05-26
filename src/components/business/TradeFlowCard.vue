<template>
  <view class="trade-card">
    <view class="trade-card__header">
      <text class="trade-card__title">交易进度</text>
      <AppTag :label="statusLabel" :color="statusColor" size="sm" />
    </view>

    <view class="trade-steps">
      <view
        v-for="(step, i) in steps"
        :key="i"
        class="trade-step"
        :class="{ 'trade-step--done': i <= activeStep, 'trade-step--current': i === activeStep }"
      >
        <view class="trade-step__dot">
          <FaIcon v-if="i < activeStep" icon="check" size="20rpx" color="#fff" />
          <text v-else>{{ i + 1 }}</text>
        </view>
        <text class="trade-step__label">{{ step.label }}</text>
        <text v-if="i <= activeStep && step.time" class="trade-step__time">{{ step.time }}</text>
      </view>
    </view>

    <view v-if="actionText" class="trade-card__action">
      <AppButton variant="primary" size="sm" @click="emit('action')">{{ actionText }}</AppButton>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: string
  steps: { label: string; time?: string }[]
  activeStep: number
  actionText?: string
}>()

const emit = defineEmits<{ action: [] }>()

const statusMap: Record<string, { label: string; color: string }> = {
  reserved: { label: '已预约', color: '#f59e0b' },
  met: { label: '已面交', color: '#0d9488' },
  completed: { label: '已完成', color: '#16a34a' },
  rated: { label: '已评价', color: '#d97706' },
  cancelled: { label: '已取消', color: '#9aaba2' }
}

const statusInfo = computed(() => statusMap[props.status] || { label: props.status, color: '#9aaba2' })
const statusLabel = computed(() => statusInfo.value.label)
const statusColor = computed(() => statusInfo.value.color)
</script>

<style lang="scss" scoped>
.trade-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1rpx solid var(--border-color);
  padding: var(--space-lg);
}

.trade-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-lg);
}

.trade-card__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.trade-steps {
  display: flex;
  justify-content: space-between;
}

.trade-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 20rpx;
    left: 50%;
    width: 100%;
    height: 2rpx;
    background: var(--border-color);
  }

  &--done:not(:last-child)::after {
    background: var(--accent);
  }
}

.trade-step__dot {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background: var(--bg-secondary);
  color: var(--text-tertiary);
  font-size: var(--font-size-xs);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.trade-step--done .trade-step__dot {
  background: var(--accent);
}

.trade-step--current .trade-step__dot {
  background: var(--accent-warm);
  color: #fff;
}

.trade-step__label {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-top: var(--space-sm);
}

.trade-step--done .trade-step__label,
.trade-step--current .trade-step__label {
  color: var(--text-primary);
}

.trade-step__time {
  font-size: 18rpx;
  color: var(--text-tertiary);
  margin-top: 4rpx;
}

.trade-card__action {
  margin-top: var(--space-lg);
  text-align: center;
}
</style>
