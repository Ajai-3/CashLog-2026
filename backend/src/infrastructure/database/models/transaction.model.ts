import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface ITransactionDocument extends Document {
  _id: Types.ObjectId
  userId: string
  date: string
  amount: number
  categoryId: string
  description: string
  type: string
  account?: string
}

const transactionSchema = new Schema<ITransactionDocument>(
  {
    userId: { type: String, required: true, index: true },
    date: { type: String, required: true },
    amount: { type: Number, required: true },
    categoryId: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, required: true },
    account: { type: String },
  },
  { timestamps: true }
)

export const TransactionModel = mongoose.model<ITransactionDocument>(
  'Transaction',
  transactionSchema
)
