import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ILoanRepository } from '../../../domain/interfaces/repositories/ILoanRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteLoanUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteLoanUseCase implements IDeleteLoanUseCase {
  constructor(
    @inject(TYPES.ILoanRepository) private readonly _loanRepository: ILoanRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._loanRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Loan not found')
  }
}
