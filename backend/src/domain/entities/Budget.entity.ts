export class BudgetLimitEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly categoryId: string,
    public readonly limit: number
  ) {}
}

export class BudgetEntity extends BudgetLimitEntity {
  constructor(
    id: string,
    userId: string,
    categoryId: string,
    limit: number,
    public readonly spent: number
  ) {
    super(id, userId, categoryId, limit)
  }
}

export class BudgetAlertEntity {
  constructor(
    public readonly id: string,
    public readonly message: string,
    public readonly severity: import('../types/budget-alert-severity.const.js').BudgetAlertSeverityValue,
    public readonly categoryId: string
  ) {}
}
