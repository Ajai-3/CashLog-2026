export class BillEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly name: string,
    public readonly amount: number,
    public readonly dueDate: string,
    public readonly icon: string
  ) {}
}
