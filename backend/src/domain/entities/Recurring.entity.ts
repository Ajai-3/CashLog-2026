import type { TransactionTypeValue } from '../types/transaction-type.const.js'
import type { RecurringFrequencyValue } from '../types/recurring-frequency.const.js'

export class RecurringEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly title: string,
    public readonly categoryId: string,
    public readonly amount: number,
    public readonly type: TransactionTypeValue,
    public readonly frequency: RecurringFrequencyValue,
    public readonly nextDate: string,
    public readonly enabled: boolean
  ) {}
}
