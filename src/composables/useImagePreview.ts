/** uni.previewImage 封装 */
export function useImagePreview() {
  function preview(urls: string[], current = 0) {
    uni.previewImage({ urls, current })
  }

  function previewSingle(url: string) {
    uni.previewImage({ urls: [url] })
  }

  return { preview, previewSingle }
}
