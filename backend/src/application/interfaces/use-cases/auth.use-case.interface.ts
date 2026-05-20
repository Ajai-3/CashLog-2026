import type { IUseCase } from '../../../domain/interfaces/IUseCase.js'
import type {
  AuthResponseDto,
  LoginDto,
  RegisterDto,
  UpdateEmailDto,
  UpdateNameDto,
  UpdatePasswordDto,
  DeleteAccountDto,
  UserIdDto,
} from '../../dtos/auth.dto.js'
import type { UserPublicEntity } from '../../../domain/entities/User.entity.js'

export interface IRegisterUseCase extends IUseCase<RegisterDto, AuthResponseDto> {}
export interface ILoginUseCase extends IUseCase<LoginDto, AuthResponseDto> {}
export interface IGetCurrentUserUseCase extends IUseCase<UserIdDto, UserPublicEntity> {}
export interface IUpdateNameUseCase extends IUseCase<UpdateNameDto, UserPublicEntity> {}
export interface IUpdateEmailUseCase extends IUseCase<UpdateEmailDto, UserPublicEntity> {}
export interface IUpdatePasswordUseCase extends IUseCase<UpdatePasswordDto, void> {}
export interface IDeleteAccountUseCase extends IUseCase<DeleteAccountDto, void> {}
