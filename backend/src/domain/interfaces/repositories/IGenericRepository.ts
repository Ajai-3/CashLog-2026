/** Open for extension: specialized repositories extend this contract. */
export interface IUserScopedRepository<TEntity, TCreate extends { userId: string }> {
  findByUserId(userId: string): Promise<TEntity[]>
  findById(userId: string, id: string): Promise<TEntity | null>
  create(data: TCreate): Promise<TEntity>
  update(
    userId: string,
    id: string,
    patch: Partial<Omit<TCreate, 'userId'>>
  ): Promise<TEntity | null>
  delete(userId: string, id: string): Promise<boolean>
}
