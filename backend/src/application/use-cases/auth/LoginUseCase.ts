import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import type { IPasswordService } from '../../../domain/interfaces/services/IPasswordService.js'
import type { IJwtService } from '../../../domain/interfaces/services/IJwtService.js'
import { UnauthorizedError } from '../../../domain/errors/UnauthorizedError.js'
import type { LoginDto, AuthResponseDto } from '../../dtos/auth.dto.js'
import type { ILoginUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'
import { UserMapper } from '../../mappers/UserMapper.js'

@injectable()
export class LoginUseCase implements ILoginUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository,
    @inject(TYPES.IPasswordService) private readonly _passwordService: IPasswordService,
    @inject(TYPES.IJwtService) private readonly _jwtService: IJwtService
  ) {}

  async execute(input: LoginDto): Promise<AuthResponseDto> {
    const email = input.email.toLowerCase().trim()
    const user = await this._userRepository.findByEmail(email)
    if (!user) throw new UnauthorizedError('Invalid email or password')

    const valid = await this._passwordService.compare(input.password, user.passwordHash)
    if (!valid) throw new UnauthorizedError('Invalid email or password')

    const token = this._jwtService.sign({ userId: user.id, email: user.email })
    return { user: UserMapper.toPublic(user), token }
  }
}
