import 'dotenv/config'
import 'reflect-metadata'
import { createApp } from './app.js'
import { connectDatabase } from './infrastructure/database/connection.js'

const PORT = Number(process.env.PORT ?? 3000)
const MONGODB_URI = process.env.MONGODB_URI

async function bootstrap() {
  if (!MONGODB_URI?.trim()) {
    console.error('[fatal] MONGODB_URI is required (use your MongoDB Atlas connection string)')
    process.exit(1)
  }

  await connectDatabase(MONGODB_URI)
  const app = createApp()
  app.listen(PORT, () => {
    console.log(`[server] CashLog API listening on http://localhost:${PORT}`)
  })
}

bootstrap().catch((err) => {
  console.error('[fatal]', err)
  process.exit(1)
})
