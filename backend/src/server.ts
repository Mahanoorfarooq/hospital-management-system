import app from './app'
import { connectDB } from './config/db'
import { env } from './config/env'
import bcrypt from 'bcryptjs'
import { PharmacyUser } from './modules/pharmacy/models/User'
import { Dispense } from './modules/pharmacy/models/Dispense'

async function main(){
  await connectDB()
  await Dispense.init()
  try {
    // Ensure the sales collection exists
    await Dispense.createCollection()
  } catch {}
  const admin = await PharmacyUser.findOne({ username: 'admin' }).lean()
  if (!admin) {
    const passwordHash = await bcrypt.hash('123', 10)
    await PharmacyUser.create({ username: 'admin', role: 'admin', passwordHash })
  }
  app.listen(env.PORT, () => {
    console.log(`Backend listening on http://localhost:${env.PORT}`)
  })
}

main().catch(err => {
  console.error('Failed to start server', err)
  process.exit(1)
})
