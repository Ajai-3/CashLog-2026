import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IGoalRepository } from '../../../domain/interfaces/repositories/IGoalRepository.js'
import type { GoalEntity } from '../../../domain/entities/Goal.entity.js'
import type { CreateGoalDto } from '../../dtos/finance.dto.js'
import type { ICreateGoalUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateGoalUseCase implements ICreateGoalUseCase {
  constructor(
    @inject(TYPES.IGoalRepository) private readonly _goalRepository: IGoalRepository
  ) {}

  async execute(input: CreateGoalDto): Promise<GoalEntity> {
    return this._goalRepository.create({ ...input })
  }
}
