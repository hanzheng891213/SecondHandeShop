<template>
  <view class="publish-page">
    <view class="steps">
      <view v-for="(step, i) in steps" :key="i" class="step" :class="{ 'step--active': i === currentStep, 'step--done': i < currentStep }">
        <view class="step__dot">
          <FaIcon v-if="i < currentStep" icon="check" size="22rpx" color="#fff" />
          <text v-else>{{ i + 1 }}</text>
        </view>
        <text class="step__label">{{ step }}</text>
      </view>
    </view>

    <view v-if="currentStep === 0" class="step-content">
      <text class="step-title"><FaIcon icon="images" size="32rpx" color="var(--accent)" /> 选择商品图片</text>
      <view class="image-grid">
        <view v-for="(img, i) in images" :key="i" class="image-item" @click="removeImage(i)">
          <image :src="img" mode="aspectFill" class="image-item__img" />
          <view class="image-item__remove"><FaIcon icon="xmark" size="24rpx" color="#fff" /></view>
        </view>
        <view v-if="images.length < 9" class="image-add" @click="chooseImages">
          <FaIcon icon="plus" size="48rpx" color="var(--text-tertiary)" />
          <text class="image-add__text">{{ images.length }}/9</text>
        </view>
      </view>
    </view>

    <view v-if="currentStep === 1" class="step-content">
      <text class="step-title"><FaIcon icon="tag" size="32rpx" color="var(--accent)" /> 填写商品信息</text>
      <view class="form-group">
        <text class="form-label">商品标题</text>
        <input v-model="form.title" class="form-input" placeholder="例如：九成新大学英语教材" maxlength="50" />
      </view>
      <view class="form-group">
        <text class="form-label">价格</text>
        <view class="price-input-wrap">
          <text class="price-symbol">¥</text>
          <input v-model="priceStr" class="form-input price-input" type="digit" placeholder="0.00" />
        </view>
      </view>
      <view class="form-group">
        <text class="form-label">原价（选填）</text>
        <input v-model="originalPriceStr" class="form-input" type="digit" placeholder="原购买价格" />
      </view>
      <view class="form-group">
        <text class="form-label">分类</text>
        <view class="chip-grid">
          <view v-for="cat in PRODUCT_CATEGORIES" :key="cat.key" class="chip" :class="{ 'chip--active': form.category === cat.key }" @click="form.category = cat.key">
            <FaIcon :icon="cat.icon" size="24rpx" /> <text>{{ cat.label }}</text>
          </view>
        </view>
      </view>
      <view class="form-group">
        <text class="form-label">成色</text>
        <view class="chip-grid">
          <view v-for="c in PRODUCT_CONDITIONS" :key="c.key" class="chip" :class="{ 'chip--active': form.condition === c.key }" :style="form.condition === c.key ? { borderColor: c.color, color: c.color, background: c.color + '15' } : {}" @click="form.condition = c.key">
            <text>{{ c.label }}</text>
          </view>
        </view>
      </view>
      <view class="form-group">
        <text class="form-label">商品描述</text>
        <textarea v-model="form.description" class="form-textarea" placeholder="描述商品使用情况、出售原因..." maxlength="500" />
      </view>
    </view>

    <view v-if="currentStep === 2" class="step-content">
      <text class="step-title"><FaIcon icon="location-dot" size="32rpx" color="var(--accent)" /> 选择面交地点</text>
      <view class="location-card" @click="pickLocation">
        <text v-if="form.meetupLocation" class="location-selected">
          <FaIcon icon="map-pin" size="28rpx" /> {{ form.meetupLocation.name }}
          <text class="location-address">{{ form.meetupLocation.address }}</text>
        </text>
        <view v-else class="location-placeholder">
          <FaIcon icon="map-pin" size="36rpx" color="var(--text-tertiary)" />
          <text>点击选择校园内的面交地点</text>
        </view>
      </view>
    </view>

    <view class="step-footer safe-bottom">
      <AppButton v-if="currentStep > 0" variant="ghost" @click="currentStep--">上一步</AppButton>
      <AppButton v-if="currentStep < 2" variant="primary" @click="currentStep++">下一步</AppButton>
      <AppButton v-if="currentStep === 2" variant="warm" :loading="submitting" @click="submit">
        <FaIcon icon="paper-plane" size="26rpx" color="#fff" /> 发布宝贝
      </AppButton>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useProductStore } from '@/stores/product'
import { useLocation } from '@/composables/useLocation'
import { PRODUCT_CATEGORIES, PRODUCT_CONDITIONS, IMAGE_LIMITS } from '@/utils/constants'
import type { ProductCategory, ProductCondition, ProductFormData } from '@/types'

const productStore = useProductStore()
const { chooseLocation } = useLocation()

const steps = ['上传图片', '填写信息', '选择地点']
const currentStep = ref(0)
const images = ref<string[]>([])
const priceStr = ref('')
const originalPriceStr = ref('')
const submitting = ref(false)

const form = reactive<ProductFormData>({
  title: '', description: '', price: 0, category: 'book', condition: 'good', images: [], meetupLocation: undefined
})

if (productStore.draft) {
  Object.assign(form, productStore.draft)
  if (productStore.draft.images) images.value = productStore.draft.images
}

function chooseImages() {
  uni.chooseImage({
    count: IMAGE_LIMITS.maxCount - images.value.length,
    sizeType: ['compressed'], sourceType: ['album', 'camera'],
    success: res => { images.value.push(...res.tempFilePaths); form.images = images.value; saveDraft() }
  })
}

function removeImage(index: number) { images.value.splice(index, 1); form.images = images.value; saveDraft() }

async function pickLocation() {
  try { const loc = await chooseLocation(); form.meetupLocation = loc; saveDraft() }
  catch { /* cancelled */ }
}

function saveDraft() {
  const price = parseFloat(priceStr.value)
  productStore.saveDraft({ ...form, images: images.value, price: isNaN(price) ? 0 : price })
}

async function submit() {
  const price = parseFloat(priceStr.value)
  if (isNaN(price) || price <= 0) { uni.showToast({ title: '请输入有效价格', icon: 'none' }); return }
  if (!form.title.trim()) { uni.showToast({ title: '请输入商品标题', icon: 'none' }); return }
  if (images.value.length === 0) { uni.showToast({ title: '请至少上传一张图片', icon: 'none' }); return }
  submitting.value = true
  try {
    await productStore.publish({ ...form, price, originalPrice: originalPriceStr.value ? parseFloat(originalPriceStr.value) : undefined, images: images.value })
    uni.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => uni.switchTab({ url: '/pages/product/list' }), 1000)
  } catch { uni.showToast({ title: '发布失败，请重试', icon: 'none' }) }
  finally { submitting.value = false }
}
</script>

<style lang="scss" scoped>
.publish-page { background: var(--bg-primary); min-height: 100vh; padding-bottom: 160rpx; }
.steps { display: flex; justify-content: center; gap: var(--space-2xl); padding: var(--space-lg); border-bottom: 1rpx solid var(--border-color); }
.step { display: flex; flex-direction: column; align-items: center; gap: var(--space-xs); }
.step__dot { width: 48rpx; height: 48rpx; border-radius: 50%; background: var(--bg-secondary); color: var(--text-tertiary); font-size: var(--font-size-sm); display: flex; align-items: center; justify-content: center; }
.step--active .step__dot { background: var(--accent); color: #fff; }
.step--done .step__dot { background: var(--accent-dim); color: #fff; }
.step__label { font-size: var(--font-size-xs); color: var(--text-tertiary); }
.step--active .step__label { color: var(--accent); }
.step-content { padding: var(--space-xl) var(--space-lg); }
.step-title { font-size: var(--font-size-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-xl); display: flex; align-items: center; gap: var(--space-sm); }
.image-grid { display: flex; flex-wrap: wrap; gap: var(--space-md); }
.image-item { width: 210rpx; height: 210rpx; border-radius: var(--radius-md); overflow: hidden; position: relative; }
.image-item__img { width: 100%; height: 100%; }
.image-item__remove { position: absolute; top: -4rpx; right: -4rpx; width: 40rpx; height: 40rpx; background: var(--danger); border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.image-add { width: 210rpx; height: 210rpx; border: 2rpx dashed var(--border-color); border-radius: var(--radius-md); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-sm); }
.image-add__text { font-size: var(--font-size-xs); color: var(--text-tertiary); }
.form-group { margin-bottom: var(--space-lg); }
.form-label { font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--space-sm); display: block; }
.form-input { width: 100%; height: 80rpx; padding: 0 var(--space-md); background: var(--bg-secondary); border-radius: var(--radius-md); font-size: var(--font-size-md); }
.price-input-wrap { display: flex; align-items: center; background: var(--bg-secondary); border-radius: var(--radius-md); padding: 0 var(--space-md); }
.price-symbol { font-family: var(--font-mono); font-size: var(--font-size-xl); color: var(--accent-warm); font-weight: 600; margin-right: var(--space-sm); }
.price-input { background: transparent; font-family: var(--font-mono); font-size: var(--font-size-xl); font-weight: 600; }
.form-textarea { width: 100%; min-height: 200rpx; padding: var(--space-md); background: var(--bg-secondary); border-radius: var(--radius-md); font-size: var(--font-size-md); }
.chip-grid { display: flex; flex-wrap: wrap; gap: var(--space-sm); }
.chip { display: flex; align-items: center; gap: var(--space-xs); padding: var(--space-sm) var(--space-lg); background: var(--bg-secondary); border: 1rpx solid var(--border-color); border-radius: var(--radius-full); font-size: var(--font-size-sm); color: var(--text-secondary); }
.chip--active { border-color: var(--accent); color: var(--accent); background: var(--accent-glow); }
.location-card { padding: var(--space-xl); background: var(--bg-secondary); border: 2rpx dashed var(--border-color); border-radius: var(--radius-md); text-align: center; }
.location-selected { font-size: var(--font-size-md); color: var(--text-primary); }
.location-address { font-size: var(--font-size-sm); color: var(--text-tertiary); display: block; margin-top: var(--space-sm); }
.location-placeholder { font-size: var(--font-size-md); color: var(--text-tertiary); display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); }
.step-footer { position: fixed; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-between; gap: var(--space-md); padding: var(--space-md) var(--space-lg); background: var(--bg-card); border-top: 1rpx solid var(--border-color); z-index: 50; }
</style>
