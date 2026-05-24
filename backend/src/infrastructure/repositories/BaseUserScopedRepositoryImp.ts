import type { Model, Types } from 'mongoose'
import type { IUserScopedRepository } from '../../domain/interfaces/repositories/IGenericRepository.js'

export abstract class BaseUserScopedRepositoryImp<
  TEntity,
  TCreate extends { userId: string },
  TLean extends { _id: Types.ObjectId; userId: string },
> implements IUserScopedRepository<TEntity, TCreate> {
  constructor(protected readonly _model: Model<TLean>) {}

  protected abstract _toEntity(doc: TLean): TEntity

  async findByUserId(userId: string): Promise<TEntity[]> {
    const docs = await this._model.find({ userId }).sort({ createdAt: -1 }).lean<TLean[]>()
    return docs.map((doc) => this._toEntity(doc))
  }

  async create(data: TCreate): Promise<TEntity> {
    const doc = await this._model.create(data as never)
    const lean = await this._model.findById(doc._id).lean<TLean>()
    if (!lean) throw new Error('Failed to load created document')
    return this._toEntity(lean)
  }

  async delete(userId: string, id: string): Promise<boolean> {
    const result = await this._model.deleteOne({ _id: id, userId })
    return (result.deletedCount ?? 0) > 0
  }

  async findById(userId: string, id: string): Promise<TEntity | null> {
    const doc = await this._model.findOne({ _id: id, userId } as never).lean<TLean>()
    return doc ? this._toEntity(doc) : null
  }

  async update(
    userId: string,
    id: string,
    patch: Partial<Omit<TCreate, 'userId'>>
  ): Promise<TEntity | null> {
    const doc = await this._model
      .findOneAndUpdate({ _id: id, userId } as never, { $set: patch } as never, { new: true })
      .lean<TLean>()
    return doc ? this._toEntity(doc) : null
  }
}
