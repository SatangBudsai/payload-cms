import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAdminOrEditor = (args: AccessArgs<User>) => boolean

export const adminOrEditor: isAdminOrEditor = ({ req: { user } }) => {
  // ตรวจสอบว่าผู้ใช้เป็น admin หรือ editor
  return Boolean(user && (user.role === 'admin' || user.role === 'editor'))
}
