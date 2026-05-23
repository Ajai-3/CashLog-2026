import { CategoryEntity } from '../../../domain/entities/Category.entity.js'
import type { CategoryTypeValue } from '../../../domain/types/category-type.const.js'
import type { ICategoryDocument } from '../models/category.model.js'

type CategoryLean = Pick<
  ICategoryDocument,
  '_id' | 'userId' | 'name' | 'type' | 'color' | 'icon' | 'customId'
>

export class CategoryMapper {
  static toEntity(doc: CategoryLean): CategoryEntity {
    return new CategoryEntity(
      doc.customId ?? doc._id.toString(),
      doc.userId,
      doc.name,
      doc.type as CategoryTypeValue,
      doc.color,
      doc.icon?.trim() || 'Tag'
    )
  }
}
