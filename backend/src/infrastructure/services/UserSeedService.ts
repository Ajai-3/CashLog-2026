import { injectable } from 'inversify'
import type { IUserSeedService } from '../../domain/interfaces/services/IUserSeedService.js'
import { CategoryModel } from '../database/models/category.model.js'

const DEFAULT_CATEGORIES = [
  { customId: 'salary', name: 'Salary', type: 'income', color: '#22c55e', icon: 'Wallet' },
  { customId: 'freelance', name: 'Freelance', type: 'income', color: '#3b82f6', icon: 'Briefcase' },
  { customId: 'business', name: 'Business', type: 'income', color: '#8b5cf6', icon: 'Building2' },
  { customId: 'investment', name: 'Investment', type: 'income', color: '#06b6d4', icon: 'TrendingUp' },
  { customId: 'food', name: 'Food', type: 'expense', color: '#f97316', icon: 'Utensils' },
  { customId: 'transport', name: 'Transport', type: 'expense', color: '#3b82f6', icon: 'Car' },
  { customId: 'housing', name: 'Housing', type: 'expense', color: '#8b5cf6', icon: 'Home' },
  { customId: 'entertainment', name: 'Entertainment', type: 'expense', color: '#ec4899', icon: 'Gamepad2' },
  { customId: 'utilities', name: 'Utilities', type: 'expense', color: '#eab308', icon: 'Zap' },
  { customId: 'health', name: 'Health', type: 'expense', color: '#14b8a6', icon: 'Heart' },
  { customId: 'others', name: 'Others', type: 'expense', color: '#6b7280', icon: 'MoreHorizontal' },
]

@injectable()
export class UserSeedService implements IUserSeedService {
  async seedForUser(userId: string): Promise<void> {
    const existing = await CategoryModel.countDocuments({ userId })
    if (existing > 0) return

    await CategoryModel.insertMany(DEFAULT_CATEGORIES.map((c) => ({ ...c, userId })))
  }
}
