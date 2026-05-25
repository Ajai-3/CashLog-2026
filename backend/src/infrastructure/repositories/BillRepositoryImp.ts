import { injectable } from 'inversify'
import type { IBillRepository } from '../../domain/interfaces/repositories/IBillRepository.js'
import type { CreateBillData } from '../../domain/interfaces/repositories/IBillRepository.js'
import type { BillEntity } from '../../domain/entities/Bill.entity.js'
import { BillModel } from '../database/models/bill.model.js'
import type { IBillDocument } from '../database/models/bill.model.js'
import { BillMapper } from '../database/mappers/bill.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

@injectable()
export class BillRepositoryImp
  extends BaseUserScopedRepositoryImp<BillEntity, CreateBillData, IBillDocument>
  implements IBillRepository
{
  constructor() {
    super(BillModel)
  }

  protected _toEntity(doc: IBillDocument): BillEntity {
    return BillMapper.toEntity(doc)
  }
}
