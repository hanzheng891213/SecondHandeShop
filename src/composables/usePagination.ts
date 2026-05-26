import { ref } from 'vue'

/** 通用分页列表 composable */
export function usePagination<T>(fetchFn: (page: number) => Promise<{ list: T[]; hasMore: boolean }>) {
  const list = ref<T[]>([]) as Ref<T[]>
  const loading = ref(false)
  const hasMore = ref(true)
  const page = ref(1)
  const error = ref<string | null>(null)

  async function loadMore() {
    if (loading.value || !hasMore.value) return
    loading.value = true
    error.value = null
    try {
      const res = await fetchFn(page.value)
      list.value.push(...res.list)
      hasMore.value = res.hasMore
      page.value++
    } catch (err) {
      error.value = '加载失败'
      console.error('[usePagination]', err)
    } finally {
      loading.value = false
    }
  }

  async function refresh() {
    page.value = 1
    list.value = []
    hasMore.value = true
    await loadMore()
  }

  return { list, loading, hasMore, error, loadMore, refresh }
}
