import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IRecurringRepository } from '../../../domain/interfaces/repositories/IRecurringRepository.js'
import type { RecurringEntity } from '../../../domain/entities/Recurring.entity.js'
import type { CreateRecurringDto } from '../../dtos/finance.dto.js'
import type { ICreateRecurringUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateRecurringUseCase implements ICreateRecurringUseCase {
  constructor(
    @inject(TYPES.IRecurringRepository)
    private readonly _recurringRepository: IRecurringRepository
  ) {}

  async execute(input: CreateRecurringDto): Promise<RecurringEntity> {
    return this._recurringRepository.create({ ...input })
  }
}
