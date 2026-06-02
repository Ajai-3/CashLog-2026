import { icons } from 'lucide-react'

/** All Lucide icon component names (1711+), sorted A–Z */
export const ALL_LUCIDE_ICON_NAMES = Object.keys(icons).sort()

const nameSet = new Set(ALL_LUCIDE_ICON_NAMES)

export function isValidLucideIconName(name: string | undefined | null): boolean {
  const key = name?.trim()
  if (!key) return false
  return nameSet.has(key)
}

export function searchLucideIcons(query: string, limit = 96): string[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const matches: string[] = []
  for (const name of ALL_LUCIDE_ICON_NAMES) {
    if (name.toLowerCase().includes(q)) {
      matches.push(name)
      if (matches.length >= limit) break
    }
  }
  return matches
}

export function countLucideIconMatches(query: string): number {
  const q = query.trim().toLowerCase()
  if (!q) return 0
  let count = 0
  for (const name of ALL_LUCIDE_ICON_NAMES) {
    if (name.toLowerCase().includes(q)) count++
  }
  return count
}
