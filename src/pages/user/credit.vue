<template>
  <view class="credit-page">
    <AppNavbar title="信用积分" show-back />

    <view class="credit-hero">
      <FaIcon icon="medal" size="64rpx" color="var(--trust-gold)" />
      <text class="credit-hero__score">{{ userStore.userInfo?.creditScore || 100 }}</text>
      <text class="credit-hero__label">当前信用分</text>
    </view>

    <view class="credit-rules">
      <view class="rules-title">
        <FaIcon icon="circle-info" size="28rpx" color="var(--accent)" />
        <text>积分规则</text>
      </view>
      <view class="rule-item">
        <text class="rule-item__score">+{{ CREDIT_RULES.tradeComplete }}</text>
        <text class="rule-item__desc">完成一次交易</text>
      </view>
      <view class="rule-item">
        <text class="rule-item__score rule-item__score--positive">+{{ CREDIT_RULES.goodRating }}</text>
        <text class="rule-item__desc">获得好评</text>
      </view>
      <view class="rule-item">
        <text class="rule-item__score rule-item__score--negative">{{ CREDIT_RULES.badRating }}</text>
        <text class="rule-item__desc">获得差评</text>
      </view>
      <view class="rule-item">
        <text class="rule-item__score">+{{ CREDIT_RULES.reportValid }}</text>
        <text class="rule-item__desc">有效举报</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { CREDIT_RULES } from '@/utils/constants'

const userStore = useUserStore()
</script>

<style lang="scss" scoped>
.credit-page { background: var(--bg-primary); min-height: 100vh; }

.credit-hero {
  display: flex; flex-direction: column; align-items: center;
  padding: var(--space-2xl); margin: var(--space-lg);
  background: linear-gradient(135deg, var(--trust-gold-bg), var(--accent-glow));
  border-radius: var(--radius-xl);
}

.credit-hero__score { font-family: var(--font-mono); font-size: 96rpx; font-weight: 700; color: var(--trust-gold); }
.credit-hero__label { font-size: var(--font-size-md); color: var(--text-secondary); margin-top: var(--space-sm); }

.credit-rules { margin: var(--space-lg); padding: var(--space-lg); background: var(--bg-card); border-radius: var(--radius-lg); }

.rules-title {
  display: flex; align-items: center; gap: var(--space-sm);
  font-size: var(--font-size-lg); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-lg);
}

.rule-item { display: flex; justify-content: space-between; padding: var(--space-md) 0; border-bottom: 1rpx solid var(--border-color); }
.rule-item__score { font-family: var(--font-mono); font-size: var(--font-size-md); font-weight: 600; color: var(--accent); }
.rule-item__score--positive { color: var(--success); }
.rule-item__score--negative { color: var(--danger); }
.rule-item__desc { font-size: var(--font-size-md); color: var(--text-secondary); }
</style>
