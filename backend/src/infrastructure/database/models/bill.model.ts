import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface IBillDocument extends Document {
  _id: Types.ObjectId
  userId: string
  name: string
  amount: number
  dueDate: string
  icon: string
}

const billSchema = new Schema<IBillDocument>(
  {
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    dueDate: { type: String, required: true },
    icon: { type: String, required: true, default: 'Bell' },
  },
  { timestamps: true }
)

export const BillModel = mongoose.model<IBillDocument>('Bill', billSchema)
