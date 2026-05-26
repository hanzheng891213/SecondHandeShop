import cloud from 'wx-server-sdk'

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

export async function main(event: { action: string; data?: Record<string, unknown>; id?: string; limit?: number }) {
  const wxCtx = cloud.getWXContext()
  const openid = wxCtx.OPENID
  const { action } = event

  switch (action) {
    case 'list': {
      const { data } = event
      const { page = 1, pageSize = 12, category, condition, minPrice, maxPrice, sortBy = 'createdAt', sortOrder = 'desc', keyword } = data || {}
      const where: Record<string, unknown> = { status: 'published' }
      if (category) where.category = category
      if (condition) where.condition = condition
      if (minPrice !== undefined && maxPrice !== undefined) {
        where.price = _.gte(minPrice).and(_.lte(maxPrice))
      }
      if (keyword) {
        where.title = db.RegExp({ regexp: keyword as string, options: 'i' })
      }
      const totalRes = await db.collection('products').where(where).count()
      const total = totalRes.total
      const list = await db.collection('products')
        .where(where)
        .orderBy(sortBy as string, sortOrder as 'asc' | 'desc')
        .skip((page as number - 1) * (pageSize as number))
        .limit(pageSize as number)
        .get()

      return {
        code: 0,
        data: { list: list.data, total, page, pageSize, hasMore: page * pageSize < total },
        message: 'ok'
      }
    }

    case 'detail': {
      const { id } = event
      const res = await db.collection('products').doc(id as string).get()
      return { code: 0, data: res.data, message: 'ok' }
    }

    case 'publish': {
      const { data } = event
      const product = {
        ...data as object,
        sellerId: openid,
        status: 'published',
        viewCount: 0,
        likeCount: 0,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      const res = await db.collection('products').add({ data: product })
      return { code: 0, data: { _id: res._id, ...product }, message: '发布成功' }
    }

    case 'update': {
      const { id, data } = event
      await db.collection('products').doc(id as string).update({ data: { ...data as object, updatedAt: Date.now() } })
      return { code: 0, data: null, message: '更新成功' }
    }

    case 'remove': {
      const { id } = event
      await db.collection('products').doc(id as string).update({ data: { status: 'deleted', updatedAt: Date.now() } })
      return { code: 0, data: null, message: '已下架' }
    }

    case 'hotList': {
      const { limit = 8 } = event
      const res = await db.collection('products')
        .where({ status: 'published' })
        .orderBy('viewCount', 'desc')
        .limit(limit as number)
        .get()
      return { code: 0, data: res.data, message: 'ok' }
    }

    case 'myProducts': {
      const res = await db.collection('products')
        .where({ sellerId: openid, status: _.neq('deleted') })
        .orderBy('createdAt', 'desc')
        .get()
      return { code: 0, data: res.data, message: 'ok' }
    }

    case 'search': {
      const { data } = event
      const { keyword, page = 1, pageSize = 12 } = data || {}
      const res = await db.collection('products')
        .where({
          status: 'published',
          title: db.RegExp({ regexp: keyword as string, options: 'i' })
        })
        .orderBy('createdAt', 'desc')
        .skip((page as number - 1) * (pageSize as number))
        .limit(pageSize as number)
        .get()
      return { code: 0, data: { list: res.data, total: 0, page, pageSize, hasMore: false }, message: 'ok' }
    }

    default:
      return { code: -1, data: null, message: '未知操作' }
  }
}
