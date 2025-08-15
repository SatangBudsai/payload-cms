import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAdminOnly = (args: AccessArgs<User>) => boolean

export const adminOnly: isAdminOnly = ({ req: { user } }) => {
  // ตรวจสอบว่าผู้ใช้เป็น admin หรือไม่
  return Boolean(user && user.role === 'admin')
}
