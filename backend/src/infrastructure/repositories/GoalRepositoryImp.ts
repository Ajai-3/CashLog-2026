import { injectable } from 'inversify'
import type { IGoalRepository } from '../../domain/interfaces/repositories/IGoalRepository.js'
import type { CreateGoalData } from '../../domain/interfaces/repositories/IGoalRepository.js'
import type { GoalEntity } from '../../domain/entities/Goal.entity.js'
import { GoalModel } from '../database/models/goal.model.js'
import type { IGoalDocument } from '../database/models/goal.model.js'
import { GoalMapper } from '../database/mappers/goal.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

@injectable()
export class GoalRepositoryImp
  extends BaseUserScopedRepositoryImp<GoalEntity, CreateGoalData, IGoalDocument>
  implements IGoalRepository
{
  constructor() {
    super(GoalModel)
  }

  protected _toEntity(doc: IGoalDocument): GoalEntity {
    return GoalMapper.toEntity(doc)
  }

  async updateAmount(userId: string, id: string, currentAmount: number): Promise<GoalEntity | null> {
    const lean = await GoalModel.findOneAndUpdate(
      { _id: id, userId },
      { currentAmount },
      { new: true }
    ).lean()
    return lean ? GoalMapper.toEntity(lean) : null
  }
}
