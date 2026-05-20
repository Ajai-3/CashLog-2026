import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IUserRepository } from '../../../domain/interfaces/repositories/IUserRepository.js'
import type { IPasswordService } from '../../../domain/interfaces/services/IPasswordService.js'
import type { IJwtService } from '../../../domain/interfaces/services/IJwtService.js'
import type { IUserSeedService } from '../../../domain/interfaces/services/IUserSeedService.js'
import { NotificationRepositoryImp } from '../../../infrastructure/repositories/NotificationRepositoryImp.js'
import { ConflictError } from '../../../domain/errors/ConflictError.js'
import { BadRequestError } from '../../../domain/errors/BadRequestError.js'
import type { RegisterDto, AuthResponseDto } from '../../dtos/auth.dto.js'
import type { IRegisterUseCase } from '../../interfaces/use-cases/auth.use-case.interface.js'
import { UserMapper } from '../../mappers/UserMapper.js'

@injectable()
export class RegisterUseCase implements IRegisterUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private readonly _userRepository: IUserRepository,
    @inject(TYPES.IPasswordService) private readonly _passwordService: IPasswordService,
    @inject(TYPES.IJwtService) private readonly _jwtService: IJwtService,
    @inject(TYPES.IUserSeedService) private readonly _userSeedService: IUserSeedService
  ) {}

  async execute(input: RegisterDto): Promise<AuthResponseDto> {
    if (!input.name?.trim() || !input.email?.trim() || !input.password) {
      throw new BadRequestError('Name, email, and password are required')
    }
    const email = input.email.toLowerCase().trim()
    const existing = await this._userRepository.findByEmail(email)
    if (existing) throw new ConflictError('Email already registered')

    const passwordHash = await this._passwordService.hash(input.password)
    const user = await this._userRepository.create({
      name: input.name.trim(),
      email,
      passwordHash,
    })

    await this._userSeedService.seedForUser(user.id)

    const notifications = new NotificationRepositoryImp()
    await notifications.create(
      user.id,
      'Welcome to CashLog',
      'Your account is ready. Start by adding your first transaction.',
      'info'
    )

    const token = this._jwtService.sign({ userId: user.id, email: user.email })
    return { user: UserMapper.toPublic(user), token }
  }
}
