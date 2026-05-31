<template>
  <view class="trade-detail-page">
    <AppNavbar title="交易详情" show-back />

    <view class="trade-detail-content">
      <view class="trade-header">
        <text class="trade-title">交易进度</text>
        <AppTag :label="statusLabel" :color="statusColor" size="sm" />
      </view>

      <uni-steps
        :options="stepOptions"
        :active="activeStep"
        active-color="var(--accent)"
        direction="column"
      />

      <view v-if="actionText && activeStep < 3" class="trade-action">
        <AppButton variant="primary" @click="handleAction">{{ actionText }}</AppButton>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeStep = ref(0)
const actionText = ref('确认面交')

const stepOptions = [
  { title: '预约', desc: '今天 14:30' },
  { title: '见面交易', desc: '' },
  { title: '确认完成', desc: '' },
  { title: '互相评价', desc: '' }
]

const statusMap: Record<number, { label: string; color: string }> = {
  0: { label: '已预约', color: '#f59e0b' },
  1: { label: '已面交', color: '#0d9488' },
  2: { label: '已完成', color: '#16a34a' },
  3: { label: '已评价', color: '#d97706' }
}

const statusLabel = computed(() => statusMap[activeStep.value]?.label || '已预约')
const statusColor = computed(() => statusMap[activeStep.value]?.color || '#f59e0b')

function handleAction() {
  if (activeStep.value === 0) {
    activeStep.value = 1
    actionText.value = '确认完成'
  } else if (activeStep.value === 1) {
    activeStep.value = 2
    actionText.value = '去评价'
  } else if (activeStep.value === 2) {
    activeStep.value = 3
    actionText.value = ''
    uni.showToast({ title: '评价完成', icon: 'success' })
  }
}
</script>

<style lang="scss" scoped>
.trade-detail-page {
  background: var(--bg-primary);
  min-height: 100vh;
}

.trade-detail-content {
  padding: var(--space-lg);
}

.trade-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-lg);
}

.trade-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
}

.uni-steps {
  margin-bottom: var(--space-xl);
}

.trade-action {
  padding-top: var(--space-xl);
  border-top: 1rpx solid var(--border-color);
}
</style>
