import { injectable } from 'inversify'
import type { ILoanRepository } from '../../domain/interfaces/repositories/ILoanRepository.js'
import type { CreateLoanData } from '../../domain/interfaces/repositories/ILoanRepository.js'
import type { LoanEntity } from '../../domain/entities/Loan.entity.js'
import { LoanModel } from '../database/models/loan.model.js'
import type { ILoanDocument } from '../database/models/loan.model.js'
import { LoanMapper } from '../database/mappers/loan.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

@injectable()
export class LoanRepositoryImp
  extends BaseUserScopedRepositoryImp<LoanEntity, CreateLoanData, ILoanDocument>
  implements ILoanRepository
{
  constructor() {
    super(LoanModel)
  }

  protected _toEntity(doc: ILoanDocument): LoanEntity {
    return LoanMapper.toEntity(doc)
  }
}
