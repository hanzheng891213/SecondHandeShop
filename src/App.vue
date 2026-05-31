<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'
import { useAppStore } from '@/stores/app'
import { initCloud } from '@/api/cloud'

const appStore = useAppStore()

onLaunch(() => {
  appStore.initApp()
  // 初始化云开发（未配置 AppID 时安全跳过）
  try {
    initCloud()
  } catch {
    // 云开发环境未配置，跳过
  }
})
</script>

<style lang="scss">
@import '@/styles/theme-light.css';
@import '@/styles/theme-dark.css';
@import '@/styles/uni-ui-theme.css';
@import '@/styles/base.scss';
@import '@/styles/animations.css';
@import '@/static/fontawesome/fa.css';
</style>

<style>
page {
  --safe-bottom: 0px;
}

view,
text,
image,
scroll-view,
input,
button {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
</style>
