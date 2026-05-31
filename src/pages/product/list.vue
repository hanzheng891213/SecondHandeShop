<template>
  <view class="product-list-page">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input">
        <FaIcon icon="magnifying-glass" size="28rpx" color="var(--text-tertiary)" />
        <input
          v-model="keyword"
          class="search-input__field"
          placeholder="搜索你想要的宝贝..."
          placeholder-style="color: var(--text-tertiary)"
          confirm-type="search"
          @confirm="doSearch"
        />
        <FaIcon
          v-if="keyword"
          icon="circle-xmark"
          size="28rpx"
          color="var(--text-tertiary)"
          @click="clearSearch"
        />
      </view>
      <view class="search-cart" @click="goToCart">
        <FaIcon icon="cart-shopping" size="40rpx" color="var(--text-primary)" />
        <view v-if="cartStore.totalCount > 0" class="search-cart__badge">{{ cartStore.totalCount > 99 ? '99+' : cartStore.totalCount }}</view>
      </view>
    </view>

    <!-- 分类筛选 -->
    <scroll-view scroll-x enhanced show-scrollbar="false" class="category-bar">
      <view class="category-bar__inner">
        <view
          class="category-chip"
          :class="{ 'category-chip--active': activeCategory === '' }"
          @click="selectCategory('')"
        >
          <FaIcon icon="border-all" size="24rpx" />
          <text>全部</text>
        </view>
        <view
          v-for="cat in PRODUCT_CATEGORIES"
          :key="cat.key"
          class="category-chip"
          :class="{ 'category-chip--active': activeCategory === cat.key }"
          @click="selectCategory(cat.key)"
        >
          <FaIcon :icon="cat.icon" size="24rpx" />
          <text>{{ cat.label }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 排序 + 结果数 -->
    <view class="sort-bar">
      <text class="sort-bar__count">共 {{ productStore.products.length }} 件宝贝</text>
      <view class="sort-bar__options">
        <view
          class="sort-option"
          :class="{ 'sort-option--active': currentSort === 'createdAt' }"
          @click="setSort('createdAt')"
        >
          最新
        </view>
        <view
          class="sort-option"
          :class="{ 'sort-option--active': currentSort === 'price-asc' }"
          @click="setSort('price-asc')"
        >
          <text>价格</text>
          <FaIcon icon="arrow-up" size="16rpx" />
        </view>
        <view
          class="sort-option"
          :class="{ 'sort-option--active': currentSort === 'price-desc' }"
          @click="setSort('price-desc')"
        >
          <text>价格</text>
          <FaIcon icon="arrow-down" size="16rpx" />
        </view>
        <view
          class="sort-option"
          :class="{ 'sort-option--active': currentSort === 'viewCount' }"
          @click="setSort('viewCount')"
        >
          热度
        </view>
      </view>
    </view>

    <!-- 商品网格 -->
    <scroll-view
      class="product-scroll"
      scroll-y
      refresher-enabled
      :refresher-triggered="refreshing"
      @refresherrefresh="onRefresh"
      @scrolltolower="loadMore"
    >
      <view class="product-grid">
        <ProductCard
          v-for="product in productStore.products"
          :key="product._id"
          :product="product"
          @click="goToDetail(product._id)"
          @add-to-cart="addToCart(product)"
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

      <view class="scroll-bottom-safe" />
    </scroll-view>

    <!-- 发布按钮 -->
    <view class="publish-fab" @click="goToPublish">
      <FaIcon icon="plus" color="#fff" size="44rpx" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { PRODUCT_CATEGORIES } from '@/utils/constants'
import type { ProductCategory, Product } from '@/types'
import ProductCard from '@/components/business/ProductCard.vue'

const productStore = useProductStore()
const userStore = useUserStore()
const cartStore = useCartStore()

const keyword = ref('')
const activeCategory = ref<ProductCategory | ''>('')
const currentSort = ref('createdAt')
const refreshing = ref(false)

onMounted(() => {
  productStore.setFilters({ category: undefined, sortBy: 'createdAt', sortOrder: 'desc' })
  productStore.fetchProducts(true)
})

function doSearch() {
  productStore.setFilters({ keyword: keyword.value || undefined, category: activeCategory.value || undefined })
  productStore.fetchProducts(true)
}

function clearSearch() {
  keyword.value = ''
  productStore.setFilters({ keyword: undefined, category: activeCategory.value || undefined })
  productStore.fetchProducts(true)
}

function selectCategory(cat: ProductCategory | '') {
  activeCategory.value = activeCategory.value === cat ? '' : cat
  productStore.setFilters({ category: activeCategory.value || undefined })
  productStore.fetchProducts(true)
}

function setSort(sort: string) {
  currentSort.value = sort
  if (sort === 'price-asc') {
    productStore.setFilters({ sortBy: 'price', sortOrder: 'asc' })
  } else if (sort === 'price-desc') {
    productStore.setFilters({ sortBy: 'price', sortOrder: 'desc' })
  } else if (sort === 'viewCount') {
    productStore.setFilters({ sortBy: 'viewCount', sortOrder: 'desc' })
  } else {
    productStore.setFilters({ sortBy: 'createdAt', sortOrder: 'desc' })
  }
  productStore.fetchProducts(true)
}

async function onRefresh() {
  refreshing.value = true
  await productStore.fetchProducts(true)
  refreshing.value = false
}

function loadMore() {
  productStore.fetchProducts()
}

function addToCart(product: Product) {
  cartStore.addItem(product)
  uni.showToast({ title: '已加入购物车', icon: 'success' })
}

function goToCart() {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  uni.navigateTo({ url: '/pages/trade/cart' })
}

function goToDetail(id: string) {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  uni.navigateTo({ url: `/pages/product/detail?id=${id}` })
}

function goToPublish() {
  if (!userStore.isLoggedIn) {
    uni.navigateTo({ url: '/pages/user/auth' })
    return
  }
  uni.navigateTo({ url: '/pages/product/publish' })
}
</script>

<style lang="scss" scoped>
.product-list-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-primary);
}

// 搜索栏
.search-bar {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--bg-card);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 12rpx var(--space-lg);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
}

.search-input__field {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--text-primary);
}

.search-cart {
  position: relative;
  padding: var(--space-xs);
}

.search-cart__badge {
  position: absolute;
  top: -4rpx;
  right: -4rpx;
  min-width: 32rpx;
  height: 32rpx;
  line-height: 32rpx;
  text-align: center;
  font-size: 18rpx;
  color: #fff;
  background: var(--accent-warm);
  border-radius: var(--radius-full);
  padding: 0 6rpx;
}

// 分类栏
.category-bar {
  background: var(--bg-card);
  padding-bottom: var(--space-sm);
  flex-shrink: 0;
}

.category-bar__inner {
  display: flex;
  padding: 0 var(--space-lg);
  gap: var(--space-sm);
}

.category-chip {
  display: inline-flex;
  align-items: center;
  gap: 4rpx;
  padding: 10rpx var(--space-lg);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  white-space: nowrap;
  flex-shrink: 0;

  &--active {
    background: var(--accent);
    color: #fff;
  }
}

// 排序栏
.sort-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-lg);
  background: var(--bg-card);
  border-bottom: 1rpx solid var(--border-color);
  flex-shrink: 0;
}

.sort-bar__count {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}

.sort-bar__options {
  display: flex;
  gap: var(--space-lg);
}

.sort-option {
  display: flex;
  align-items: center;
  gap: 2rpx;
  font-size: var(--font-size-xs);
  color: var(--text-secondary);

  &--active {
    color: var(--accent-warm);
    font-weight: 600;
  }
}

// 商品列表
.product-scroll {
  flex: 1;
  overflow: hidden;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-md);
  padding: var(--space-md);

  // 平板: 3 列
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-lg);
    padding: var(--space-lg);
  }

  // 桌面: 4 列
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-lg);
    padding: var(--space-lg);
  }

  // 大屏: 5 列
  @media (min-width: 1400px) {
    grid-template-columns: repeat(5, 1fr);
  }
}

.list-end {
  text-align: center;
  padding: var(--space-xl);
}

.list-end__text {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

.scroll-bottom-safe {
  height: 160rpx;
}

// 发布按钮
.publish-fab {
  position: fixed;
  bottom: 180rpx;
  right: var(--space-xl);
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-warm), #f97316);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;

  &:active {
    opacity: 0.85;
  }
}
</style>
