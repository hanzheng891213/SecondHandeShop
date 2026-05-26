<template>
  <view class="trade-detail-page">
    <AppNavbar title="交易详情" show-back />

    <!-- 交易进度 -->
    <view class="trade-detail-content">
      <TradeFlowCard
        :status="tradeStatus"
        :steps="tradeSteps"
        :active-step="activeStep"
        :action-text="actionText"
        @action="handleAction"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tradeStatus = ref('reserved')
const activeStep = ref(0)

const tradeSteps = [
  { label: '预约', time: '今天 14:30' },
  { label: '见面交易', time: '' },
  { label: '确认完成', time: '' },
  { label: '互相评价', time: '' }
]

const actionText = ref('确认面交')

function handleAction() {
  if (activeStep.value === 0) {
    activeStep.value = 1
    tradeStatus.value = 'met'
    actionText.value = '确认完成'
  } else if (activeStep.value === 1) {
    activeStep.value = 2
    tradeStatus.value = 'completed'
    actionText.value = '去评价'
  } else if (activeStep.value === 2) {
    uni.showToast({ title: '评价功能开发中', icon: 'none' })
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
</style>
