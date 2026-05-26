import jwt, { type SignOptions } from 'jsonwebtoken'
import { injectable } from 'inversify'
import type { IJwtService, JwtPayload } from '../../domain/interfaces/services/IJwtService.js'
import { UnauthorizedError } from '../../domain/errors/UnauthorizedError.js'

@injectable()
export class JwtService implements IJwtService {
  private readonly secret = process.env.JWT_SECRET ?? 'cashlog-dev-secret'
  private readonly expiresIn = process.env.JWT_EXPIRES_IN ?? '7d'

  sign(payload: JwtPayload): string {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn } as SignOptions)
  }

  verify(token: string): JwtPayload {
    try {
      return jwt.verify(token, this.secret) as JwtPayload
    } catch {
      throw new UnauthorizedError('Invalid or expired token')
    }
  }
}
