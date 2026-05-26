/**
 * 微信云开发 初始化 + callFunction 通用封装
 * 云开发未配置时安全降级，返回空数据，不影响页面渲染
 */

import type { ApiResponse } from '@/types'

/** 云开发环境 ID（需在微信开发者工具中配置） */
const CLOUD_ENV = ''
let cloudReady = false

/** 初始化云开发 */
export function initCloud(): void {
  // #ifdef MP-WEIXIN
  if (wx.cloud && CLOUD_ENV) {
    wx.cloud.init({
      env: CLOUD_ENV,
      traceUser: true
    })
    cloudReady = true
  }
  // #endif
}

/** 通用云函数调用（云开发未配置时安全降级） */
export async function callCloudFunction<T = unknown>(
  name: string,
  data: Record<string, unknown> = {}
): Promise<ApiResponse<T>> {
  // 云开发未配置 → 返回空数据降级
  if (!cloudReady) {
    return { code: 0, data: null as T, message: 'cloud not configured' }
  }

  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    wx.cloud.callFunction({
      name,
      data,
      success: res => {
        resolve(res.result as ApiResponse<T>)
      },
      fail: err => {
        console.error(`[cloud] ${name} 调用失败:`, err)
        reject(err)
      }
    })
    // #endif
    // #ifndef MP-WEIXIN
    reject(new Error('云开发仅支持微信小程序端'))
    // #endif
  })
}

/** 云存储 - 上传文件 */
export async function uploadToCloud(filePath: string, cloudPath: string): Promise<string> {
  if (!cloudReady) throw new Error('云开发未配置')

  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    wx.cloud.uploadFile({
      cloudPath,
      filePath,
      success: res => { resolve(res.fileID) },
      fail: err => {
        console.error('[cloud] 上传失败:', err)
        reject(err)
      }
    })
    // #endif
    // #ifndef MP-WEIXIN
    reject(new Error('云存储仅支持微信小程序端'))
    // #endif
  })
}

/** 云存储 - 获取临时链接 */
export async function getTempFileURL(
  fileIds: string[]
): Promise<{ fileID: string; tempFileURL: string }[]> {
  if (!cloudReady) return []

  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    wx.cloud.getTempFileURL({
      fileList: fileIds,
      success: res => { resolve(res.fileList) },
      fail: err => {
        console.error('[cloud] 获取文件链接失败:', err)
        reject(err)
      }
    })
    // #endif
    // #ifndef MP-WEIXIN
    reject(new Error('云存储仅支持微信小程序端'))
    // #endif
  })
}

/** 检查云开发环境是否就绪 */
export function isCloudReady(): boolean {
  return cloudReady
}
