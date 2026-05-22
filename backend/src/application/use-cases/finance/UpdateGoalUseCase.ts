import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IGoalRepository } from '../../../domain/interfaces/repositories/IGoalRepository.js'
import type { GoalEntity } from '../../../domain/entities/Goal.entity.js'
import { EditLogService } from '../../../infrastructure/services/EditLogService.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'

export interface UpdateGoalDto {
  userId: string
  id: string
  title?: string
  targetAmount?: number
  currentAmount?: number
  targetDate?: string
}

@injectable()
export class UpdateGoalUseCase {
  constructor(
    @inject(TYPES.IGoalRepository) private readonly _goalRepository: IGoalRepository,
    @inject(TYPES.IEditLogService) private readonly _editLogService: EditLogService
  ) {}

  async execute(input: UpdateGoalDto): Promise<GoalEntity> {
    const existing = await this._goalRepository.findById(input.userId, input.id)
    if (!existing) throw new NotFoundError('Goal not found')

    const { userId, id, ...patch } = input
    const updated = await this._goalRepository.update(userId, id, patch)
    if (!updated) throw new NotFoundError('Goal not found')

    await this._editLogService.record(
      userId,
      'goal',
      id,
      existing.title,
      {
        title: existing.title,
        targetAmount: existing.targetAmount,
        currentAmount: existing.currentAmount,
        targetDate: existing.targetDate,
      },
      {
        title: updated.title,
        targetAmount: updated.targetAmount,
        currentAmount: updated.currentAmount,
        targetDate: updated.targetDate,
      }
    )

    return updated
  }
}
