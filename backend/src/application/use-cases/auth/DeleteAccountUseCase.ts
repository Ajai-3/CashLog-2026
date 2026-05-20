import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import type { IPasswordService } from '../../../domain/interfaces/services/IPasswordService.js'
import { UserDataDeletionService } from '../../../infrastructure/services/UserDataDeletionService.js'
import { UnauthorizedError } from '../../../domain/errors/UnauthorizedError.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteAccountDto } from '../../dtos/auth.dto.js'
import type { IDeleteAccountUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'

@injectable()
export class DeleteAccountUseCase implements IDeleteAccountUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository,
    @inject(TYPES.IPasswordService) private readonly _passwordService: IPasswordService,
    @inject(TYPES.IUserDataDeletionService)
    private readonly _userDataDeletionService: UserDataDeletionService
  ) {}

  async execute(input: DeleteAccountDto): Promise<void> {
    const user = await this._userRepository.findById(input.userId)
    if (!user) throw new NotFoundError('User not found')

    const valid = await this._passwordService.compare(input.password, user.passwordHash)
    if (!valid) throw new UnauthorizedError('Password is incorrect')

    await this._userDataDeletionService.deleteAllUserData(input.userId)
  }
}
