import 'dotenv/config'
import config from '@payload-config'
import { getPayload } from 'payload'
import { seedUsers } from './users'

async function runSeed() {
  const payload = await getPayload({ config })

  try {
    await seedUsers(payload)
    payload.logger.info('Seed completed successfully.')
  } finally {
    await payload.destroy()
  }
}

runSeed()
  .then(() => {
    process.exit(0)
  })
  .catch((error) => {
    console.error('Seed failed:', error)
    process.exit(1)
  })
