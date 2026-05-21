import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IBudgetRepository } from '../../../domain/interfaces/repositories/IBudgetRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteBudgetUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteBudgetUseCase implements IDeleteBudgetUseCase {
  constructor(
    @inject(TYPES.IBudgetRepository) private readonly _budgetRepository: IBudgetRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._budgetRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Budget not found')
  }
}
