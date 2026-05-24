import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface IGoalDocument extends Document {
  _id: Types.ObjectId
  userId: string
  title: string
  targetAmount: number
  currentAmount: number
  targetDate: string
}

const goalSchema = new Schema<IGoalDocument>(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    currentAmount: { type: Number, required: true },
    targetDate: { type: String, required: true },
  },
  { timestamps: true }
)

export const GoalModel = mongoose.model<IGoalDocument>('Goal', goalSchema)
