<template>
  <view class="auth-page">
    <view class="auth-card">
      <FaIcon icon="box-open" size="80rpx" color="var(--accent)" />
      <text class="auth-title">二手校园</text>
      <text class="auth-subtitle">校园二手交易平台</text>

      <!-- 登录方式切换 -->
      <view class="auth-tabs">
        <view
          class="auth-tab"
          :class="{ 'auth-tab--active': loginMode === 'wechat' }"
          @click="loginMode = 'wechat'"
        >
          <FaIcon icon="weixin" brands size="32rpx" />
          <text>微信登录</text>
        </view>
        <view
          class="auth-tab"
          :class="{ 'auth-tab--active': loginMode === 'account' }"
          @click="loginMode = 'account'"
        >
          <FaIcon icon="user" size="32rpx" />
          <text>账号登录</text>
        </view>
      </view>

      <!-- 微信登录 -->
      <template v-if="loginMode === 'wechat'">
        <button class="auth-btn auth-btn--wechat" @click="handleWechatLogin">
          <FaIcon icon="weixin" brands size="36rpx" color="#fff" />
          微信一键登录
        </button>
      </template>

      <!-- 账号密码登录 -->
      <template v-else>
        <view class="account-form">
          <view class="form-input">
            <FaIcon icon="envelope" size="32rpx" color="var(--text-tertiary)" />
            <input
              v-model="email"
              class="form-input__field"
              type="text"
              placeholder="请输入邮箱"
              placeholder-style="color: var(--text-tertiary)"
            />
          </view>
          <view class="form-input">
            <FaIcon icon="lock" size="32rpx" color="var(--text-tertiary)" />
            <input
              v-model="password"
              class="form-input__field"
              type="text"
              :password="!showPassword"
              placeholder="请输入密码"
              placeholder-style="color: var(--text-tertiary)"
            />
            <FaIcon
              :icon="showPassword ? 'eye-slash' : 'eye'"
              size="28rpx"
              color="var(--text-tertiary)"
              @click="showPassword = !showPassword"
            />
          </view>
          <button class="auth-btn auth-btn--account" :disabled="loading" @click="handleAccountLogin">
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </view>
      </template>

      <text class="auth-agreement">
        登录即表示同意《用户协议》和《隐私政策》
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const loginMode = ref<'wechat' | 'account'>('wechat')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)

async function handleWechatLogin() {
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

async function handleAccountLogin() {
  if (!email.value.trim()) {
    uni.showToast({ title: '请输入邮箱', icon: 'none' })
    return
  }
  if (!password.value) {
    uni.showToast({ title: '请输入密码', icon: 'none' })
    return
  }

  loading.value = true
  try {
    await userStore.loginWithPassword(email.value.trim(), password.value)
    uni.switchTab({ url: '/pages/index/index' })
  } catch (err: any) {
    uni.showToast({ title: err.message || '登录失败', icon: 'none' })
  } finally {
    loading.value = false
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
  margin-bottom: var(--space-xl);
}

// 登录方式切换
.auth-tabs {
  display: flex;
  width: 100%;
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  padding: 6rpx;
  margin-bottom: var(--space-xl);
}

.auth-tab {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  padding: var(--space-sm) 0;
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  transition: all 0.2s;

  &--active {
    background: var(--bg-card);
    color: var(--accent);
    font-weight: 600;
    box-shadow: var(--shadow-sm);
  }
}

// 微信登录按钮
.auth-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: var(--space-md) 0;
  border: none;
  border-radius: var(--radius-full);
  font-size: var(--font-size-lg);
  font-weight: 500;
}

.auth-btn--wechat {
  background: var(--accent);
  color: var(--text-inverse);
}

// 账号表单
.account-form {
  width: 100%;
}

.form-input {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
  margin-bottom: var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  border: 2rpx solid transparent;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: var(--accent);
    background: var(--bg-card);
  }
}

.form-input__field {
  flex: 1;
  font-size: var(--font-size-md);
  color: var(--text-primary);
}

// 账号登录按钮
.auth-btn--account {
  margin-top: var(--space-sm);
  background: var(--accent);
  color: var(--text-inverse);

  &[disabled] {
    opacity: 0.6;
  }
}

.auth-agreement {
  margin-top: var(--space-lg);
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}
</style>
