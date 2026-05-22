import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IGoalRepository } from '../../../domain/interfaces/repositories/IGoalRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { UpdateGoalAmountDto } from '../../dtos/finance.dto.js'
import type { GoalEntity } from '../../../domain/entities/Goal.entity.js'
import type { IUpdateGoalAmountUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class UpdateGoalAmountUseCase implements IUpdateGoalAmountUseCase {
  constructor(
    @inject(TYPES.IGoalRepository) private readonly _goalRepository: IGoalRepository
  ) {}

  async execute(input: UpdateGoalAmountDto): Promise<GoalEntity> {
    const updated = await this._goalRepository.updateAmount(
      input.userId,
      input.id,
      input.currentAmount
    )
    if (!updated) throw new NotFoundError('Goal not found')
    return updated
  }
}
