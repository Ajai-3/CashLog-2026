import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { UserIdDto } from '../../dtos/auth.dto.js'
import type { IGetCurrentUserUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'
import type { UserPublicEntity } from '../../../domain/entities/User.entity.js'
import { UserMapper } from '../../mappers/UserMapper.js'

@injectable()
export class GetCurrentUserUseCase implements IGetCurrentUserUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository
  ) {}

  async execute(input: UserIdDto): Promise<UserPublicEntity> {
    const user = await this._userRepository.findById(input.userId)
    if (!user) throw new NotFoundError('User not found')
    return UserMapper.toPublic(user)
  }
}
