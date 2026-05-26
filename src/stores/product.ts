import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import { productApi } from '@/api/product'
import { getStorage, setStorage, removeStorage } from '@/utils/storage'
import type { Product, ProductFormData, ProductFilters } from '@/types'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const hotProducts = ref<Product[]>([])
  const currentProduct = ref<Product | null>(null)
  const myProducts = ref<Product[]>([])
  const loading = ref(false)
  const hasMore = ref(true)
  const page = ref(1)
  const filters = reactive<ProductFilters>({ sortBy: 'createdAt', sortOrder: 'desc' })
  const draft = ref<Partial<ProductFormData> | null>(
    getStorage('product_draft', null)
  )

  async function fetchProducts(reset = false) {
    if (loading.value) return
    loading.value = true
    if (reset) page.value = 1

    try {
      const res = await productApi.getList({
        ...filters,
        page: page.value,
        pageSize: 12
      })
      if (res.code === 0 && res.data) {
        if (reset) {
          products.value = res.data.list
        } else {
          products.value.push(...res.data.list)
        }
        hasMore.value = res.data.hasMore
        page.value++
      }
    } catch (err) {
      console.error('获取商品列表失败:', err)
    } finally {
      loading.value = false
    }
  }

  async function fetchHotProducts() {
    const res = await productApi.getHotList()
    if (res.code === 0 && res.data) {
      hotProducts.value = res.data
    }
  }

  async function fetchDetail(id: string) {
    const res = await productApi.getDetail(id)
    if (res.code === 0 && res.data) {
      currentProduct.value = res.data
    }
  }

  async function publish(data: ProductFormData) {
    const res = await productApi.publish(data)
    if (res.code === 0) {
      clearDraft()
      return res.data
    }
    throw new Error(res.message)
  }

  async function fetchMyProducts() {
    const res = await productApi.getMyProducts()
    if (res.code === 0 && res.data) {
      myProducts.value = res.data
    }
  }

  function saveDraft(data: Partial<ProductFormData>) {
    draft.value = data
    setStorage('product_draft', data)
  }

  function clearDraft() {
    draft.value = null
    removeStorage('product_draft')
  }

  function setFilters(newFilters: Partial<ProductFilters>) {
    Object.assign(filters, newFilters)
  }

  return {
    products, hotProducts, currentProduct, myProducts,
    loading, hasMore, page, filters, draft,
    fetchProducts, fetchHotProducts, fetchDetail,
    publish, fetchMyProducts,
    saveDraft, clearDraft, setFilters
  }
})
