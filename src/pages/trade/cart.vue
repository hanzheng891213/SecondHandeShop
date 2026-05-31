<template>
  <view class="cart-page">
    <AppNavbar title="购物车" show-back>
      <template #right>
        <text class="edit-btn" @click="editMode = !editMode">
          {{ editMode ? '完成' : '编辑' }}
        </text>
      </template>
    </AppNavbar>

    <!-- 商品列表 -->
    <scroll-view
      v-if="cartStore.items.length > 0"
      class="cart-scroll"
      scroll-y
      :style="{ height: listHeight + 'px' }"
    >
      <view
        v-for="item in cartStore.items"
        :key="item.product._id"
        class="cart-item"
      >
        <!-- 选择框 -->
        <view class="cart-item__check" @click="cartStore.toggleSelect(item.product._id)">
          <FaIcon
            :icon="item.selected ? 'circle-check' : 'circle'"
            :solid="item.selected"
            size="40rpx"
            :color="item.selected ? 'var(--accent)' : 'var(--text-tertiary)'"
          />
        </view>

        <!-- 商品图片 -->
        <image
          :src="item.product.images[0] || ''"
          mode="aspectFill"
          class="cart-item__image"
          @click="goToDetail(item.product._id)"
        />

        <!-- 商品信息 -->
        <view class="cart-item__body" @click="goToDetail(item.product._id)">
          <text class="cart-item__title text-clamp-2">{{ item.product.title }}</text>
          <view class="cart-item__tags">
            <AppTag
              v-if="conditionLabel(item.product)"
              :label="conditionLabel(item.product)!"
              :color="conditionColor(item.product)!"
              size="sm"
            />
          </view>
          <view class="cart-item__price-row">
            <text class="cart-item__price">{{ formatPrice(item.product.price) }}</text>
            <text v-if="item.product.originalPrice" class="cart-item__original">
              {{ formatPrice(item.product.originalPrice) }}
            </text>
          </view>
        </view>

        <!-- 数量调节 -->
        <view class="cart-item__quantity" v-if="!editMode">
          <view class="qty-btn" @click="cartStore.updateQuantity(item.product._id, -1)">
            <FaIcon icon="minus" size="24rpx" color="var(--text-primary)" />
          </view>
          <text class="qty-value">{{ item.quantity }}</text>
          <view class="qty-btn" @click="cartStore.updateQuantity(item.product._id, 1)">
            <FaIcon icon="plus" size="24rpx" color="var(--text-primary)" />
          </view>
        </view>

        <!-- 编辑模式：删除按钮 -->
        <view v-else class="cart-item__delete" @click="cartStore.removeItem(item.product._id)">
          <FaIcon icon="trash" size="36rpx" color="var(--danger)" />
        </view>
      </view>

      <view class="cart-safe-bottom" />
    </scroll-view>

    <!-- 空状态 -->
    <AppEmpty
      v-else
      icon="cart-shopping"
      title="购物车还是空的"
      description="快去淘好物逛逛吧"
      action-text="去逛逛"
      @action="goToList"
    />

    <!-- 底部结算栏 -->
    <view v-if="cartStore.items.length > 0" class="cart-footer safe-bottom">
      <view class="cart-footer__left">
        <view class="cart-footer__check" @click="cartStore.toggleSelectAll()">
          <FaIcon
            :icon="cartStore.isAllSelected ? 'circle-check' : 'circle'"
            :solid="cartStore.isAllSelected"
            size="40rpx"
            :color="cartStore.isAllSelected ? 'var(--accent)' : 'var(--text-tertiary)'"
          />
          <text class="cart-footer__check-label">全选</text>
        </view>
      </view>

      <view class="cart-footer__right">
        <view class="cart-footer__total" v-if="!editMode">
          <text class="total-label">合计:</text>
          <text class="total-price">{{ formatPrice(cartStore.totalPrice) }}</text>
        </view>
        <view class="checkout-btn" v-if="!editMode" @click="checkout">
          结算{{ cartStore.selectedItems.length > 0 ? '(' + cartStore.selectedItems.length + ')' : '' }}
        </view>
        <view class="delete-btn" v-else @click="deleteSelected">
          删除选中
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { PRODUCT_CONDITIONS } from '@/utils/constants'
import { formatPrice } from '@/utils/format'
import type { Product } from '@/types'

const cartStore = useCartStore()
const userStore = useUserStore()
const editMode = ref(false)
const listHeight = ref(500)

onMounted(() => {
  try { listHeight.value = uni.getWindowInfo().windowHeight! - 120 }
  catch { listHeight.value = uni.getSystemInfoSync().windowHeight! - 120 }
})

function conditionLabel(product: Product) {
  return PRODUCT_CONDITIONS.find(c => c.key === product.condition)?.label
}

function conditionColor(product: Product) {
  return PRODUCT_CONDITIONS.find(c => c.key === product.condition)?.color
}

function goToDetail(id: string) {
  uni.navigateTo({ url: `/pages/product/detail?id=${id}` })
}

function goToList() {
  uni.switchTab({ url: '/pages/product/list' })
}

function checkout() {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  if (cartStore.selectedItems.length === 0) {
    uni.showToast({ title: '请先选择商品', icon: 'none' })
    return
  }
  uni.showToast({ title: '结算功能开发中', icon: 'none' })
}

function deleteSelected() {
  if (cartStore.selectedItems.length === 0) {
    uni.showToast({ title: '请先选择商品', icon: 'none' })
    return
  }
  uni.showModal({
    title: '确认删除',
    content: `确定要删除选中的 ${cartStore.selectedItems.length} 件商品吗？`,
    success: (res) => {
      if (res.confirm) {
        cartStore.clearSelected()
        editMode.value = false
        uni.showToast({ title: '已删除', icon: 'success' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.cart-page {
  background: var(--bg-primary);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.edit-btn {
  font-size: var(--font-size-md);
  color: var(--accent);
  padding: var(--space-xs) var(--space-sm);
}

.cart-scroll {
  flex: 1;
  overflow: hidden;
}

// 商品项
.cart-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--bg-card);
  border-bottom: 1rpx solid var(--border-color);
  position: relative;

  &:active {
    background: var(--bg-secondary);
  }
}

.cart-item__check {
  flex-shrink: 0;
}

.cart-item__image {
  width: 160rpx;
  height: 160rpx;
  border-radius: var(--radius-md);
  flex-shrink: 0;
  background: var(--bg-secondary);
}

.cart-item__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.cart-item__title {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: 1.5;
}

.cart-item__tags {
  display: flex;
}

.cart-item__price-row {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
}

.cart-item__price {
  font-family: var(--font-mono);
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--accent-warm);
}

.cart-item__original {
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  text-decoration: line-through;
}

// 数量调节
.cart-item__quantity {
  display: flex;
  align-items: center;
  gap: 0;
  flex-shrink: 0;
  border: 1rpx solid var(--border-color);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.qty-btn {
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);

  &:active {
    background: var(--border-color);
  }
}

.qty-value {
  width: 56rpx;
  text-align: center;
  font-family: var(--font-mono);
  font-size: var(--font-size-md);
  color: var(--text-primary);
}

.cart-item__delete {
  flex-shrink: 0;
  padding: var(--space-sm);

  &:active {
    opacity: 0.6;
  }
}

.cart-safe-bottom {
  height: 160rpx;
}

// 底部结算栏
.cart-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  padding: var(--space-sm) var(--space-lg);
  background: var(--bg-card);
  border-top: 1rpx solid var(--border-color);
  box-shadow: var(--shadow-sm);
  z-index: 50;
}

.cart-footer__left {
  flex-shrink: 0;
}

.cart-footer__check {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.cart-footer__check-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.cart-footer__right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-md);
}

.cart-footer__total {
  display: flex;
  align-items: baseline;
  gap: var(--space-xs);
}

.total-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.total-price {
  font-family: var(--font-mono);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--accent-warm);
}

.checkout-btn {
  padding: var(--space-sm) var(--space-xl);
  background: linear-gradient(135deg, var(--accent-warm), #f97316);
  color: #fff;
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
  font-weight: 600;
  white-space: nowrap;

  &:active {
    opacity: 0.85;
  }
}

.delete-btn {
  padding: var(--space-sm) var(--space-xl);
  background: var(--danger);
  color: #fff;
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
  font-weight: 600;

  &:active {
    opacity: 0.85;
  }
}
</style>
