import type { User } from '@/payload-types'

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าผู้ใช้มีสิทธิ admin หรือไม่
 */
export const isAdmin = (user: User | null | undefined): boolean => {
  return Boolean(user && user.role === 'admin')
}

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าผู้ใช้มีสิทธิ editor หรือไม่
 */
export const isEditor = (user: User | null | undefined): boolean => {
  return Boolean(user && user.role === 'editor')
}

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าผู้ใช้มีสิทธิ admin หรือ editor หรือไม่
 */
export const isAdminOrEditor = (user: User | null | undefined): boolean => {
  return Boolean(user && (user.role === 'admin' || user.role === 'editor'))
}

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าผู้ใช้สามารถจัดการ users ได้หรือไม่
 */
export const canManageUsers = (user: User | null | undefined): boolean => {
  return Boolean(user && (user.role === 'admin' || user.permissions?.canManageUsers === true))
}

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าผู้ใช้สามารถจัดการ content ได้หรือไม่
 */
export const canManageContent = (user: User | null | undefined): boolean => {
  return Boolean(user && (user.role === 'admin' || user.permissions?.canManageContent === true))
}

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าผู้ใช้สามารถดู analytics ได้หรือไม่
 */
export const canViewAnalytics = (user: User | null | undefined): boolean => {
  return Boolean(user && (user.role === 'admin' || user.permissions?.canViewAnalytics === true))
}

/**
 * ฟังก์ชันสำหรับตรวจสอบว่าบัญชีของผู้ใช้ยังใช้งานได้หรือไม่
 */
export const isAccountActive = (user: User | null | undefined): boolean => {
  return Boolean(user && user.isActive !== false)
}
