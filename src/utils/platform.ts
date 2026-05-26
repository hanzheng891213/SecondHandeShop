/** 平台信息缓存 */
let platformInfo: {
  platform: string
  system: string
  version: string
  screenWidth: number
  screenHeight: number
  safeArea?: { top: number; bottom: number; left: number; right: number }
} | null = null

export function getPlatformInfo() {
  if (!platformInfo) {
    // 优先使用新版 API（基础库 3.7+），回退到 getSystemInfoSync
    let win: { screenWidth?: number; screenHeight?: number; safeArea?: typeof platformInfo.safeArea } = {}
    let dev: { platform?: string; system?: string } = {}
    let app: { version?: string } = {}

    try {
      win = uni.getWindowInfo()
      dev = uni.getDeviceInfo()
      app = uni.getAppBaseInfo()
    } catch {
      // 回退到旧版 API
      const sys = uni.getSystemInfoSync()
      win = sys
      dev = sys
      app = sys
    }

    platformInfo = {
      platform: dev.platform || '',
      system: dev.system || '',
      version: app.version || '',
      screenWidth: win.screenWidth || 375,
      screenHeight: win.screenHeight || 667,
      safeArea: win.safeArea
    }
  }
  return platformInfo
}

export function isWeChat(): boolean {
  // #ifdef MP-WEIXIN
  return true
  // #endif
  return false
}

export function isApp(): boolean {
  // #ifdef APP-PLUS
  return true
  // #endif
  return false
}

export function isH5(): boolean {
  // #ifdef H5
  return true
  // #endif
  return false
}

export function getSafeBottom(): number {
  const info = getPlatformInfo()
  if (info.safeArea && info.screenHeight) {
    return info.screenHeight - info.safeArea.bottom
  }
  return 0
}
