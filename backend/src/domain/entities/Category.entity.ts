import type { CategoryTypeValue } from '../types/category-type.const.js'

export class CategoryEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly name: string,
    public readonly type: CategoryTypeValue,
    public readonly color: string,
    public readonly icon: string
  ) {}
}
