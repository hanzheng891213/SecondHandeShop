import { callCloudFunction } from './cloud'
import type { Product, ProductFormData, ProductFilters, PaginatedResponse } from '@/types'

export const productApi = {
  /** 获取商品列表 */
  getList(params: ProductFilters & { page: number; pageSize: number }) {
    return callCloudFunction<PaginatedResponse<Product>>('product', {
      action: 'list',
      data: params
    })
  },

  /** 获取商品详情 */
  getDetail(id: string) {
    return callCloudFunction<Product>('product', { action: 'detail', id })
  },

  /** 发布商品 */
  publish(data: ProductFormData) {
    return callCloudFunction<Product>('product', { action: 'publish', data })
  },

  /** 编辑商品 */
  update(id: string, data: Partial<ProductFormData>) {
    return callCloudFunction<Product>('product', { action: 'update', id, data })
  },

  /** 删除/下架商品 */
  remove(id: string) {
    return callCloudFunction<void>('product', { action: 'remove', id })
  },

  /** 获取热门推荐 */
  getHotList(limit = 8) {
    return callCloudFunction<Product[]>('product', { action: 'hotList', limit })
  },

  /** 获取我发布的商品 */
  getMyProducts() {
    return callCloudFunction<Product[]>('product', { action: 'myProducts' })
  },

  /** 搜索商品 */
  search(keyword: string, page = 1, pageSize = 12) {
    return callCloudFunction<PaginatedResponse<Product>>('product', {
      action: 'search',
      data: { keyword, page, pageSize }
    })
  }
}
