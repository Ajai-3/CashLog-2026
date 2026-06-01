import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Wallet, ChevronRight, PanelLeftClose, PanelLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useLogoutConfirm } from '@/hooks/useDeleteConfirm'
import { APP_PATHS } from '@/constants/app-routes'
import { topNavItems, navGroups, bottomNavItems } from '@/components/layout/nav-config'
import { SidebarNavGroup } from '@/components/layout/SidebarNavGroup'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex flex-row flex-nowrap items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
    isActive
      ? 'bg-primary/15 text-primary shadow-sm'
      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
  )

const iconOnlyClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex h-10 w-10 flex-row items-center justify-center rounded-lg transition-colors',
    isActive
      ? 'bg-primary/15 text-primary'
      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
  )

const SIDEBAR_COLLAPSED_KEY = 'cashlog-sidebar-collapsed'

export function AppSidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const confirmLogout = useLogoutConfirm()
  const [narrow, setNarrow] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1'
    } catch {
      return false
    }
  })

  const toggleNarrow = () => {
    setNarrow((v) => {
      const next = !v
      try {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? '1' : '0')
      } catch {
        /* ignore */
      }
      return next
    })
  }

  const handleLogout = () => {
    confirmLogout(() => {
      logout()
      navigate(APP_PATHS.Login)
    })
  }

  return (
    <aside
      className={cn(
        'hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 md:flex',
        narrow ? 'w-[72px]' : 'w-[260px]'
      )}
    >
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-sidebar-border',
          narrow ? 'flex-col justify-center gap-1 px-2 py-2' : 'gap-2 px-3'
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/25">
          <Wallet className="h-4 w-4 text-primary-foreground" />
        </div>
        {!narrow && (
          <div className="min-w-0 flex-1">
            <span className="text-base font-bold tracking-tight">CashLog</span>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Finance</p>
          </div>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 text-muted-foreground"
          onClick={toggleNarrow}
          title={narrow ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {narrow ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-3">
        <nav className="space-y-1">
          {topNavItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              title={label}
              className={narrow ? iconOnlyClass : navLinkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!narrow && <span className="truncate">{label}</span>}
            </NavLink>
          ))}

          <div className={cn('space-y-1', !narrow && 'pt-2')}>
            {navGroups.map((group) => (
              <SidebarNavGroup key={group.id} group={group} collapsed={narrow} />
            ))}
          </div>

          <div
            className={cn(
              'mt-2 space-y-1 border-t border-sidebar-border/60 pt-2',
              narrow && 'flex flex-col items-center'
            )}
          >
            {bottomNavItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                title={label}
                className={narrow ? iconOnlyClass : navLinkClass}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!narrow && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
          </div>
        </nav>
      </ScrollArea>

      <div className="shrink-0 border-t border-sidebar-border p-2">
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                'flex w-full flex-row items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-sidebar-accent focus:outline-none focus:ring-2 focus:ring-ring',
                narrow && 'h-10 w-10 justify-center p-0'
              )}
              title={user?.name}
            >
              <Avatar className={cn('shrink-0', narrow ? 'h-8 w-8' : 'h-9 w-9')}>
                <AvatarFallback className="bg-primary/20 text-sm text-primary">
                  {user?.name?.charAt(0) ?? 'U'}
                </AvatarFallback>
              </Avatar>
              {!narrow && (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{user?.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuItem onSelect={() => navigate(APP_PATHS.Settings)}>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onSelect={handleLogout}
            >
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}
