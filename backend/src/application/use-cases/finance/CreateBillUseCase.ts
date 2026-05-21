import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IBillRepository } from '../../../domain/interfaces/repositories/IBillRepository.js'
import type { BillEntity } from '../../../domain/entities/Bill.entity.js'
import type { CreateBillDto } from '../../dtos/finance.dto.js'
import type { ICreateBillUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateBillUseCase implements ICreateBillUseCase {
  constructor(
    @inject(TYPES.IBillRepository) private readonly _billRepository: IBillRepository
  ) {}

  async execute(input: CreateBillDto): Promise<BillEntity> {
    return this._billRepository.create({
      ...input,
      icon: input.icon?.trim() || 'Bell',
    })
  }
}
