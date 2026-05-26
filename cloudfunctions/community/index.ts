import cloud from 'wx-server-sdk'

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

export async function main(event: {
  action: string
  page?: number
  pageSize?: number
  postId?: string
  content?: string
  data?: Record<string, unknown>
  liked?: boolean
  bookmarked?: boolean
  replyTo?: string
}) {
  const wxCtx = cloud.getWXContext()
  const openid = wxCtx.OPENID
  const { action } = event

  switch (action) {
    case 'feed': {
      const { page = 1, pageSize = 10 } = event
      const res = await db.collection('posts')
        .orderBy('createdAt', 'desc')
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .get()
      return {
        code: 0,
        data: { list: res.data, hasMore: res.data.length === pageSize },
        message: 'ok'
      }
    }

    case 'postDetail': {
      const { postId } = event
      const post = await db.collection('posts').doc(postId as string).get()
      const comments = await db.collection('comments')
        .where({ postId })
        .orderBy('createdAt', 'asc')
        .get()
      return { code: 0, data: { post: post.data, comments: comments.data }, message: 'ok' }
    }

    case 'publishPost': {
      const { data } = event
      const post = {
        ...data as object,
        userId: openid,
        likeCount: 0,
        commentCount: 0,
        createdAt: Date.now()
      }
      const res = await db.collection('posts').add({ data: post })
      return { code: 0, data: { _id: res._id, ...post }, message: '发布成功' }
    }

    case 'toggleLike': {
      const { postId, liked } = event
      await db.collection('posts').doc(postId as string).update({
        data: { likeCount: liked ? _.inc(1) : _.inc(-1) }
      })
      return { code: 0, data: null, message: 'ok' }
    }

    case 'toggleBookmark': {
      return { code: 0, data: null, message: 'ok' }
    }

    case 'addComment': {
      const { postId, content, replyTo } = event
      const comment = {
        postId,
        userId: openid,
        content,
        replyTo: replyTo || null,
        createdAt: Date.now()
      }
      await db.collection('comments').add({ data: comment })
      await db.collection('posts').doc(postId as string).update({
        data: { commentCount: _.inc(1) }
      })
      return { code: 0, data: comment, message: 'ok' }
    }

    case 'submitRating': {
      const { data } = event
      const rating = { ...data as object, fromUserId: openid, createdAt: Date.now() }
      await db.collection('ratings').add({ data: rating })
      return { code: 0, data: rating, message: '评价成功' }
    }

    case 'report': {
      const { data } = event
      await db.collection('reports').add({
        data: {
          ...data as object,
          reporterId: openid,
          status: 'pending',
          createdAt: Date.now()
        }
      })
      return { code: 0, data: null, message: '举报已提交' }
    }

    default:
      return { code: -1, data: null, message: '未知操作' }
  }
}
