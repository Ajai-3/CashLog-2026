import type { RecurringEntity } from '../../entities/Recurring.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateRecurringData = Omit<RecurringEntity, 'id'>

export interface IRecurringRepository
  extends IUserScopedRepository<RecurringEntity, CreateRecurringData> {
  toggle(userId: string, id: string): Promise<RecurringEntity | null>
}
