import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import { BadRequestError } from '../../../domain/errors/BadRequestError.js'
import { ConflictError } from '../../../domain/errors/ConflictError.js'
import type { UpdateEmailDto } from '../../dtos/auth.dto.js'
import type { IUpdateEmailUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'
import type { UserPublicEntity } from '../../../domain/entities/User.entity.js'

@injectable()
export class UpdateEmailUseCase implements IUpdateEmailUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository
  ) {}

  async execute(input: UpdateEmailDto): Promise<UserPublicEntity> {
    const email = input.email.toLowerCase().trim()
    if (!email) throw new BadRequestError('Email is required')
    const taken = await this._userRepository.findByEmail(email)
    if (taken && taken.id !== input.userId) throw new ConflictError('Email already in use')
    return this._userRepository.update(input.userId, { email })
  }
}
