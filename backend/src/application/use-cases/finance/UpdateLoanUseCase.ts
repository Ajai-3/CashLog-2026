import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ILoanRepository } from '../../../domain/interfaces/repositories/ILoanRepository.js'
import type { LoanEntity } from '../../../domain/entities/Loan.entity.js'
import type { UpdateLoanData } from '../../../domain/interfaces/repositories/ILoanRepository.js'
import { EditLogService } from '../../../infrastructure/services/EditLogService.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'

export interface UpdateLoanDto extends UpdateLoanData {
  userId: string
  id: string
}

@injectable()
export class UpdateLoanUseCase {
  constructor(
    @inject(TYPES.ILoanRepository) private readonly _loanRepository: ILoanRepository,
    private readonly _editLogService = new EditLogService()
  ) {}

  async execute(input: UpdateLoanDto): Promise<LoanEntity> {
    const existing = await this._loanRepository.findById(input.userId, input.id)
    if (!existing) throw new NotFoundError('Loan not found')

    const { userId, id, ...patch } = input
    const updated = await this._loanRepository.update(userId, id, patch)
    if (!updated) throw new NotFoundError('Loan not found')

    await this._editLogService.record(
      userId,
      'loan',
      id,
      existing.name,
      {
        name: existing.name,
        loanAmount: existing.loanAmount,
        remainingBalance: existing.remainingBalance,
        interestRate: existing.interestRate,
        monthlyPayment: existing.monthlyPayment,
        payoffDate: existing.payoffDate,
        status: existing.status,
        paymentDueDay: existing.paymentDueDay,
      },
      {
        name: updated.name,
        loanAmount: updated.loanAmount,
        remainingBalance: updated.remainingBalance,
        interestRate: updated.interestRate,
        monthlyPayment: updated.monthlyPayment,
        payoffDate: updated.payoffDate,
        status: updated.status,
        paymentDueDay: updated.paymentDueDay,
      }
    )

    return updated
  }
}
