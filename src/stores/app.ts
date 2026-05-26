import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getStorage, setStorage } from '@/utils/storage'

export const useAppStore = defineStore('app', () => {
  const theme = ref<'light' | 'dark'>(getStorage('app_theme', 'light'))
  const isOnline = ref(true)

  function initApp() {
    // 恢复主题
    applyTheme(theme.value)

    // 监听网络状态
    uni.onNetworkStatusChange(res => {
      isOnline.value = res.isConnected
    })
  }

  function setTheme(mode: 'light' | 'dark') {
    theme.value = mode
    setStorage('app_theme', mode)
    applyTheme(mode)
  }

  function toggleTheme() {
    setTheme(theme.value === 'light' ? 'dark' : 'light')
  }

  function applyTheme(mode: 'light' | 'dark') {
    // 微信小程序：通过 page 类切换
    // #ifdef MP-WEIXIN
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    if (currentPage) {
      const pageId = (currentPage as unknown as Record<string, string>).__wxWebviewId__ || ''
      // 微信小程序需要用 page 级别的 dark 类
    }
    // #endif
    // #ifdef H5
    document.documentElement.classList.toggle('dark', mode === 'dark')
    // #endif
  }

  return { theme, isOnline, initApp, setTheme, toggleTheme }
})
