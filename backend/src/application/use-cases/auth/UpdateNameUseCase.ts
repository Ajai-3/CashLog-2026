import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import { BadRequestError } from '../../../domain/errors/BadRequestError.js'
import type { UpdateNameDto } from '../../dtos/auth.dto.js'
import type { IUpdateNameUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'
import type { UserPublicEntity } from '../../../domain/entities/User.entity.js'

@injectable()
export class UpdateNameUseCase implements IUpdateNameUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository
  ) {}

  async execute(input: UpdateNameDto): Promise<UserPublicEntity> {
    if (!input.name?.trim()) throw new BadRequestError('Name is required')
    return this._userRepository.update(input.userId, { name: input.name.trim() })
  }
}
