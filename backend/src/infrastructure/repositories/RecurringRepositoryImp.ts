import { injectable } from 'inversify'
import type { IRecurringRepository } from '../../domain/interfaces/repositories/IRecurringRepository.js'
import type { CreateRecurringData } from '../../domain/interfaces/repositories/IRecurringRepository.js'
import type { RecurringEntity } from '../../domain/entities/Recurring.entity.js'
import { RecurringModel } from '../database/models/recurring.model.js'
import type { IRecurringDocument } from '../database/models/recurring.model.js'
import { RecurringMapper } from '../database/mappers/recurring.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

@injectable()
export class RecurringRepositoryImp
  extends BaseUserScopedRepositoryImp<RecurringEntity, CreateRecurringData, IRecurringDocument>
  implements IRecurringRepository
{
  constructor() {
    super(RecurringModel)
  }

  protected _toEntity(doc: IRecurringDocument): RecurringEntity {
    return RecurringMapper.toEntity(doc)
  }

  async toggle(userId: string, id: string): Promise<RecurringEntity | null> {
    const doc = await RecurringModel.findOne({ _id: id, userId })
    if (!doc) return null
    doc.enabled = !doc.enabled
    await doc.save()
    const lean = await RecurringModel.findById(doc._id).lean()
    return lean ? RecurringMapper.toEntity(lean) : null
  }
}
