import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface IRecurringDocument extends Document {
  _id: Types.ObjectId
  userId: string
  title: string
  categoryId: string
  amount: number
  type: string
  frequency: string
  nextDate: string
  enabled: boolean
}

const recurringSchema = new Schema<IRecurringDocument>(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    categoryId: { type: String, required: true },
    amount: { type: Number, required: true },
    type: { type: String, required: true },
    frequency: { type: String, required: true },
    nextDate: { type: String, required: true },
    enabled: { type: Boolean, required: true },
  },
  { timestamps: true }
)

export const RecurringModel = mongoose.model<IRecurringDocument>('Recurring', recurringSchema)
