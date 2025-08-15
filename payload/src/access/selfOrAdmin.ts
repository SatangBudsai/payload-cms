import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isSelfOrAdmin = (args: AccessArgs<User>) => boolean

export const selfOrAdmin: isSelfOrAdmin = ({ req: { user }, id }) => {
  // ผู้ใช้สามารถแก้ไขข้อมูลตัวเองได้ หรือ admin สามารถแก้ไขได้ทุกคน
  if (!user) return false

  if (user.role === 'admin') return true

  // ตรวจสอบว่าเป็นการแก้ไขข้อมูลตัวเองหรือไม่
  return user.id === id
}
