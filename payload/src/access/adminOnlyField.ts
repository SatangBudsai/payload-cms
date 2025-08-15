import type { FieldAccess } from 'payload'

import type { User } from '@/payload-types'

export const adminOnlyField: FieldAccess = ({ req }) => {
  // เฉพาะ admin เท่านั้นที่สามารถเข้าถึงฟิลด์นี้ได้
  return Boolean(req.user && (req.user as User).role === 'admin')
}
