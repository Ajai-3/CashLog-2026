import type { TransactionTypeValue } from '../types/transaction-type.const.js'

export class TransactionEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly date: string,
    public readonly amount: number,
    public readonly categoryId: string,
    public readonly description: string,
    public readonly type: TransactionTypeValue,
    public readonly account?: string
  ) {}
}
