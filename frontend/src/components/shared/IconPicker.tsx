import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getLucideIcon } from '@/lib/icons'
import { countLucideIconMatches, searchLucideIcons } from '@/lib/lucide-icon-catalog'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'

interface IconPickerProps {
  value: string
  onChange: (iconName: string) => void
  /** Curated icons shown when not searching */
  icons: readonly string[]
  defaultIcon: string
  columns?: number
  searchPlaceholder?: string
  suggestedLabel?: string
}

function IconGrid({
  iconNames,
  selected,
  onSelect,
  columns,
}: {
  iconNames: string[]
  selected: string
  onSelect: (name: string) => void
  columns: number
}) {
  if (iconNames.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">No icons match your search</p>
    )
  }

  return (
    <div
      className="grid gap-1.5"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {iconNames.map((iconName) => {
        const Icon = getLucideIcon(iconName)
        const isActive = iconName === selected
        return (
          <button
            key={iconName}
            type="button"
            title={iconName}
            onClick={() => onSelect(iconName)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 rounded-md border p-2 transition-colors',
              isActive
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-transparent hover:border-border hover:bg-muted/50'
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="max-w-full truncate text-[9px] leading-tight">{iconName}</span>
          </button>
        )
      })}
    </div>
  )
}

export function IconPicker({
  value,
  onChange,
  icons,
  defaultIcon,
  columns = 5,
  searchPlaceholder = 'Search all Lucide icons…',
  suggestedLabel = 'Suggested',
}: IconPickerProps) {
  const [query, setQuery] = useState('')
  const selected = value?.trim() || defaultIcon
  const SelectedIcon = getLucideIcon(selected, getLucideIcon(defaultIcon))

  const isSearching = query.trim().length > 0

  const searchResults = useMemo(
    () => (isSearching ? searchLucideIcons(query) : []),
    [query, isSearching]
  )

  const totalMatches = useMemo(
    () => (isSearching ? countLucideIconMatches(query) : 0),
    [query, isSearching]
  )

  const suggestedIcons = useMemo(() => {
    const list = [...icons]
    if (selected && !list.includes(selected)) list.unshift(selected)
    return list
  }, [icons, selected])

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-sm">
        <SelectedIcon className="h-5 w-5 shrink-0 text-primary" />
        <span className="text-muted-foreground">Selected:</span>
        <span className="truncate font-medium">{selected}</span>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          className="h-9 pl-9 pr-9"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <ScrollArea className="h-52 rounded-lg border">
        <div className="p-2">
          {isSearching ? (
            <>
              <p className="mb-2 px-1 text-xs text-muted-foreground">
                {totalMatches === 0
                  ? 'No matches'
                  : totalMatches > searchResults.length
                    ? `Showing ${searchResults.length} of ${totalMatches} icons`
                    : `${totalMatches} icon${totalMatches === 1 ? '' : 's'} found`}
              </p>
              <IconGrid
                iconNames={searchResults}
                selected={selected}
                onSelect={onChange}
                columns={columns}
              />
            </>
          ) : (
            <>
              <p className="mb-2 px-1 text-xs font-medium text-muted-foreground">{suggestedLabel}</p>
              <IconGrid
                iconNames={suggestedIcons}
                selected={selected}
                onSelect={onChange}
                columns={columns}
              />
              <p className="mt-3 px-1 text-[11px] text-muted-foreground">
                Type above to search 1,700+ Lucide icons
              </p>
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
