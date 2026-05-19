export type EditChangeRecord = Record<string, { from: string; to: string }>

export class EditLogEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly entityType: string,
    public readonly entityId: string,
    public readonly entityLabel: string,
    public readonly changes: EditChangeRecord,
    public readonly createdAt: string
  ) {}
}
