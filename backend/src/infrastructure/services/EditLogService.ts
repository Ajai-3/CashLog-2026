import { injectable } from 'inversify'
import { EditLogModel } from '../database/models/edit-log.model.js'
import type { EditChangeRecord } from '../../domain/entities/EditLog.entity.js'

function toStr(v: string | number | boolean | undefined): string {
  if (v === undefined || v === null) return ''
  return String(v)
}

@injectable()
export class EditLogService {
  async record(
    userId: string,
    entityType: string,
    entityId: string,
    entityLabel: string,
    before: Record<string, string | number | boolean | undefined>,
    after: Record<string, string | number | boolean | undefined>
  ): Promise<void> {
    const changes: EditChangeRecord = {}
    const keys = new Set([...Object.keys(before), ...Object.keys(after)])
    keys.forEach((key) => {
      const from = toStr(before[key])
      const to = toStr(after[key])
      if (from !== to) changes[key] = { from, to }
    })
    if (Object.keys(changes).length === 0) return
    await EditLogModel.create({ userId, entityType, entityId, entityLabel, changes })
  }

  async findByEntity(userId: string, entityType: string, entityId: string) {
    const docs = await EditLogModel.find({ userId, entityType, entityId })
      .sort({ createdAt: -1 })
      .lean()
    return docs.map((d) => ({
      id: d._id.toString(),
      entityType: d.entityType,
      entityId: d.entityId,
      entityLabel: d.entityLabel,
      changes: d.changes as EditChangeRecord,
      createdAt: (d as { createdAt?: Date }).createdAt?.toISOString() ?? '',
    }))
  }

  async findByUser(userId: string) {
    const docs = await EditLogModel.find({ userId }).sort({ createdAt: -1 }).lean()
    return docs.map((d) => ({
      id: d._id.toString(),
      entityType: d.entityType,
      entityId: d.entityId,
      entityLabel: d.entityLabel,
      changes: d.changes as EditChangeRecord,
      createdAt: (d as { createdAt?: Date }).createdAt?.toISOString() ?? '',
    }))
  }
}
