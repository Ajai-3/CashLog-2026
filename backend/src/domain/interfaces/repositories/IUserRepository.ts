import type { UserEntity, UserPublicEntity } from '../../entities/User.entity.js'

export interface CreateUserData {
  name: string
  email: string
  passwordHash: string
}

export interface IUserRepository {
  findByEmail(email: string): Promise<UserEntity | null>
  findById(id: string): Promise<UserEntity | null>
  create(data: CreateUserData): Promise<UserEntity>
  update(
    id: string,
    data: Partial<Pick<UserEntity, 'name' | 'email' | 'passwordHash'>>
  ): Promise<UserPublicEntity>
}
