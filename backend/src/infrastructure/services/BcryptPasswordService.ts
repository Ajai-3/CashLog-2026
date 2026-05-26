import bcrypt from 'bcryptjs'
import { injectable } from 'inversify'
import type { IPasswordService } from '../../domain/interfaces/services/IPasswordService.js'

@injectable()
export class BcryptPasswordService implements IPasswordService {
  async hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, 10)
  }

  async compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash)
  }
}
