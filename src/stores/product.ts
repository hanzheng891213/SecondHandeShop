import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import { productApi } from '@/api/product'
import { getStorage, setStorage, removeStorage } from '@/utils/storage'
import type { Product, ProductFormData, ProductFilters } from '@/types'

/** 内置兜底模拟数据 — 确保云开发未配置时也能看到效果 */
const FALLBACK_PRODUCTS: Product[] = [
  {
    _id: 'fb_prod_1', sellerId: 'fb_user_1', sellerName: '校园小助手',
    sellerAvatar: 'https://picsum.photos/seed/avatar/200/200',
    title: '高等数学（第七版）上下册 9成新',
    description: '只用了一学期，基本没有划痕，附赠笔记',
    price: 25, originalPrice: 58, category: 'book', condition: 'like_new',
    images: ['https://picsum.photos/seed/math1/400/400', 'https://picsum.photos/seed/math2/400/400'],
    meetupLocation: { name: '图书馆门口', address: '主校区图书馆', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 328, likeCount: 45, createdAt: Date.now() - 3 * 86400000, updatedAt: Date.now() - 3 * 86400000
  },
  {
    _id: 'fb_prod_2', sellerId: 'fb_user_2', sellerName: '数码控',
    sellerAvatar: 'https://picsum.photos/seed/av2/200/200',
    title: 'iPad Pro 2022 11寸 128G WiFi版',
    description: '考研结束出，一直戴壳贴膜使用，无划痕无维修，箱说全',
    price: 4200, originalPrice: 6799, category: 'electronics', condition: 'good',
    images: ['https://picsum.photos/seed/ipad1/400/400', 'https://picsum.photos/seed/ipad2/400/400'],
    meetupLocation: { name: '二食堂', address: '学生二食堂一楼', latitude: 39.99, longitude: 116.32 },
    status: 'published', viewCount: 891, likeCount: 126, createdAt: Date.now() - 86400000, updatedAt: Date.now() - 86400000
  },
  {
    _id: 'fb_prod_3', sellerId: 'fb_user_3', sellerName: '运动达人',
    sellerAvatar: 'https://picsum.photos/seed/av3/200/200',
    title: '九成新尤尼克斯羽毛球拍 纳米系列',
    description: '只用过几次，手感很好，送一个羽毛球包',
    price: 280, originalPrice: 520, category: 'sports', condition: 'like_new',
    images: ['https://picsum.photos/seed/badminton1/400/400', 'https://picsum.photos/seed/badminton2/400/400'],
    meetupLocation: { name: '体育馆', address: '综合体育馆北门', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 156, likeCount: 32, createdAt: Date.now() - 5 * 86400000, updatedAt: Date.now() - 5 * 86400000
  },
  {
    _id: 'fb_prod_4', sellerId: 'fb_user_4', sellerName: '文艺青年',
    sellerAvatar: 'https://picsum.photos/seed/av4/200/200',
    title: '全新未拆封 村上春树《挪威的森林》精装版',
    description: '朋友送的，已经有了一本所以出掉',
    price: 18, originalPrice: 36, category: 'book', condition: 'brand_new',
    images: ['https://picsum.photos/seed/book1/400/400', 'https://picsum.photos/seed/book2/400/400'],
    status: 'published', viewCount: 89, likeCount: 15, createdAt: Date.now() - 2 * 86400000, updatedAt: Date.now() - 2 * 86400000
  },
  {
    _id: 'fb_prod_5', sellerId: 'fb_user_5', sellerName: '爱美女孩',
    sellerAvatar: 'https://picsum.photos/seed/av5/200/200',
    title: 'SK-II 神仙水 230ml 全新未拆',
    description: '免税店多买了一瓶，日期新鲜到2027年',
    price: 680, originalPrice: 990, category: 'beauty', condition: 'brand_new',
    images: ['https://picsum.photos/seed/sk2-1/400/400', 'https://picsum.photos/seed/sk2-2/400/400'],
    meetupLocation: { name: '南门快递站', address: '南门菜鸟驿站旁', latitude: 39.98, longitude: 116.33 },
    status: 'published', viewCount: 567, likeCount: 89, createdAt: Date.now() - 86400000, updatedAt: Date.now() - 86400000
  },
  {
    _id: 'fb_prod_6', sellerId: 'fb_user_6', sellerName: '极客宅',
    sellerAvatar: 'https://picsum.photos/seed/av6/200/200',
    title: '机械键盘 IKBC C87 樱桃青轴',
    description: '换了无线键盘故出，轴体完好无连击，键帽轻微打油',
    price: 120, originalPrice: 349, category: 'electronics', condition: 'fair',
    images: ['https://picsum.photos/seed/kb1/400/400', 'https://picsum.photos/seed/kb2/400/400'],
    meetupLocation: { name: '致远楼', address: '致远楼一楼大厅', latitude: 39.99, longitude: 116.32 },
    status: 'published', viewCount: 210, likeCount: 28, createdAt: Date.now() - 7 * 86400000, updatedAt: Date.now() - 7 * 86400000
  },
  {
    _id: 'fb_prod_7', sellerId: 'fb_user_7', sellerName: '时尚达人',
    sellerAvatar: 'https://picsum.photos/seed/av7/200/200',
    title: 'HM 羽绒服 男款 L码 黑色 仅穿一季',
    description: '去年买的，今年瘦了穿不了，洗干净了',
    price: 150, originalPrice: 499, category: 'clothing', condition: 'good',
    images: ['https://picsum.photos/seed/coat1/400/400', 'https://picsum.photos/seed/coat2/400/400'],
    meetupLocation: { name: '一食堂', address: '学生一食堂门口', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 178, likeCount: 22, createdAt: Date.now() - 10 * 86400000, updatedAt: Date.now() - 10 * 86400000
  },
  {
    _id: 'fb_prod_8', sellerId: 'fb_user_8', sellerName: '寝室好物',
    sellerAvatar: 'https://picsum.photos/seed/av8/200/200',
    title: '折叠桌 床上书桌 带散热风扇',
    description: '毕业清仓，桌面有点划痕但不影响使用',
    price: 35, originalPrice: 89, category: 'furniture', condition: 'fair',
    images: ['https://picsum.photos/seed/desk1/400/400', 'https://picsum.photos/seed/desk2/400/400'],
    meetupLocation: { name: '北门', address: '北门保安亭旁', latitude: 40.00, longitude: 116.33 },
    status: 'published', viewCount: 445, likeCount: 67, createdAt: Date.now() - 4 * 86400000, updatedAt: Date.now() - 4 * 86400000
  },
  {
    _id: 'fb_prod_9', sellerId: 'fb_user_1', sellerName: '校园小助手',
    sellerAvatar: 'https://picsum.photos/seed/avatar/200/200',
    title: '四六级真题集 2024版 含听力光盘',
    description: '已过六级，真题册几乎全新无笔迹',
    price: 15, originalPrice: 45, category: 'book', condition: 'like_new',
    images: ['https://picsum.photos/seed/cet1/400/400', 'https://picsum.photos/seed/cet2/400/400'],
    meetupLocation: { name: '教学楼A', address: 'A座一楼自习区', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 512, likeCount: 78, createdAt: Date.now() - 2 * 86400000, updatedAt: Date.now() - 2 * 86400000
  },
  {
    _id: 'fb_prod_10', sellerId: 'fb_user_3', sellerName: '运动达人',
    sellerAvatar: 'https://picsum.photos/seed/av3/200/200',
    title: '健身哑铃一对 可调节 5-15kg',
    description: '毕业出，成色一般但功能完好',
    price: 80, originalPrice: 260, category: 'sports', condition: 'fair',
    images: ['https://picsum.photos/seed/dumbbell1/400/400', 'https://picsum.photos/seed/dumbbell2/400/400'],
    meetupLocation: { name: '体育馆', address: '综合体育馆器材室', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 234, likeCount: 41, createdAt: Date.now() - 6 * 86400000, updatedAt: Date.now() - 6 * 86400000
  },
  {
    _id: 'fb_prod_11', sellerId: 'fb_user_9', sellerName: '文具控',
    sellerAvatar: 'https://picsum.photos/seed/av9/200/200',
    title: '国誉活页本 B5 5本装 全新',
    description: '买多了用不完，全新未使用',
    price: 25, originalPrice: 45, category: 'stationery', condition: 'brand_new',
    images: ['https://picsum.photos/seed/notebook1/400/400', 'https://picsum.photos/seed/notebook2/400/400'],
    status: 'published', viewCount: 67, likeCount: 12, createdAt: Date.now() - 86400000, updatedAt: Date.now() - 86400000
  },
  {
    _id: 'fb_prod_12', sellerId: 'fb_user_10', sellerName: '音乐人',
    sellerAvatar: 'https://picsum.photos/seed/av10/200/200',
    title: '卡西欧计算器 fx-991CN X 中文版',
    description: '考完试出，功能正常，送电池',
    price: 60, originalPrice: 148, category: 'other', condition: 'good',
    images: ['https://picsum.photos/seed/calc1/400/400', 'https://picsum.photos/seed/calc2/400/400'],
    meetupLocation: { name: '图书馆', address: '图书馆二楼入口', latitude: 39.99, longitude: 116.33 },
    status: 'published', viewCount: 98, likeCount: 18, createdAt: Date.now() - 3 * 86400000, updatedAt: Date.now() - 3 * 86400000
  }
]

function paginate<T>(list: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
    hasMore: start + pageSize < list.length
  }
}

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

  function useFallbackIfEmpty() {
    if (products.value.length === 0) {
      products.value = FALLBACK_PRODUCTS
      hasMore.value = false
    }
    if (hotProducts.value.length === 0) {
      hotProducts.value = [...FALLBACK_PRODUCTS].sort((a, b) => b.viewCount - a.viewCount).slice(0, 8)
    }
  }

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
      useFallbackIfEmpty()
    }
  }

  async function fetchHotProducts() {
    try {
      const res = await productApi.getHotList()
      if (res.code === 0 && res.data) {
        hotProducts.value = res.data
      }
    } catch (err) {
      console.error('获取热门商品失败:', err)
    } finally {
      if (hotProducts.value.length === 0) {
        hotProducts.value = [...FALLBACK_PRODUCTS].sort((a, b) => b.viewCount - a.viewCount).slice(0, 8)
      }
    }
  }

  async function fetchDetail(id: string) {
    try {
      const res = await productApi.getDetail(id)
      if (res.code === 0 && res.data) {
        currentProduct.value = res.data
      }
    } catch (err) {
      console.error('获取商品详情失败:', err)
    }
    if (!currentProduct.value) {
      currentProduct.value = FALLBACK_PRODUCTS.find(p => p._id === id) || FALLBACK_PRODUCTS[0]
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
    try {
      const res = await productApi.getMyProducts()
      if (res.code === 0 && res.data) {
        myProducts.value = res.data
      }
    } catch (err) {
      console.error('获取我的商品失败:', err)
    }
    if (myProducts.value.length === 0) {
      myProducts.value = FALLBACK_PRODUCTS.filter(p => p.sellerId === 'fb_user_1')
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
