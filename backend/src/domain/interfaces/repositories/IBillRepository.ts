import type { BillEntity } from '../../entities/Bill.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateBillData = Omit<BillEntity, 'id'>

export interface IBillRepository extends IUserScopedRepository<BillEntity, CreateBillData> {}
