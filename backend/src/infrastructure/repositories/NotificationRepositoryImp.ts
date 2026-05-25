import { injectable } from 'inversify'
import { NotificationEntity } from '../../domain/entities/Notification.entity.js'
import { NotificationModel } from '../database/models/notification.model.js'
import type { INotificationDocument } from '../database/models/notification.model.js'

@injectable()
export class NotificationRepositoryImp {
  private _toEntity(doc: INotificationDocument & { createdAt?: Date }): NotificationEntity {
    return new NotificationEntity(
      doc._id.toString(),
      doc.userId,
      doc.title,
      doc.message,
      doc.severity,
      doc.read,
      doc.createdAt?.toISOString() ?? ''
    )
  }

  async findByUserId(userId: string): Promise<NotificationEntity[]> {
    const docs = await NotificationModel.find({ userId }).sort({ createdAt: -1 }).lean()
    return docs.map((d) => this._toEntity(d))
  }

  async create(
    userId: string,
    title: string,
    message: string,
    severity = 'info'
  ): Promise<NotificationEntity> {
    const doc = await NotificationModel.create({ userId, title, message, severity, read: false })
    const lean = await NotificationModel.findById(doc._id).lean()
    if (!lean) throw new Error('Failed to load notification')
    return this._toEntity(lean)
  }

  async delete(userId: string, id: string): Promise<boolean> {
    const result = await NotificationModel.deleteOne({ _id: id, userId })
    return (result.deletedCount ?? 0) > 0
  }

  async markRead(userId: string, id: string): Promise<boolean> {
    const result = await NotificationModel.updateOne({ _id: id, userId }, { read: true })
    return (result.modifiedCount ?? 0) > 0
  }
}
