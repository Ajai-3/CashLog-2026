import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface IBudgetDocument extends Document {
  _id: Types.ObjectId
  userId: string
  categoryId: string
  limit: number
}

const budgetSchema = new Schema<IBudgetDocument>(
  {
    userId: { type: String, required: true, index: true },
    categoryId: { type: String, required: true },
    limit: { type: Number, required: true },
  },
  { timestamps: true }
)

export const BudgetModel = mongoose.model<IBudgetDocument>('Budget', budgetSchema)
