import type { LoanStatusValue } from '../types/loan-status.const.js'

export class LoanEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly name: string,
    public readonly loanAmount: number,
    public readonly remainingBalance: number,
    public readonly interestRate: number,
    public readonly monthlyPayment: number,
    public readonly payoffDate: string,
    public readonly status: LoanStatusValue,
    public readonly paymentDueDay: number
  ) {}
}
