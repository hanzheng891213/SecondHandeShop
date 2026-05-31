import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getStorage, setStorage } from '@/utils/storage'
import type { Product } from '@/types'

export interface CartItem {
  product: Product
  quantity: number
  selected: boolean
  addedAt: number
}

const STORAGE_KEY = 'cart_items'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(getStorage<CartItem[]>(STORAGE_KEY, []))

  const selectedItems = computed(() => items.value.filter(i => i.selected))
  const totalCount = computed(() => items.value.reduce((s, i) => s + i.quantity, 0))
  const totalPrice = computed(() =>
    selectedItems.value.reduce((s, i) => s + i.product.price * i.quantity, 0)
  )
  const isAllSelected = computed(() =>
    items.value.length > 0 && items.value.every(i => i.selected)
  )

  function _save() {
    setStorage(STORAGE_KEY, items.value)
  }

  function addItem(product: Product, quantity = 1) {
    const existing = items.value.find(i => i.product._id === product._id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ product, quantity, selected: true, addedAt: Date.now() })
    }
    _save()
  }

  function removeItem(productId: string) {
    items.value = items.value.filter(i => i.product._id !== productId)
    _save()
  }

  function updateQuantity(productId: string, delta: number) {
    const item = items.value.find(i => i.product._id === productId)
    if (!item) return
    item.quantity += delta
    if (item.quantity <= 0) {
      removeItem(productId)
      return
    }
    _save()
  }

  function toggleSelect(productId: string) {
    const item = items.value.find(i => i.product._id === productId)
    if (item) {
      item.selected = !item.selected
      _save()
    }
  }

  function toggleSelectAll() {
    const select = !isAllSelected.value
    items.value.forEach(i => { i.selected = select })
    _save()
  }

  function clearSelected() {
    items.value = items.value.filter(i => !i.selected)
    _save()
  }

  function clearAll() {
    items.value = []
    _save()
  }

  return {
    items, selectedItems, totalCount, totalPrice, isAllSelected,
    addItem, removeItem, updateQuantity,
    toggleSelect, toggleSelectAll, clearSelected, clearAll
  }
})
