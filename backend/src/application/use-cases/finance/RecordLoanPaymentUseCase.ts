import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ILoanRepository } from '../../../domain/interfaces/repositories/ILoanRepository.js'
import type { ILoanPaymentRepository } from '../../../domain/interfaces/repositories/ILoanPaymentRepository.js'
import type { LoanPaymentEntity } from '../../../domain/entities/LoanPayment.entity.js'
import { LoanStatus } from '../../../domain/types/loan-status.const.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'

import type { RecordLoanPaymentDto } from '../../dtos/finance.dto.js'

@injectable()
export class RecordLoanPaymentUseCase {
  constructor(
    @inject(TYPES.ILoanRepository) private readonly _loanRepository: ILoanRepository,
    @inject(TYPES.ILoanPaymentRepository)
    private readonly _paymentRepository: ILoanPaymentRepository
  ) {}

  async execute(input: RecordLoanPaymentDto): Promise<LoanPaymentEntity> {
    const loan = await this._loanRepository.findById(input.userId, input.loanId)
    if (!loan) throw new NotFoundError('Loan not found')

    const payment = await this._paymentRepository.create({
      userId: input.userId,
      loanId: input.loanId,
      amount: input.amount,
      paidAt: input.paidAt,
      note: input.note,
    })

    const remaining = Math.max(0, loan.remainingBalance - input.amount)
    const status = remaining <= 0 ? LoanStatus.Paid : loan.status

    await this._loanRepository.update(input.userId, input.loanId, {
      remainingBalance: remaining,
      status,
    })

    return payment
  }
}
