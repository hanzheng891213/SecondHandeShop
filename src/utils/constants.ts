/** 商品分类 - icon 字段使用 Font Awesome 图标名 */
export const PRODUCT_CATEGORIES = [
  { key: 'book', label: '教材书籍', icon: 'book' },
  { key: 'electronics', label: '电子数码', icon: 'laptop' },
  { key: 'clothing', label: '服饰鞋包', icon: 'shirt' },
  { key: 'sports', label: '运动户外', icon: 'futbol' },
  { key: 'furniture', label: '生活家具', icon: 'couch' },
  { key: 'beauty', label: '美妆个护', icon: 'heart' },
  { key: 'stationery', label: '文具用品', icon: 'pencil' },
  { key: 'other', label: '其他宝贝', icon: 'gift' }
] as const

/** 商品成色 */
export const PRODUCT_CONDITIONS = [
  { key: 'brand_new', label: '全新未拆', color: '#16a34a' },
  { key: 'like_new', label: '几乎全新', color: '#0d9488' },
  { key: 'good', label: '成色良好', color: '#f59e0b' },
  { key: 'fair', label: '正常使用', color: '#f97316' },
  { key: 'old', label: '老旧磨损', color: '#e05a4a' }
] as const

export const PRODUCT_STATUS_MAP: Record<string, string> = {
  published: '在售', reserved: '已预定', sold: '已售出', deleted: '已删除'
}

export const RATING_TAGS = ['态度好', '发货快', '商品如实', '值得信赖', '包装用心', '沟通顺畅', '性价比高', '回复慢']

export const CREDIT_RULES = { tradeComplete: 5, goodRating: 2, badRating: -10, reportValid: 5, reportInvalid: -5 }

export const MESSAGE_PAGE_SIZE = 20
export const PRODUCT_PAGE_SIZE = 12
export const IMAGE_LIMITS = { maxCount: 9, maxSize: 5 * 1024 * 1024, compressQuality: 80 }
