import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IBudgetRepository } from '../../../domain/interfaces/repositories/IBudgetRepository.js'
import type { BudgetLimitEntity } from '../../../domain/entities/Budget.entity.js'
import type { CreateBudgetDto } from '../../dtos/finance.dto.js'
import type { ICreateBudgetUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateBudgetUseCase implements ICreateBudgetUseCase {
  constructor(
    @inject(TYPES.IBudgetRepository) private readonly _budgetRepository: IBudgetRepository
  ) {}

  async execute(input: CreateBudgetDto): Promise<BudgetLimitEntity> {
    return this._budgetRepository.create({
      userId: input.userId,
      categoryId: input.categoryId,
      limit: input.limit,
    })
  }
}
