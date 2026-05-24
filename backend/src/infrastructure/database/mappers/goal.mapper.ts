import { GoalEntity } from '../../../domain/entities/Goal.entity.js'
import type { IGoalDocument } from '../models/goal.model.js'

type GoalLean = Pick<
  IGoalDocument,
  '_id' | 'userId' | 'title' | 'targetAmount' | 'currentAmount' | 'targetDate'
>

export class GoalMapper {
  static toEntity(doc: GoalLean): GoalEntity {
    return new GoalEntity(
      doc._id.toString(),
      doc.userId,
      doc.title,
      doc.targetAmount,
      doc.currentAmount,
      doc.targetDate
    )
  }
}
