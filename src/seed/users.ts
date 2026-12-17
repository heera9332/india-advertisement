import type { Payload } from 'payload'
import type { UserRole } from '@/collections/Users'

interface SeedUser {
  email: string
  password: string
  role: UserRole
  displayName: string
}

const DEFAULT_SEED_USERS: SeedUser[] = [
  {
    email: 'admin@gmail.com',
    password: 'admin',
    role: 'admin',
    displayName: 'Admin User',
  },
  {
    email: 'vendor@gmail.com',
    password: 'vendor',
    role: 'vendor',
    displayName: 'Vendor User',
  },
  {
    email: 'customer@gmail.com',
    password: 'customer',
    role: 'customer',
    displayName: 'Customer User',
  },
]

const ADMIN_PROMOTE_EMAILS = ['heera9331@gmail.com'] as const

export async function seedUsers(payload: Payload): Promise<void> {
  for (const seedUser of DEFAULT_SEED_USERS) {
    const existing = await payload.find({
      collection: 'users',
      where: {
        email: {
          equals: seedUser.email,
        },
      },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      const current = existing.docs[0]
      if (current.role !== seedUser.role) {
        await payload.update({
          collection: 'users',
          id: current.id,
          data: {
            role: seedUser.role,
          },
          overrideAccess: true,
        })
        payload.logger.info(`Updated role for ${seedUser.email} -> ${seedUser.role}`)
      } else {
        payload.logger.info(`User ${seedUser.email} already exists (${current.role})`)
      }
      continue
    }

    await payload.create({
      collection: 'users',
      data: {
        email: seedUser.email,
        password: seedUser.password,
        role: seedUser.role,
        displayName: seedUser.displayName,
        address: {
          country: 'IN',
          state: 'Madhya Pradesh',
          city: 'Sagar',
          postcode: '470001',
        },
      },
      context: {
        allowSeedRole: true,
      },
      overrideAccess: true,
    })
    payload.logger.info(`Created user ${seedUser.email} (${seedUser.role})`)
  }

  for (const email of ADMIN_PROMOTE_EMAILS) {
    const existing = await payload.find({
      collection: 'users',
      where: {
        email: {
          equals: email,
        },
      },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      const current = existing.docs[0]
      if (current.role !== 'admin') {
        await payload.update({
          collection: 'users',
          id: current.id,
          data: {
            role: 'admin',
          },
          overrideAccess: true,
        })
        payload.logger.info(`Promoted ${email} to admin`)
      } else {
        payload.logger.info(`User ${email} is already admin`)
      }
    } else {
      payload.logger.info(`User ${email} not found in database; skipping promotion`)
    }
  }
}
