import type { BudgetLimitEntity } from '../../entities/Budget.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateBudgetData = Omit<BudgetLimitEntity, 'id'>

export interface IBudgetRepository
  extends IUserScopedRepository<BudgetLimitEntity, CreateBudgetData> {}
