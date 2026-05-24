import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface INotificationDocument extends Document {
  _id: Types.ObjectId
  userId: string
  title: string
  message: string
  severity: string
  read: boolean
}

const notificationSchema = new Schema<INotificationDocument>(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    severity: { type: String, required: true, default: 'info' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const NotificationModel = mongoose.model<INotificationDocument>(
  'Notification',
  notificationSchema
)
