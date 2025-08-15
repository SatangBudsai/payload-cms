import type { CollectionBeforeChangeHook } from 'payload'

import type { User } from '@/payload-types'

// Hook สำหรับตั้งค่าสิทธิเริ่มต้นตามบทบาท
export const setDefaultPermissions: CollectionBeforeChangeHook<User> = async ({
  data,
  operation,
}) => {
  // ใช้กับการสร้าง user ใหม่เท่านั้น
  if (operation === 'create' && data) {
    // ตั้งค่าสิทธิเริ่มต้นตามบทบาท
    if (data.role === 'admin') {
      data.permissions = {
        canManageUsers: true,
        canManageContent: true,
        canViewAnalytics: true,
      }
    } else if (data.role === 'editor') {
      data.permissions = {
        canManageUsers: false,
        canManageContent: true,
        canViewAnalytics: false,
      }
    } else {
      // default user permissions
      data.permissions = {
        canManageUsers: false,
        canManageContent: false,
        canViewAnalytics: false,
      }
    }
  }

  return data
}
