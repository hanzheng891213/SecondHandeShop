<template>
  <view class="verification-page">
    <AppNavbar title="学籍认证" show-back />

    <view class="verify-content">
      <view class="verify-intro">
        <FaIcon icon="shield-halved" size="32rpx" color="var(--accent)" />
        <text>认证你的学籍身份，获得认证标识，提升交易信誉度</text>
      </view>

      <uni-forms ref="formRef" :model="form" :rules="rules" label-width="0">
        <uni-forms-item name="realName">
          <uni-easyinput
            v-model="form.realName"
            placeholder="请输入真实姓名"
            :styles="{ background: 'var(--bg-secondary)', borderColor: 'transparent' }"
          />
        </uni-forms-item>
        <uni-forms-item name="studentId">
          <uni-easyinput
            v-model="form.studentId"
            placeholder="请输入学号"
            :styles="{ background: 'var(--bg-secondary)', borderColor: 'transparent' }"
          />
        </uni-forms-item>
        <uni-forms-item name="universityName">
          <uni-easyinput
            v-model="form.universityName"
            placeholder="请输入学校全称"
            :styles="{ background: 'var(--bg-secondary)', borderColor: 'transparent' }"
          />
        </uni-forms-item>
      </uni-forms>

      <view class="form-group">
        <text class="form-label">学生证照片（选填）</text>
        <view class="upload-card" @click="uploadStudentCard">
          <image v-if="studentCardImg" :src="studentCardImg" mode="aspectFill" class="upload-card__img" />
          <text v-else class="upload-card__placeholder">
            <FaIcon icon="camera" size="40rpx" color="var(--text-tertiary)" />
            上传学生证照片
          </text>
        </view>
      </view>

      <view class="form-notice">
        <view class="form-notice__title">
          <FaIcon icon="circle-info" size="28rpx" color="var(--accent)" />
          <text>注意事项</text>
        </view>
        <text class="form-notice__item">• 请确保所填信息真实有效</text>
        <text class="form-notice__item">• 学籍认证审核需要1-2个工作日</text>
        <text class="form-notice__item">• 审核结果将通过系统通知告知</text>
      </view>

      <AppButton variant="primary" @click="submit">
        <FaIcon icon="graduation-cap" size="28rpx" color="#fff" />
        提交认证
      </AppButton>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useUserStore } from '@/stores/user'
import { isValidStudentId } from '@/utils/validate'

const userStore = useUserStore()
const formRef = ref()
const studentCardImg = ref('')

const form = reactive({ realName: '', studentId: '', universityName: '' })

const rules = {
  realName: {
    rules: [{ required: true, errorMessage: '请输入真实姓名' }]
  },
  studentId: {
    rules: [
      { required: true, errorMessage: '请输入学号' },
      {
        validateFunction: (rule: unknown, value: string) => {
          if (!isValidStudentId(value)) return '学号格式不正确（6-12位数字）'
          return true
        }
      }
    ]
  },
  universityName: {
    rules: [{ required: true, errorMessage: '请输入学校名称' }]
  }
}

function uploadStudentCard() {
  uni.chooseImage({ count: 1, sizeType: ['compressed'], sourceType: ['album', 'camera'], success: res => { studentCardImg.value = res.tempFilePaths[0] } })
}

async function submit() {
  try {
    await formRef.value?.validate?.()
  } catch {
    uni.showToast({ title: '请填写完整信息', icon: 'none' })
    return
  }
  try {
    await userStore.submitVerification({ ...form, studentCardImage: studentCardImg.value })
    uni.showToast({ title: '提交成功，等待审核', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1500)
  } catch { uni.showToast({ title: '提交失败', icon: 'none' }) }
}
</script>

<style lang="scss" scoped>
.verification-page { background: var(--bg-primary); min-height: 100vh; }
.verify-content { padding: var(--space-lg); }
.verify-intro { display: flex; align-items: center; gap: var(--space-md); font-size: var(--font-size-md); color: var(--text-secondary); line-height: 1.8; margin-bottom: var(--space-xl); padding: var(--space-md); background: var(--accent-glow); border-radius: var(--radius-md); }
.form-group { margin-bottom: var(--space-lg); }
.form-label { font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--space-sm); display: block; }
.form-input { width: 100%; height: 80rpx; padding: 0 var(--space-md); background: var(--bg-secondary); border-radius: var(--radius-md); font-size: var(--font-size-md); }
.upload-card { width: 100%; height: 300rpx; background: var(--bg-secondary); border: 2rpx dashed var(--border-color); border-radius: var(--radius-md); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-sm); overflow: hidden; }
.upload-card__img { width: 100%; height: 100%; }
.upload-card__placeholder { font-size: var(--font-size-sm); color: var(--text-tertiary); display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); }
.form-notice { background: var(--bg-card); border-radius: var(--radius-lg); padding: var(--space-lg); margin: var(--space-xl) 0; }
.form-notice__title { display: flex; align-items: center; gap: var(--space-sm); font-size: var(--font-size-md); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-md); }
.form-notice__item { font-size: var(--font-size-sm); color: var(--text-secondary); display: block; line-height: 2; }
</style>
