/** API 统一响应格式 */
export interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

/** 分页响应 */
export interface PaginatedResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

/** 分页请求参数 */
export interface PaginationParams {
  page: number
  pageSize: number
}

/** 云函数调用选项 */
export interface CloudCallOptions {
  name: string
  data?: Record<string, unknown>
}
