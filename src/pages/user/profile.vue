<template>
  <view class="profile-page">
    <AppNavbar title="编辑资料" show-back />

    <view class="profile-form">
      <!-- 头像 -->
      <view class="form-avatar" @click="changeAvatar">
        <image :src="avatar || defaultAvatar" mode="aspectFill" class="form-avatar__img" />
        <text class="form-avatar__hint">点击更换头像</text>
      </view>

      <!-- 昵称 -->
      <view class="form-group">
        <text class="form-label">昵称</text>
        <input v-model="nickname" class="form-input" placeholder="请输入昵称" maxlength="20" />
      </view>

      <!-- 手机号 -->
      <view class="form-group">
        <text class="form-label">手机号</text>
        <input v-model="phone" class="form-input" type="number" placeholder="请输入手机号" maxlength="11" />
      </view>

      <!-- 学校 -->
      <view class="form-group">
        <text class="form-label">学校</text>
        <input v-model="university" class="form-input" placeholder="请输入学校名称" />
      </view>

      <!-- 保存 -->
      <view class="form-save">
        <AppButton variant="primary" @click="saveProfile">保存修改</AppButton>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const defaultAvatar = '/static/images/default-avatar.png'
const avatar = ref(userStore.userInfo?.avatar || '')
const nickname = ref(userStore.userInfo?.nickname || '')
const phone = ref(userStore.userInfo?.phone || '')
const university = ref(userStore.userInfo?.university || '')

function changeAvatar() {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: res => {
      avatar.value = res.tempFilePaths[0]
    }
  })
}

async function saveProfile() {
  try {
    await userStore.updateProfile({
      nickname: nickname.value,
      phone: phone.value,
      university: university.value
    })
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1000)
  } catch {
    uni.showToast({ title: '保存失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.profile-page {
  background: var(--bg-primary);
  min-height: 100vh;
}

.profile-form {
  padding: var(--space-lg);
}

.form-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-xl) 0;
}

.form-avatar__img {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
}

.form-avatar__hint {
  font-size: var(--font-size-sm);
  color: var(--accent);
  margin-top: var(--space-md);
}

.form-group {
  margin-bottom: var(--space-lg);
}

.form-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-sm);
  display: block;
}

.form-input {
  width: 100%;
  height: 80rpx;
  padding: 0 var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  font-size: var(--font-size-md);
}

.form-save {
  margin-top: var(--space-2xl);
}
</style>
