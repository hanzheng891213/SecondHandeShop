/** 商品信息 */
export interface Product {
  _id: string
  sellerId: string
  sellerName: string
  sellerAvatar: string
  title: string
  description: string
  price: number
  originalPrice?: number
  category: ProductCategory
  condition: ProductCondition
  images: string[]
  meetupLocation?: MeetupLocation
  status: ProductStatus
  viewCount: number
  likeCount: number
  createdAt: number
  updatedAt: number
}

/** 商品分类 */
export type ProductCategory =
  | 'book'
  | 'electronics'
  | 'clothing'
  | 'sports'
  | 'furniture'
  | 'beauty'
  | 'stationery'
  | 'other'

/** 商品成色 */
export type ProductCondition = 'brand_new' | 'like_new' | 'good' | 'fair' | 'old'

/** 商品状态 */
export type ProductStatus = 'published' | 'reserved' | 'sold' | 'deleted'

/** 面交地点 */
export interface MeetupLocation {
  name: string
  address: string
  latitude: number
  longitude: number
}

/** 商品筛选条件 */
export interface ProductFilters {
  keyword?: string
  category?: ProductCategory
  condition?: ProductCondition
  minPrice?: number
  maxPrice?: number
  sortBy?: 'createdAt' | 'price' | 'viewCount' | 'distance'
  sortOrder?: 'asc' | 'desc'
}

/** 商品发布/编辑表单数据 */
export interface ProductFormData {
  title: string
  description: string
  price: number
  originalPrice?: number
  category: ProductCategory
  condition: ProductCondition
  images: string[]
  meetupLocation?: MeetupLocation
}
