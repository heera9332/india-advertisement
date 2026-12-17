import type { CollectionConfig } from 'payload'

export const USER_ROLES = [
  { label: 'Admin', value: 'admin' },
  { label: 'Vendor', value: 'vendor' },
  { label: 'Customer', value: 'customer' },
] as const

export type UserRole = (typeof USER_ROLES)[number]['value']

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'role', 'createdAt'],
  },
  auth: true,
  access: {
    admin: ({ req: { user } }) => user?.role === 'admin',
    read: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return {
        id: {
          equals: user.id,
        },
      }
    },
    create: () => true,
    update: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return {
        id: {
          equals: user.id,
        },
      }
    },
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req, context }) => {
        if (operation === 'create' && !context?.allowSeedRole) {
          if (req.user?.role === 'admin') {
            return data
          }

          const { totalDocs } = await req.payload.count({
            collection: 'users',
            req,
          })

          // Bootstrap the initial user as admin; restrict public signups to customer
          return {
            ...data,
            role: totalDocs === 0 ? 'admin' : 'customer',
          }
        }

        return data
      },
    ],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'customer',
      hasMany: false,
      saveToJWT: true,
      options: USER_ROLES.map((role) => ({ ...role })),
      access: {
        update: ({ req: { user } }) => user?.role === 'admin',
      },
    },
  ],
}
