export class GoalEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly title: string,
    public readonly targetAmount: number,
    public readonly currentAmount: number,
    public readonly targetDate: string
  ) {}
}
