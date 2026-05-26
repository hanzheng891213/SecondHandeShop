<template>
  <view class="auth-page">
    <view class="auth-card">
      <FaIcon icon="box-open" size="80rpx" color="var(--accent)" />
      <text class="auth-title">二手校园</text>
      <text class="auth-subtitle">校园二手交易平台</text>
      <button class="auth-btn" @click="handleLogin">
        <FaIcon icon="weixin" brands size="36rpx" color="#fff" />
        微信一键登录
      </button>
      <text class="auth-agreement">
        登录即表示同意《用户协议》和《隐私政策》
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

async function handleLogin() {
  try {
    const loginRes = await uni.login({ provider: 'weixin' })
    if (loginRes.code) {
      await userStore.login(loginRes.code)
      uni.switchTab({ url: '/pages/index/index' })
    }
  } catch (err) {
    console.error('登录失败:', err)
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.auth-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--bg-primary);
  padding: var(--space-xl);
}

.auth-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 600rpx;
  padding: var(--space-3xl) var(--space-xl);
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

.auth-title {
  font-family: var(--font-display);
  font-size: var(--font-size-2xl);
  color: var(--text-primary);
  margin-top: var(--space-lg);
  margin-bottom: var(--space-sm);
}

.auth-subtitle {
  font-size: var(--font-size-md);
  color: var(--text-secondary);
  margin-bottom: var(--space-2xl);
}

.auth-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: var(--space-md) 0;
  background: var(--accent);
  color: var(--text-inverse);
  border: none;
  border-radius: var(--radius-full);
  font-size: var(--font-size-lg);
  font-weight: 500;
}

.auth-agreement {
  margin-top: var(--space-lg);
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}
</style>
