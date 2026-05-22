import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ILoanRepository } from '../../../domain/interfaces/repositories/ILoanRepository.js'
import type { LoanEntity } from '../../../domain/entities/Loan.entity.js'
import type { CreateLoanDto } from '../../dtos/finance.dto.js'
import type { ICreateLoanUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateLoanUseCase implements ICreateLoanUseCase {
  constructor(
    @inject(TYPES.ILoanRepository) private readonly _loanRepository: ILoanRepository
  ) {}

  async execute(input: CreateLoanDto): Promise<LoanEntity> {
    return this._loanRepository.create({
      ...input,
      paymentDueDay: input.paymentDueDay ?? 1,
    })
  }
}
