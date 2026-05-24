import { injectable } from 'inversify'
import type { CreateUserData, IUserRepository } from '../../domain/interfaces/repositories/IUserRepository.js'
import { UserEntity, UserPublicEntity } from '../../domain/entities/User.entity.js'
import { UserModel } from '../database/models/user.model.js'
import { UserMapper } from '../database/mappers/user.mapper.js'

@injectable()
export class UserRepositoryImp implements IUserRepository {
  async findByEmail(email: string): Promise<UserEntity | null> {
    const doc = await UserModel.findOne({ email: email.toLowerCase() }).lean()
    return doc ? UserMapper.toEntity(doc) : null
  }

  async findById(id: string): Promise<UserEntity | null> {
    const doc = await UserModel.findById(id).lean()
    return doc ? UserMapper.toEntity(doc) : null
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const doc = await UserModel.create(data)
    const lean = await UserModel.findById(doc._id).lean()
    if (!lean) throw new Error('Failed to load created user')
    return UserMapper.toEntity(lean)
  }

  async update(
    id: string,
    data: Partial<Pick<UserEntity, 'name' | 'email' | 'passwordHash'>>
  ): Promise<UserPublicEntity> {
    const doc = await UserModel.findByIdAndUpdate(id, data, { new: true }).lean()
    if (!doc) throw new Error('User not found')
    return UserMapper.toPublic(doc)
  }
}
