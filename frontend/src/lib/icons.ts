import * as LucideIcons from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Bell, Tag } from 'lucide-react'
import { DEFAULT_BILL_ICON, DEFAULT_CATEGORY_ICON } from '@/constants/lucide-icon-options'
import { isValidLucideIconName } from '@/lib/lucide-icon-catalog'

const iconMap = LucideIcons as unknown as Record<string, LucideIcon>

export function getLucideIcon(name: string | undefined | null, fallback: LucideIcon = Tag): LucideIcon {
  const key = name?.trim()
  if (!key) return fallback
  return iconMap[key] ?? fallback
}

export function getBillIcon(name?: string | null): LucideIcon {
  return getLucideIcon(name, Bell)
}

export function getCategoryIcon(name?: string | null): LucideIcon {
  return getLucideIcon(name, Tag)
}

export function resolveBillIconName(name?: string | null): string {
  const key = name?.trim()
  if (!key) return DEFAULT_BILL_ICON
  return isValidLucideIconName(key) ? key : DEFAULT_BILL_ICON
}

export function resolveCategoryIconName(name?: string | null): string {
  const key = name?.trim()
  if (!key) return DEFAULT_CATEGORY_ICON
  return isValidLucideIconName(key) ? key : DEFAULT_CATEGORY_ICON
}
