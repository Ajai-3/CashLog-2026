import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import type { IPasswordService } from '../../../domain/interfaces/services/IPasswordService.js'
import { BadRequestError } from '../../../domain/errors/BadRequestError.js'
import { UnauthorizedError } from '../../../domain/errors/UnauthorizedError.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { UpdatePasswordDto } from '../../dtos/auth.dto.js'
import type { IUpdatePasswordUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'

@injectable()
export class UpdatePasswordUseCase implements IUpdatePasswordUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository,
    @inject(TYPES.IPasswordService) private readonly _passwordService: IPasswordService
  ) {}

  async execute(input: UpdatePasswordDto): Promise<void> {
    if (input.newPassword.length < 6) {
      throw new BadRequestError('Password must be at least 6 characters')
    }
    const user = await this._userRepository.findById(input.userId)
    if (!user) throw new NotFoundError('User not found')

    const valid = await this._passwordService.compare(input.currentPassword, user.passwordHash)
    if (!valid) throw new UnauthorizedError('Current password is incorrect')

    const passwordHash = await this._passwordService.hash(input.newPassword)
    await this._userRepository.update(input.userId, { passwordHash })
  }
}
