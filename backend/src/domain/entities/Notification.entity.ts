export class NotificationEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly title: string,
    public readonly message: string,
    public readonly severity: string,
    public readonly read: boolean,
    public readonly createdAt: string
  ) {}
}
