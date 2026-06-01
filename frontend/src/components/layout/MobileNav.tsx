import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  topNavItems,
  navGroups,
  bottomNavItems,
  groupContainsPath,
} from '@/components/layout/nav-config'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium',
    isActive ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted'
  )

const childLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex min-h-10 items-center gap-3 rounded-lg py-2 pl-9 pr-3 text-sm',
    isActive ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted'
  )

function MobileNavGroup({
  group,
  onNavigate,
}: {
  group: (typeof navGroups)[number]
  onNavigate: () => void
}) {
  const { pathname } = useLocation()
  const isActiveGroup = groupContainsPath(group, pathname)
  const [open, setOpen] = useState(group.defaultOpen ?? isActiveGroup)
  const Icon = group.icon

  useEffect(() => {
    if (isActiveGroup) setOpen(true)
  }, [isActiveGroup])

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger
        type="button"
        className="flex w-full min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
      >
        <Icon className="h-4 w-4" />
        <span className="flex-1 text-left">{group.label}</span>
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-0.5 pb-1" onClick={onNavigate}>
        {group.items.map((item) => (
          <NavLink key={item.to} to={item.to} className={childLinkClass}>
            <item.icon className="h-3.5 w-3.5" />
            {item.label}
          </NavLink>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex items-center border-b border-border px-4 py-2 md:hidden">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>
      <span className="ml-3 font-semibold">CashLog</span>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="left-0 top-0 h-full max-w-[300px] translate-x-0 translate-y-0 rounded-none border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-[300px]">
          <DialogHeader>
            <DialogTitle>Menu</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[calc(100vh-8rem)] pr-3">
            <nav className="space-y-1 pt-2" onClick={() => setOpen(false)}>
              {topNavItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={navLinkClass}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}
              {navGroups.map((group) => (
                <MobileNavGroup key={group.id} group={group} onNavigate={() => setOpen(false)} />
              ))}
              <div className="my-2 border-t border-border" />
              {bottomNavItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={navLinkClass}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  )
}
