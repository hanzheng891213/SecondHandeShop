import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/zh-cn'

dayjs.extend(relativeTime)
dayjs.locale('zh-cn')

/** 价格格式化 ¥XX.XX */
export function formatPrice(price: number): string {
  return `¥${price.toFixed(price % 1 === 0 ? 0 : 2)}`
}

/** 相对时间：3分钟前、昨天、2024/01/01 */
export function formatRelativeTime(timestamp: number): string {
  const now = Date.now()
  const diff = now - timestamp
  if (diff < 60 * 1000) return '刚刚'
  if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)}分钟前`
  return dayjs(timestamp).fromNow()
}

/** 日期格式化：2024-01-15 */
export function formatDate(timestamp: number): string {
  return dayjs(timestamp).format('YYYY-MM-DD')
}

/** 日期时间格式化：2024-01-15 14:30 */
export function formatDateTime(timestamp: number): string {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm')
}

/** 聊天时间：今天14:30 / 昨天 14:30 / 01-15 */
export function formatChatTime(timestamp: number): string {
  const d = dayjs(timestamp)
  const today = dayjs().startOf('day')
  if (d.isAfter(today)) return d.format('HH:mm')
  if (d.isAfter(today.subtract(1, 'day'))) return '昨天 ' + d.format('HH:mm')
  return d.format('MM-DD')
}

/** 文件大小格式化 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + 'B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB'
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB'
}

/** 数字缩写: 1200 -> "1.2k" */
export function formatCount(n: number): string {
  if (n >= 10000) return (n / 10000).toFixed(1) + 'w'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
  return String(n)
}
