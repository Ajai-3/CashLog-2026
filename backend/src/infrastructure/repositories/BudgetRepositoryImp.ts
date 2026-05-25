import { injectable } from 'inversify'
import type { IBudgetRepository } from '../../domain/interfaces/repositories/IBudgetRepository.js'
import type { CreateBudgetData } from '../../domain/interfaces/repositories/IBudgetRepository.js'
import type { BudgetLimitEntity } from '../../domain/entities/Budget.entity.js'
import { BudgetModel } from '../database/models/budget.model.js'
import type { IBudgetDocument } from '../database/models/budget.model.js'
import { BudgetMapper } from '../database/mappers/budget.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

@injectable()
export class BudgetRepositoryImp
  extends BaseUserScopedRepositoryImp<BudgetLimitEntity, CreateBudgetData, IBudgetDocument>
  implements IBudgetRepository
{
  constructor() {
    super(BudgetModel)
  }

  protected _toEntity(doc: IBudgetDocument): BudgetLimitEntity {
    return BudgetMapper.toEntity(doc)
  }
}
