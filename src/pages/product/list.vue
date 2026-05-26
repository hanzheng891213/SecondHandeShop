<template>
  <view class="product-list-page">
    <view class="search-bar">
      <FaIcon icon="magnifying-glass" size="32rpx" color="var(--text-tertiary)" />
      <input
        v-model="keyword"
        class="search-input"
        placeholder="搜索你想要的宝贝..."
        confirm-type="search"
        @confirm="doSearch"
      />
    </view>

    <scroll-view scroll-x class="filter-bar">
      <view
        v-for="cat in PRODUCT_CATEGORIES"
        :key="cat.key"
        class="filter-chip"
        :class="{ 'filter-chip--active': activeCategory === cat.key }"
        @click="selectCategory(cat.key)"
      >
        <FaIcon :icon="cat.icon" size="24rpx" />
        <text class="filter-chip__label">{{ cat.label }}</text>
      </view>
    </scroll-view>

    <scroll-view
      class="product-scroll"
      scroll-y
      @scrolltolower="loadMore"
      :style="{ height: scrollH + 'px' }"
    >
      <view class="product-grid">
        <ProductCard
          v-for="product in productStore.products"
          :key="product._id"
          :product="product"
          @click="goToDetail(product._id)"
        />
      </view>

      <AppLoading v-if="productStore.loading" variant="skeleton-card" :count="4" />

      <AppEmpty
        v-if="!productStore.loading && productStore.products.length === 0"
        icon="box-open"
        title="暂无商品"
        description="还没有人发布商品，快来发布第一个吧"
        action-text="发布商品"
        @action="goToPublish"
      />

      <view v-if="!productStore.hasMore && productStore.products.length > 0" class="list-end">
        <text class="list-end__text">— 已经到底了 —</text>
      </view>
    </scroll-view>

    <view class="publish-fab" @click="goToPublish">
      <FaIcon icon="plus" color="#fff" size="48rpx" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useUserStore } from '@/stores/user'
import { PRODUCT_CATEGORIES } from '@/utils/constants'
import type { ProductCategory } from '@/types'

const productStore = useProductStore()
const userStore = useUserStore()
const keyword = ref('')
const activeCategory = ref<ProductCategory | ''>('')
const scrollH = ref(500)

onMounted(() => {
  try { scrollH.value = uni.getWindowInfo().windowHeight! - 200 }
  catch { scrollH.value = uni.getSystemInfoSync().windowHeight! - 200 }
  productStore.setFilters({ category: undefined })
  productStore.fetchProducts(true)
})

function doSearch() {
  productStore.setFilters({ keyword: keyword.value || undefined, category: activeCategory.value || undefined })
  productStore.fetchProducts(true)
}

function selectCategory(cat: ProductCategory | '') {
  activeCategory.value = activeCategory.value === cat ? '' : cat
  productStore.setFilters({ category: activeCategory.value || undefined })
  productStore.fetchProducts(true)
}

function loadMore() { productStore.fetchProducts() }

function goToDetail(id: string) {
  if (!userStore.isLoggedIn) { uni.navigateTo({ url: '/pages/user/auth' }); return }
  uni.navigateTo({ url: `/pages/product/detail?id=${id}` })
}

function goToPublish() {
  if (!userStore.isLoggedIn) { uni.navigateTo({ url: '/pages/user/auth' }); return }
  uni.navigateTo({ url: '/pages/product/publish' })
}
</script>

<style lang="scss" scoped>
.product-list-page {
  background: var(--bg-primary);
  min-height: 100vh;
  padding-bottom: var(--space-xl);
}

.search-bar {
  display: flex;
  align-items: center;
  margin: var(--space-md) var(--space-lg);
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  gap: var(--space-sm);
}

.search-input {
  flex: 1;
  height: 64rpx;
  font-size: var(--font-size-md);
  background: transparent;
}

.filter-bar {
  white-space: nowrap;
  padding: 0 var(--space-lg);
  margin-bottom: var(--space-md);
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-sm) var(--space-lg);
  margin-right: var(--space-sm);
  background: var(--bg-card);
  border: 1rpx solid var(--border-color);
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  white-space: nowrap;

  &--active {
    background: var(--accent);
    color: var(--text-inverse);
    border-color: var(--accent);
  }
}

.product-scroll {
  padding: 0 var(--space-lg);
}

.product-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
}

.product-grid .product-card {
  width: calc(50% - var(--space-md) / 2);
}

.publish-fab {
  position: fixed;
  bottom: 160rpx;
  right: var(--space-xl);
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: var(--accent-warm);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.list-end {
  text-align: center;
  padding: var(--space-xl);
}

.list-end__text {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}
</style>
