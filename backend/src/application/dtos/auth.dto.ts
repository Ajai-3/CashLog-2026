import type { UserPublicEntity } from '../../domain/entities/User.entity.js'

export interface RegisterDto {
  name: string
  email: string
  password: string
}

export interface LoginDto {
  email: string
  password: string
}

export interface AuthResponseDto {
  user: UserPublicEntity
  token: string
}

export interface UpdateNameDto {
  userId: string
  name: string
}

export interface UpdateEmailDto {
  userId: string
  email: string
}

export interface UpdatePasswordDto {
  userId: string
  currentPassword: string
  newPassword: string
}

export interface UserIdDto {
  userId: string
}

export interface DeleteAccountDto {
  userId: string
  password: string
}
