import type { CollectionConfig, Field } from 'payload'
import { INDIA_COUNTRY, INDIA_STATES } from '@/data/india-locations'

export const USER_ROLES = [
  { label: 'Admin', value: 'admin' },
  { label: 'Vendor', value: 'vendor' },
  { label: 'Customer', value: 'customer' },
] as const

export type UserRole = (typeof USER_ROLES)[number]['value']

const INDIA_STATE_OPTIONS = INDIA_STATES.map((state) => ({
  label: state.name,
  value: state.name,
}))

function buildBaseAddressFields(): Field[] {
  return [
    {
      name: 'country',
      label: 'Country / Region',
      type: 'select',
      defaultValue: INDIA_COUNTRY.code,
      options: [{ label: INDIA_COUNTRY.name, value: INDIA_COUNTRY.code }],
    },
    {
      name: 'state',
      label: 'State / Union Territory',
      type: 'select',
      options: INDIA_STATE_OPTIONS,
    },
    {
      name: 'city',
      label: 'Town / City',
      type: 'text',
      admin: {
        components: {
          Field: '@/components/payload/CitySelectField#CitySelectField',
        },
      },
    },
    {
      name: 'address1',
      label: 'Address Line 1',
      type: 'text',
    },
    {
      name: 'address2',
      label: 'Address Line 2',
      type: 'text',
    },
    {
      name: 'postcode',
      label: 'PIN Code',
      type: 'text',
    },
  ]
}

function buildPersonCompanyFields(): Field[] {
  return [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
    },
    {
      name: 'company',
      label: 'Company Name',
      type: 'text',
    },
  ]
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'displayName', 'role', 'createdAt'],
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
      name: 'displayName',
      label: 'Display Name',
      type: 'text',
    },
    {
      name: 'avatar',
      label: 'Avatar',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'text',
    },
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
    {
      name: 'address',
      label: 'Address',
      type: 'group',
      fields: buildBaseAddressFields(),
    },
    {
      name: 'billing',
      label: 'Billing Address',
      type: 'group',
      fields: [
        ...buildPersonCompanyFields(),
        ...buildBaseAddressFields(),
        {
          name: 'phone',
          label: 'Billing Phone',
          type: 'text',
        },
        {
          name: 'email',
          label: 'Billing Email',
          type: 'email',
        },
        {
          name: 'vatId',
          label: 'GSTIN / Tax ID',
          type: 'text',
        },
      ],
    },
    {
      name: 'shipping',
      label: 'Shipping Address',
      type: 'group',
      fields: [
        {
          name: 'sameAsBilling',
          label: 'Same as Billing Address',
          type: 'checkbox',
          defaultValue: false,
        },
        ...buildPersonCompanyFields(),
        ...buildBaseAddressFields(),
        {
          name: 'phone',
          label: 'Shipping Phone',
          type: 'text',
        },
        {
          name: 'notes',
          label: 'Delivery Notes',
          type: 'textarea',
        },
      ],
    },
  ],
}
