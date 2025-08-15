import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type canManageUsersAccess = (args: AccessArgs<User>) => boolean

export const canManageUsersAccess: canManageUsersAccess = ({ req: { user } }) => {
  // ตรวจสอบว่าผู้ใช้มีสิทธิจัดการ users หรือไม่
  return Boolean(user && (user.role === 'admin' || user.permissions?.canManageUsers === true))
}
