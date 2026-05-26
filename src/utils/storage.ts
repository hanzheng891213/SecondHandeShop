/** uni.storage 封装，处理 JSON 序列化和错误 */

export function getStorage<T>(key: string, fallback: T): T {
  try {
    const value = uni.getStorageSync(key)
    if (value === '' || value === undefined || value === null) {
      return fallback
    }
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

export function setStorage(key: string, value: unknown): void {
  try {
    uni.setStorageSync(key, JSON.stringify(value))
  } catch (err) {
    console.error(`[storage] 写入失败 ${key}:`, err)
    uni.showToast({ title: '本地存储空间不足', icon: 'none' })
  }
}

export function removeStorage(key: string): void {
  try {
    uni.removeStorageSync(key)
  } catch {
    // 忽略
  }
}

export function clearStorage(): void {
  try {
    uni.clearStorageSync()
  } catch {
    // 忽略
  }
}
