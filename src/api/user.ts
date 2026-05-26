import { callCloudFunction } from './cloud'
import type { UserProfile, VerificationForm } from '@/types'

export const userApi = {
  /** 微信登录 */
  login(code: string) {
    return callCloudFunction<{ token: string; user: UserProfile }>('login', { code })
  },

  /** 获取用户资料 */
  getProfile(userId: string) {
    return callCloudFunction<UserProfile>('user', { action: 'getProfile', userId })
  },

  /** 更新用户资料 */
  updateProfile(data: Partial<UserProfile>) {
    return callCloudFunction<UserProfile>('user', { action: 'updateProfile', data })
  },

  /** 提交学籍认证 */
  submitVerification(data: VerificationForm) {
    return callCloudFunction<{ status: string }>('user', { action: 'verify', data })
  },

  /** 获取信用记录 */
  getCreditHistory(userId: string) {
    return callCloudFunction<{ list: unknown[]; score: number }>('user', {
      action: 'getCreditHistory',
      userId
    })
  }
}
