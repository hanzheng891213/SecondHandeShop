import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

export function useTheme() {
  const appStore = useAppStore()

  const isDark = computed(() => appStore.theme === 'dark')

  function toggle() {
    appStore.toggleTheme()
  }

  function setTheme(mode: 'light' | 'dark') {
    appStore.setTheme(mode)
  }

  return { isDark, toggle, setTheme }
}
