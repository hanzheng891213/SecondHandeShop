import { callCloudFunction, isCloudReady } from './cloud'
import { mockProducts, mockPaginated } from './mock'
import type { Product, ProductFormData, ProductFilters, PaginatedResponse } from '@/types'

export const productApi = {
  /** 获取商品列表 */
  getList(params: ProductFilters & { page: number; pageSize: number }) {
    if (!isCloudReady()) {
      let list = [...mockProducts]
      if (params.category) list = list.filter(p => p.category === params.category)
      if (params.keyword) {
        const kw = params.keyword.toLowerCase()
        list = list.filter(p => p.title.toLowerCase().includes(kw) || p.description.toLowerCase().includes(kw))
      }
      if (params.minPrice != null) list = list.filter(p => p.price >= params.minPrice!)
      if (params.maxPrice != null) list = list.filter(p => p.price <= params.maxPrice!)
      if (params.sortBy) {
        const key = params.sortBy
        const order = params.sortOrder === 'asc' ? 1 : -1
        list.sort((a, b) => (a[key] > b[key] ? order : -order))
      }
      return Promise.resolve({ code: 0, data: mockPaginated(list, params.page, params.pageSize), message: 'ok (mock)' })
    }
    return callCloudFunction<PaginatedResponse<Product>>('product', {
      action: 'list',
      data: params
    })
  },

  /** 获取商品详情 */
  getDetail(id: string) {
    if (!isCloudReady()) {
      const p = mockProducts.find(p => p._id === id) || null
      return Promise.resolve({ code: 0, data: p, message: p ? 'ok (mock)' : 'not found' })
    }
    return callCloudFunction<Product>('product', { action: 'detail', id })
  },

  /** 发布商品 */
  publish(data: ProductFormData) {
    if (!isCloudReady()) {
      const newProduct: Product = {
        _id: 'mock_prod_' + Date.now(),
        sellerId: 'dev_user_001',
        sellerName: '校园小助手',
        sellerAvatar: 'https://picsum.photos/seed/avatar/200/200',
        ...data,
        status: 'published',
        viewCount: 0,
        likeCount: 0,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      mockProducts.unshift(newProduct)
      return Promise.resolve({ code: 0, data: newProduct, message: 'ok (mock)' })
    }
    return callCloudFunction<Product>('product', { action: 'publish', data })
  },

  /** 编辑商品 */
  update(id: string, data: Partial<ProductFormData>) {
    if (!isCloudReady()) {
      const idx = mockProducts.findIndex(p => p._id === id)
      if (idx > -1) Object.assign(mockProducts[idx], data, { updatedAt: Date.now() })
      return Promise.resolve({ code: 0, data: idx > -1 ? mockProducts[idx] : null, message: 'ok (mock)' })
    }
    return callCloudFunction<Product>('product', { action: 'update', id, data })
  },

  /** 删除/下架商品 */
  remove(id: string) {
    if (!isCloudReady()) {
      const idx = mockProducts.findIndex(p => p._id === id)
      if (idx > -1) mockProducts[idx].status = 'deleted'
      return Promise.resolve({ code: 0, data: undefined, message: 'ok (mock)' })
    }
    return callCloudFunction<void>('product', { action: 'remove', id })
  },

  /** 获取热门推荐 */
  getHotList(limit = 8) {
    if (!isCloudReady()) {
      // 按浏览量排序取前N个
      const hot = [...mockProducts].sort((a, b) => b.viewCount - a.viewCount).slice(0, limit)
      return Promise.resolve({ code: 0, data: hot, message: 'ok (mock)' })
    }
    return callCloudFunction<Product[]>('product', { action: 'hotList', limit })
  },

  /** 获取我发布的商品 */
  getMyProducts() {
    if (!isCloudReady()) {
      const my = mockProducts.filter(p => p.sellerId === 'dev_user_001')
      return Promise.resolve({ code: 0, data: my, message: 'ok (mock)' })
    }
    return callCloudFunction<Product[]>('product', { action: 'myProducts' })
  },

  /** 搜索商品 */
  search(keyword: string, page = 1, pageSize = 12) {
    if (!isCloudReady()) {
      const kw = keyword.toLowerCase()
      const list = mockProducts.filter(p =>
        p.title.toLowerCase().includes(kw) || p.description.toLowerCase().includes(kw)
      )
      return Promise.resolve({ code: 0, data: mockPaginated(list, page, pageSize), message: 'ok (mock)' })
    }
    return callCloudFunction<PaginatedResponse<Product>>('product', {
      action: 'search',
      data: { keyword, page, pageSize }
    })
  }
}
