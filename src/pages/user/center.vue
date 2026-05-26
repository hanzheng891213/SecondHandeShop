<template>
  <view class="user-center-page">
    <!-- Not logged in -->
    <view v-if="!userStore.isLoggedIn" class="login-hint">
      <view class="login-card" @click="goToAuth">
        <FaIcon icon="user" size="80rpx" color="var(--accent)" />
        <text class="login-text">点击登录</text>
        <text class="login-desc">登录后享受完整功能</text>
      </view>
    </view>

    <!-- Logged in -->
    <template v-if="userStore.isLoggedIn && userStore.userInfo">
      <view class="profile-card">
        <image
          :src="userStore.userInfo.avatar || defaultAvatar"
          mode="aspectFill"
          class="profile-card__avatar"
        />
        <view class="profile-card__info">
          <text class="profile-card__name">{{ userStore.userInfo.nickname }}</text>
          <view class="profile-card__badges">
            <UserBadge :user="userStore.userInfo" />
          </view>
        </view>
        <FaIcon icon="user-pen" size="32rpx" color="var(--accent)" @click="goToProfile" />
      </view>

      <view class="credit-card" @click="goToCredit">
        <FaIcon icon="medal" size="48rpx" color="var(--trust-gold)" />
        <text class="credit-card__score">{{ userStore.userInfo.creditScore }}</text>
        <text class="credit-card__label">信用积分</text>
        <FaIcon icon="chevron-right" size="28rpx" color="var(--text-tertiary)" />
      </view>

      <view class="menu-list">
        <view class="menu-item" @click="goToMyProducts">
          <FaIcon icon="box-open" size="36rpx" color="var(--accent)" />
          <text class="menu-item__label">我发布的</text>
          <FaIcon icon="chevron-right" size="28rpx" color="var(--text-tertiary)" />
        </view>
        <view class="menu-item" @click="goToTrade">
          <FaIcon icon="handshake" size="36rpx" color="var(--accent)" />
          <text class="menu-item__label">我的交易</text>
          <FaIcon icon="chevron-right" size="28rpx" color="var(--text-tertiary)" />
        </view>
        <view class="menu-item" @click="goToVerification">
          <FaIcon icon="graduation-cap" size="36rpx" color="var(--accent)" />
          <text class="menu-item__label">学籍认证</text>
          <FaIcon icon="chevron-right" size="28rpx" color="var(--text-tertiary)" />
        </view>
      </view>

      <view class="menu-list">
        <view class="menu-item" @click="toggleTheme">
          <FaIcon :icon="appStore.theme === 'dark' ? 'sun' : 'moon'" size="36rpx" />
          <text class="menu-item__label">暗色模式</text>
          <text class="menu-item__value">{{ appStore.theme === 'dark' ? '已开启' : '已关闭' }}</text>
        </view>
        <view class="menu-item" @click="logout">
          <FaIcon icon="right-from-bracket" size="36rpx" color="var(--danger)" />
          <text class="menu-item__label logout-text">退出登录</text>
        </view>
      </view>
    </template>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'

const userStore = useUserStore()
const appStore = useAppStore()
const defaultAvatar = '/static/images/default-avatar.png'

function goToAuth() { uni.navigateTo({ url: '/pages/user/auth' }) }
function goToProfile() { uni.navigateTo({ url: '/pages/user/profile' }) }
function goToCredit() { uni.navigateTo({ url: '/pages/user/credit' }) }
function goToVerification() { uni.navigateTo({ url: '/pages/user/verification' }) }
function goToTrade() { uni.navigateTo({ url: '/pages/trade/order' }) }
function goToMyProducts() { uni.switchTab({ url: '/pages/product/list' }) }

function toggleTheme() { appStore.toggleTheme() }

function logout() {
  uni.showModal({
    title: '确认退出',
    content: '退出后需要重新登录',
    success: res => { if (res.confirm) userStore.logout() }
  })
}
</script>

<style lang="scss" scoped>
.user-center-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding-bottom: var(--space-3xl);
}

.login-hint {
  padding: var(--space-3xl) var(--space-xl);
}

.login-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-2xl);
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}

.login-text {
  font-size: var(--font-size-xl);
  color: var(--accent);
  font-weight: 600;
  margin-top: var(--space-lg);
}

.login-desc {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
  margin-top: var(--space-sm);
}

.profile-card {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-xl) var(--space-lg);
  background: var(--bg-card);
}

.profile-card__avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
}

.profile-card__info {
  flex: 1;
}

.profile-card__name {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
}

.profile-card__badges {
  margin-top: var(--space-sm);
}

.credit-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  margin: var(--space-md) var(--space-lg);
  background: linear-gradient(135deg, var(--trust-gold-bg), var(--accent-glow));
  border-radius: var(--radius-lg);
}

.credit-card__score {
  font-family: var(--font-mono);
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--trust-gold);
}

.credit-card__label {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.menu-list {
  margin: var(--space-md) var(--space-lg);
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  border-bottom: 1rpx solid var(--border-color);

  &:last-child { border-bottom: none; }
  &:active { background: var(--bg-secondary); }
}

.menu-item__label {
  flex: 1;
  font-size: var(--font-size-md);
  color: var(--text-primary);
}

.menu-item__value {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

.logout-text { color: var(--danger); }
</style>
