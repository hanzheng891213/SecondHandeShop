/** 地图位置选择器封装（条件编译处理各端差异） */
export function useLocation() {
  function chooseLocation(): Promise<{
    name: string
    address: string
    latitude: number
    longitude: number
  }> {
    return new Promise((resolve, reject) => {
      uni.chooseLocation({
        success: res => {
          resolve({
            name: res.name || '',
            address: res.address || '',
            latitude: res.latitude,
            longitude: res.longitude
          })
        },
        fail: err => reject(err)
      })
    })
  }

  function getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    return new Promise((resolve, reject) => {
      uni.getLocation({
        type: 'gcj02',
        success: res => {
          resolve({ latitude: res.latitude, longitude: res.longitude })
        },
        fail: err => reject(err)
      })
    })
  }

  return { chooseLocation, getCurrentLocation }
}
