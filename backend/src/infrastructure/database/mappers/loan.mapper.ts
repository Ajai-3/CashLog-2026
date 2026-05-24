import { LoanEntity } from '../../../domain/entities/Loan.entity.js'
import type { LoanStatusValue } from '../../../domain/types/loan-status.const.js'
import type { ILoanDocument } from '../models/loan.model.js'

type LoanLean = Pick<
  ILoanDocument,
  | '_id'
  | 'userId'
  | 'name'
  | 'loanAmount'
  | 'remainingBalance'
  | 'interestRate'
  | 'monthlyPayment'
  | 'payoffDate'
  | 'status'
  | 'paymentDueDay'
>

export class LoanMapper {
  static toEntity(doc: LoanLean): LoanEntity {
    return new LoanEntity(
      doc._id.toString(),
      doc.userId,
      doc.name,
      doc.loanAmount,
      doc.remainingBalance,
      doc.interestRate,
      doc.monthlyPayment,
      doc.payoffDate,
      doc.status as LoanStatusValue,
      doc.paymentDueDay ?? 1
    )
  }
}
