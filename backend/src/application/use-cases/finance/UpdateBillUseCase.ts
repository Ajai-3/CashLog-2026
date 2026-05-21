import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IBillRepository } from '../../../domain/interfaces/repositories/IBillRepository.js'
import type { BillEntity } from '../../../domain/entities/Bill.entity.js'
import type { UpdateBillDto } from '../../dtos/finance.dto.js'
import type { IUpdateBillUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'
import { EditLogService } from '../../../infrastructure/services/EditLogService.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'

@injectable()
export class UpdateBillUseCase implements IUpdateBillUseCase {
  constructor(
    @inject(TYPES.IBillRepository) private readonly _billRepository: IBillRepository,
    @inject(TYPES.IEditLogService) private readonly _editLogService: EditLogService
  ) {}

  async execute(input: UpdateBillDto): Promise<BillEntity> {
    const existing = await this._billRepository.findById(input.userId, input.id)
    if (!existing) throw new NotFoundError('Bill not found')

    const { userId, id, ...patch } = input
    const updated = await this._billRepository.update(userId, id, patch)
    if (!updated) throw new NotFoundError('Bill not found')

    await this._editLogService.record(
      userId,
      'bill',
      id,
      existing.name,
      {
        name: existing.name,
        amount: existing.amount,
        dueDate: existing.dueDate,
        icon: existing.icon,
      },
      {
        name: updated.name,
        amount: updated.amount,
        dueDate: updated.dueDate,
        icon: updated.icon,
      }
    )

    return updated
  }
}
