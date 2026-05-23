import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface ICategoryDocument extends Document {
  _id: Types.ObjectId
  userId: string
  name: string
  type: string
  color: string
  icon: string
  customId?: string
}

const categorySchema = new Schema<ICategoryDocument>(
  {
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    type: { type: String, required: true },
    color: { type: String, required: true },
    icon: { type: String, required: true, default: 'Tag' },
    customId: { type: String },
  },
  { timestamps: true }
)

export const CategoryModel = mongoose.model<ICategoryDocument>('Category', categorySchema)
