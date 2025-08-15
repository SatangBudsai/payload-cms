import type { CollectionConfig } from 'payload'

import { adminOnly } from '../../access/adminOnly'
import { adminOnlyField } from '../../access/adminOnlyField'
import { adminOrEditor } from '../../access/adminOrEditor'
import { authenticated } from '../../access/authenticated'
import { selfOrAdmin } from '../../access/selfOrAdmin'
import { setDefaultPermissions } from './hooks/setDefaultPermissions'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    // เฉพาะ admin เท่านั้นที่เข้าถึง admin panel ได้
    admin: adminOnly,
    // เฉพาะ admin เท่านั้นที่สร้าง user ใหม่ได้
    create: adminOnly,
    // เฉพาะ admin เท่านั้นที่ลบ user ได้
    delete: adminOnly,
    // ผู้ใช้ที่ login แล้วสามารถอ่านข้อมูล user ได้
    read: authenticated,
    // ผู้ใช้สามารถแก้ไขข้อมูลตัวเองได้ หรือ admin แก้ไขได้ทุกคน
    update: selfOrAdmin,
  },
  admin: {
    defaultColumns: ['name', 'email', 'role', 'isActive'],
    useAsTitle: 'name',
  },
  auth: true,
  hooks: {
    beforeChange: [setDefaultPermissions],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor',
        },
        {
          label: 'User',
          value: 'user',
        },
      ],
      defaultValue: 'user',
      required: true,
      access: {
        // เฉพาะ admin เท่านั้นที่สามารถเปลี่ยนบทบาทได้
        create: adminOnlyField,
        update: adminOnlyField,
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Account Active',
      defaultValue: true,
      access: {
        // เฉพาะ admin เท่านั้นที่สามารถเปิด/ปิดการใช้งานบัญชีได้
        create: adminOnlyField,
        update: adminOnlyField,
      },
    },
    {
      name: 'permissions',
      type: 'group',
      label: 'Permissions',
      access: {
        // เฉพาะ admin เท่านั้นที่สามารถจัดการสิทธิได้
        create: adminOnlyField,
        update: adminOnlyField,
        read: adminOnlyField,
      },
      fields: [
        {
          name: 'canManageUsers',
          type: 'checkbox',
          label: 'Can Manage Users',
          defaultValue: false,
        },
        {
          name: 'canManageContent',
          type: 'checkbox',
          label: 'Can Manage Content',
          defaultValue: false,
        },
        {
          name: 'canViewAnalytics',
          type: 'checkbox',
          label: 'Can View Analytics',
          defaultValue: false,
        },
      ],
    },
  ],
  timestamps: true,
}
