import { uploadToCloud } from './cloud'

/** 云存储图片上传（含压缩 + 并发控制） */
export async function uploadImages(filePaths: string[]): Promise<string[]> {
  const results: string[] = []
  const concurrency = 3

  for (let i = 0; i < filePaths.length; i += concurrency) {
    const batch = filePaths.slice(i, i + concurrency)
    const batchResults = await Promise.all(
      batch.map(async (path, idx) => {
        try {
          // 压缩图片
          const compressed = await compressImage(path)
          const fileName = `products/${Date.now()}_${i + idx}_${Math.random().toString(36).slice(2, 8)}.jpg`
          const cloudPath = await uploadToCloud(compressed, fileName)
          return cloudPath
        } catch (err) {
          console.error('[upload] 上传失败:', err)
          throw err
        }
      })
    )
    results.push(...batchResults)
  }

  return results
}

/** 图片压缩 */
async function compressImage(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    uni.compressImage({
      src: filePath,
      quality: 80,
      success: res => resolve(res.tempFilePath),
      fail: err => {
        // 压缩失败时使用原图
        console.warn('[upload] 压缩失败，使用原图:', err)
        resolve(filePath)
      }
    })
    // #endif
    // #ifndef MP-WEIXIN
    resolve(filePath)
    // #endif
  })
}
