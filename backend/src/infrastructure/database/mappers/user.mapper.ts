import { UserEntity, UserPublicEntity } from '../../../domain/entities/User.entity.js'
import type { IUserDocument } from '../models/user.model.js'

export class UserMapper {
  static toEntity(doc: IUserDocument | { _id: { toString(): string }; name: string; email: string; passwordHash: string; createdAt: Date; updatedAt: Date }): UserEntity {
    return new UserEntity(
      doc._id.toString(),
      doc.name,
      doc.email,
      doc.passwordHash,
      doc.createdAt,
      doc.updatedAt
    )
  }

  static toPublic(doc: { _id: { toString(): string }; name: string; email: string }): UserPublicEntity {
    return new UserPublicEntity(doc._id.toString(), doc.name, doc.email)
  }
}
