<template>
  <view class="profile-page">
    <AppNavbar title="编辑资料" show-back />

    <view class="profile-form">
      <view class="form-avatar" @click="changeAvatar">
        <image :src="avatar || defaultAvatar" mode="aspectFill" class="form-avatar__img" />
        <text class="form-avatar__hint">点击更换头像</text>
      </view>

      <uni-forms ref="formRef" :model="formData" :rules="rules" label-width="0">
        <uni-forms-item name="nickname">
          <uni-easyinput
            v-model="formData.nickname"
            placeholder="请输入昵称"
            maxlength="20"
            :styles="{ background: 'var(--bg-secondary)', borderColor: 'transparent' }"
          />
        </uni-forms-item>

        <uni-forms-item name="phone">
          <uni-easyinput
            v-model="formData.phone"
            type="number"
            placeholder="请输入手机号"
            maxlength="11"
            :styles="{ background: 'var(--bg-secondary)', borderColor: 'transparent' }"
          />
        </uni-forms-item>

        <uni-forms-item name="university">
          <uni-easyinput
            v-model="formData.university"
            placeholder="请输入学校名称"
            :styles="{ background: 'var(--bg-secondary)', borderColor: 'transparent' }"
          />
        </uni-forms-item>
      </uni-forms>

      <view class="form-save">
        <AppButton variant="primary" @click="saveProfile">保存修改</AppButton>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useUserStore } from '@/stores/user'
import { isValidPhone } from '@/utils/validate'

const userStore = useUserStore()
const defaultAvatar = '/static/images/default-avatar.png'
const formRef = ref()

const avatar = ref(userStore.userInfo?.avatar || '')

const formData = reactive({
  nickname: userStore.userInfo?.nickname || '',
  phone: userStore.userInfo?.phone || '',
  university: userStore.userInfo?.university || ''
})

const rules = {
  nickname: {
    rules: [
      { required: true, errorMessage: '昵称不能为空' },
      { minLength: 2, maxLength: 20, errorMessage: '昵称长度在 2 到 20 个字符' }
    ]
  },
  phone: {
    rules: [
      { required: false },
      {
        validateFunction: (rule: unknown, value: string) => {
          if (value && !isValidPhone(value)) return '手机号格式不正确'
          return true
        }
      }
    ]
  }
}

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
    await formRef.value?.validate?.()
  } catch {
    return
  }
  try {
    await userStore.updateProfile({ ...formData })
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1000)
  } catch {
    uni.showToast({ title: '保存失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.profile-page { background: var(--bg-primary); min-height: 100vh; }

.profile-form { padding: var(--space-lg); }

.form-avatar {
  display: flex; flex-direction: column; align-items: center;
  padding: var(--space-xl) 0;
}

.form-avatar__img {
  width: 160rpx; height: 160rpx; border-radius: 50%;
  border: 4rpx solid var(--accent);
}

.form-avatar__hint {
  font-size: var(--font-size-sm); color: var(--accent); margin-top: var(--space-md);
}

.form-save { margin-top: var(--space-2xl); }
</style>
