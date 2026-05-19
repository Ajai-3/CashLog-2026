export class LoanPaymentEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly loanId: string,
    public readonly amount: number,
    public readonly paidAt: string,
    public readonly note: string | undefined
  ) {}
}
