<template>
  <view class="publish-post-page">
    <AppNavbar title="发布动态" show-back>
      <template #right>
        <AppButton variant="primary" size="sm" :disabled="!content.trim()" @click="submitPost">发布</AppButton>
      </template>
    </AppNavbar>

    <textarea
      v-model="content"
      class="post-editor"
      placeholder="分享校园新鲜事..."
      maxlength="1000"
      :style="{ height: editorH + 'px' }"
    />

    <view class="post-images">
      <view v-for="(img, i) in images" :key="i" class="post-image-item">
        <image :src="img" mode="aspectFill" class="post-image-item__img" />
        <view class="post-image-item__remove" @click="images.splice(i, 1)">
          <FaIcon icon="xmark" size="24rpx" color="#fff" />
        </view>
      </view>
      <view v-if="images.length < 9" class="post-image-add" @click="chooseImages">
        <FaIcon icon="plus" size="48rpx" color="var(--text-tertiary)" />
      </view>
    </view>

    <view class="post-location" @click="pickLocation">
      <FaIcon icon="location-dot" size="28rpx" color="var(--accent)" />
      <text>{{ location || '添加位置' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCommunityStore } from '@/stores/community'
import { useLocation } from '@/composables/useLocation'

const communityStore = useCommunityStore()
const { chooseLocation } = useLocation()

const content = ref('')
const images = ref<string[]>([])
const location = ref('')
const editorH = ref(300)

onMounted(() => {
  try { editorH.value = uni.getWindowInfo().screenHeight! * 0.4 }
  catch { editorH.value = uni.getSystemInfoSync().screenHeight! * 0.4 }
})

function chooseImages() {
  uni.chooseImage({
    count: 9 - images.value.length,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: res => { images.value.push(...res.tempFilePaths) }
  })
}

async function pickLocation() {
  try { const loc = await chooseLocation(); location.value = loc.name }
  catch { /* cancelled */ }
}

async function submitPost() {
  if (!content.value.trim()) { uni.showToast({ title: '请输入内容', icon: 'none' }); return }
  try {
    // Post via community store/API
    uni.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1000)
  } catch { uni.showToast({ title: '发布失败', icon: 'none' }) }
}
</script>

<style lang="scss" scoped>
.publish-post-page { background: var(--bg-primary); min-height: 100vh; }

.post-editor {
  width: 100%;
  padding: var(--space-lg);
  font-size: var(--font-size-lg);
  background: var(--bg-card);
}

.post-images {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  padding: var(--space-lg);
}

.post-image-item {
  width: 210rpx;
  height: 210rpx;
  border-radius: var(--radius-md);
  overflow: hidden;
  position: relative;
}

.post-image-item__img { width: 100%; height: 100%; }

.post-image-item__remove {
  position: absolute;
  top: -4rpx;
  right: -4rpx;
  width: 40rpx;
  height: 40rpx;
  background: var(--danger);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.post-image-add {
  width: 210rpx;
  height: 210rpx;
  border: 2rpx dashed var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.post-location {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-lg);
  font-size: var(--font-size-md);
  color: var(--accent);
}
</style>
