import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userApi } from '@/api/user'
import { getStorage, setStorage, removeStorage } from '@/utils/storage'
import type { UserProfile, VerificationForm } from '@/types'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(getStorage('user_token', null))
  const userId = ref<string | null>(getStorage('user_id', null))
  const userInfo = ref<UserProfile | null>(getStorage('user_info', null))
  const creditScore = ref(100)

  const isLoggedIn = computed(() => !!token.value)

  async function login(code: string) {
    const res = await userApi.login(code)
    // cloud 未配置时降级为开发模式模拟登录
    if (res.code === 0 && res.data) {
      token.value = res.data.token
      userId.value = res.data.user._id
      userInfo.value = res.data.user
      setStorage('user_token', token.value)
      setStorage('user_id', userId.value)
      setStorage('user_info', userInfo.value)
    } else if (res.message === 'cloud not configured') {
      // 开发模式模拟登录
      const mockUser = {
        _id: 'dev_' + Date.now(),
        openid: 'dev_openid',
        nickname: '开发测试',
        avatar: '',
        gender: 'unknown' as const,
        phone: '',
        university: '测试大学',
        campus: '主校区',
        creditScore: 100,
        verified: false,
        verificationStatus: 'none' as const,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      token.value = 'dev_token_' + Date.now()
      userId.value = mockUser._id
      userInfo.value = mockUser
      setStorage('user_token', token.value)
      setStorage('user_id', userId.value)
      setStorage('user_info', userInfo.value)
    } else {
      throw new Error(res.message || '登录失败')
    }
  }

  async function loginWithPassword(email: string, password: string) {
    const res = await userApi.loginWithPassword(email, password)
    if (res.code === 0 && res.data) {
      token.value = res.data.token
      userId.value = res.data.user._id
      userInfo.value = res.data.user
      setStorage('user_token', token.value)
      setStorage('user_id', userId.value)
      setStorage('user_info', userInfo.value)
    } else {
      throw new Error(res.message || '登录失败')
    }
  }

  function logout() {
    token.value = null
    userId.value = null
    userInfo.value = null
    removeStorage('user_token')
    removeStorage('user_id')
    removeStorage('user_info')
  }

  async function fetchProfile() {
    if (!userId.value) return
    const res = await userApi.getProfile(userId.value)
    if (res.code === 0 && res.data) {
      userInfo.value = res.data
      setStorage('user_info', res.data)
    }
  }

  async function updateProfile(data: Partial<UserProfile>) {
    const res = await userApi.updateProfile(data)
    if (res.code === 0 && res.data) {
      userInfo.value = { ...userInfo.value!, ...res.data }
      setStorage('user_info', userInfo.value)
    }
  }

  async function submitVerification(data: VerificationForm) {
    const res = await userApi.submitVerification(data)
    if (res.code === 0 && userInfo.value) {
      userInfo.value.verificationStatus = 'pending'
      setStorage('user_info', userInfo.value)
    }
  }

  async function fetchCredit() {
    if (!userId.value) return
    const res = await userApi.getCreditHistory(userId.value)
    if (res.code === 0 && res.data) {
      creditScore.value = res.data.score
    }
  }

  return {
    token, userId, userInfo, creditScore, isLoggedIn,
    login, loginWithPassword, logout, fetchProfile, updateProfile, submitVerification, fetchCredit
  }
})
