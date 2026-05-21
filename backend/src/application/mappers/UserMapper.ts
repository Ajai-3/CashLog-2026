import { UserEntity, UserPublicEntity } from '../../domain/entities/User.entity.js'

export class UserMapper {
  static toPublic(user: UserEntity | UserPublicEntity): UserPublicEntity {
    return new UserPublicEntity(user.id, user.name, user.email)
  }
}
