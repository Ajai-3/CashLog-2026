import type { LoanPaymentEntity } from '../../entities/LoanPayment.entity.js'

export interface CreateLoanPaymentData {
  userId: string
  loanId: string
  amount: number
  paidAt: string
  note?: string
}

export interface ILoanPaymentRepository {
  findByUserId(userId: string): Promise<LoanPaymentEntity[]>
  findByLoanId(userId: string, loanId: string): Promise<LoanPaymentEntity[]>
  create(data: CreateLoanPaymentData): Promise<LoanPaymentEntity>
}
