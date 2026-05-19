import type { GoalEntity } from '../../entities/Goal.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateGoalData = Omit<GoalEntity, 'id'>

export interface IGoalRepository extends IUserScopedRepository<GoalEntity, CreateGoalData> {
  updateAmount(userId: string, id: string, currentAmount: number): Promise<GoalEntity | null>
}
