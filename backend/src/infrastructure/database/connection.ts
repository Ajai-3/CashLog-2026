import mongoose from 'mongoose'

export async function connectDatabase(uri: string): Promise<void> {
  try {
    await mongoose.connect(uri)
  console.log('[db] MongoDB connected')
  } catch (error) {
    console.error('[db] MongoDB connection error:', error)
    process.exit(1)
  }
}
