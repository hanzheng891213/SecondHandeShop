/** 手机号校验 */
export function isValidPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

/** 学号校验 (常见格式: 纯数字 6-12位) */
export function isValidStudentId(id: string): boolean {
  return /^\d{6,12}$/.test(id)
}

/** 价格校验 */
export function isValidPrice(price: number): boolean {
  return price >= 0 && price <= 9999999 && (price * 100) % 1 === 0
}

/** 非空校验 */
export function isNotEmpty(value: string): boolean {
  return value.trim().length > 0
}
