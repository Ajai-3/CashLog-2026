import type { LoanEntity } from '../../entities/Loan.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateLoanData = Omit<LoanEntity, 'id'>

export type UpdateLoanData = Partial<
  Pick<
    LoanEntity,
    | 'name'
    | 'loanAmount'
    | 'remainingBalance'
    | 'interestRate'
    | 'monthlyPayment'
    | 'payoffDate'
    | 'status'
    | 'paymentDueDay'
  >
>

export interface ILoanRepository extends IUserScopedRepository<LoanEntity, CreateLoanData> {}
