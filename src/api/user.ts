import { callCloudFunction, isCloudReady } from './cloud'
import { mockUser, mockAccounts, mockCreditHistory } from './mock'
import type { UserProfile, VerificationForm } from '@/types'

export const userApi = {
  /** 微信登录 */
  login(code: string) {
    if (!isCloudReady()) {
      return Promise.resolve({
        code: 0,
        data: { token: 'dev_token_' + Date.now(), user: mockUser },
        message: 'ok (mock)'
      })
    }
    return callCloudFunction<{ token: string; user: UserProfile }>('login', { code })
  },

  /** 账号密码登录 */
  loginWithPassword(email: string, password: string) {
    if (!isCloudReady()) {
      const account = mockAccounts[email]
      if (!account || account.password !== password) {
        return Promise.resolve({ code: 1, data: null as unknown as { token: string; user: UserProfile }, message: '账号或密码错误' })
      }
      return Promise.resolve({
        code: 0,
        data: { token: 'dev_token_' + Date.now(), user: account.user },
        message: 'ok (mock)'
      })
    }
    return callCloudFunction<{ token: string; user: UserProfile }>('login', { action: 'passwordLogin', email, password })
  },

  /** 获取用户资料 */
  getProfile(_userId: string) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: mockUser, message: 'ok (mock)' })
    }
    return callCloudFunction<UserProfile>('user', { action: 'getProfile', userId: _userId })
  },

  /** 更新用户资料 */
  updateProfile(data: Partial<UserProfile>) {
    if (!isCloudReady()) {
      Object.assign(mockUser, data, { updatedAt: Date.now() })
      return Promise.resolve({ code: 0, data: mockUser, message: 'ok (mock)' })
    }
    return callCloudFunction<UserProfile>('user', { action: 'updateProfile', data })
  },

  /** 提交学籍认证 */
  submitVerification(_data: VerificationForm) {
    if (!isCloudReady()) {
      mockUser.verificationStatus = 'pending'
      return Promise.resolve({ code: 0, data: { status: 'pending' }, message: 'ok (mock)' })
    }
    return callCloudFunction<{ status: string }>('user', { action: 'verify', data: _data })
  },

  /** 获取信用记录 */
  getCreditHistory(_userId: string) {
    if (!isCloudReady()) {
      return Promise.resolve({ code: 0, data: mockCreditHistory, message: 'ok (mock)' })
    }
    return callCloudFunction<{ list: unknown[]; score: number }>('user', {
      action: 'getCreditHistory',
      userId: _userId
    })
  }
}
