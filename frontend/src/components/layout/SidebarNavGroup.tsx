import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { NavGroup } from '@/components/layout/nav-config'
import { groupContainsPath } from '@/components/layout/nav-config'

const childLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex items-center gap-3 rounded-lg py-2 pl-9 pr-3 text-sm font-medium transition-all',
    isActive
      ? 'bg-primary/15 text-primary'
      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
  )

interface SidebarNavGroupProps {
  group: NavGroup
  collapsed?: boolean
}

export function SidebarNavGroup({ group, collapsed = false }: SidebarNavGroupProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isActiveGroup = groupContainsPath(group, pathname)
  const [open, setOpen] = useState(group.defaultOpen ?? isActiveGroup)

  useEffect(() => {
    if (isActiveGroup) setOpen(true)
  }, [isActiveGroup])

  const Icon = group.icon

  if (collapsed) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            title={group.label}
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
              isActiveGroup
                ? 'bg-primary/15 text-primary'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent'
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start" className="w-48">
          <p className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">{group.label}</p>
          {group.items.map((item) => (
            <DropdownMenuItem
              key={item.to}
              className={cn(pathname === item.to && 'bg-primary/10 text-primary')}
              onSelect={() => navigate(item.to)}
            >
              <item.icon className="mr-2 h-4 w-4 opacity-70" />
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger
        type="button"
        className={cn(
          'flex w-full flex-row items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
          isActiveGroup
            ? 'text-primary'
            : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground'
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left">{group.label}</span>
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 opacity-60 transition-transform', open && 'rotate-180')}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-0.5 pt-0.5">
        {group.items.map((item) => (
          <NavLink key={item.to} to={item.to} className={childLinkClass}>
            <item.icon className="h-3.5 w-3.5 shrink-0 opacity-70" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}
