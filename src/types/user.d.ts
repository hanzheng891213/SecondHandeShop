/** 用户信息 */
export interface UserProfile {
  _id: string
  openid: string
  nickname: string
  avatar: string
  gender?: 'male' | 'female' | 'unknown'
  phone?: string
  university?: string
  campus?: string
  creditScore: number
  verified: boolean
  verificationStatus: VerificationStatus
  createdAt: number
  updatedAt: number
}

/** 学籍认证状态 */
export type VerificationStatus = 'none' | 'pending' | 'approved' | 'rejected'

/** 学籍认证提交数据 */
export interface VerificationForm {
  studentId: string
  realName: string
  universityName: string
  idCardImage?: string
  studentCardImage?: string
}

/** 信用记录 */
export interface CreditRecord {
  _id: string
  userId: string
  type: 'trade_complete' | 'good_rating' | 'bad_rating' | 'report_valid' | 'report_invalid'
  score: number
  reason: string
  createdAt: number
}
