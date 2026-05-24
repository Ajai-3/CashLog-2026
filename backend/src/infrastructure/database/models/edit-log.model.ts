import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface IEditLogDocument extends Document {
  _id: Types.ObjectId
  userId: string
  entityType: string
  entityId: string
  entityLabel: string
  changes: Record<string, { from: string; to: string }>
}

const editLogSchema = new Schema<IEditLogDocument>(
  {
    userId: { type: String, required: true, index: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true, index: true },
    entityLabel: { type: String, required: true },
    changes: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
)

export const EditLogModel = mongoose.model<IEditLogDocument>('EditLog', editLogSchema)
