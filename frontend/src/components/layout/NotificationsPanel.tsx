import { useNavigate } from 'react-router-dom'
import { Bell, CheckCheck, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useNotifications } from '@/hooks/useNotifications'
import type { DisplayNotification } from '@/hooks/useNotifications'
import { cn } from '@/lib/utils'

const typeStyles: Record<string, string> = {
  alert: 'bg-destructive/15 text-destructive',
  bill: 'bg-amber-500/15 text-amber-400',
  budget: 'bg-orange-500/15 text-orange-400',
  info: 'bg-primary/15 text-primary',
}

export function NotificationsPanel() {
  const navigate = useNavigate()
  const { notifications, unreadCount, markAsRead, markAllRead, clearAll, deleteNotification } =
    useNotifications()

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[360px] p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <p className="font-semibold">Notifications</p>
            <p className="text-xs text-muted-foreground">{unreadCount} unread</p>
          </div>
          <div className="flex gap-1">
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8" onClick={markAllRead} title="Mark all read">
              <CheckCheck className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8" onClick={clearAll} title="Clear stored">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <ScrollArea className="h-[320px]">
          {notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">No notifications</p>
          ) : (
            <div className="p-2">
              {notifications.map((n: DisplayNotification) => (
                <div
                  key={n.id}
                  className={cn(
                    'mb-1 flex gap-1 rounded-lg border border-transparent p-1',
                    !n.read && 'border-primary/20 bg-primary/5'
                  )}
                >
                  <button
                    type="button"
                    className="min-w-0 flex-1 flex-col rounded-md px-2 py-2 text-left hover:bg-accent"
                    onClick={() => {
                      markAsRead(n.id)
                      if (n.href) navigate(n.href)
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          'rounded px-1.5 py-0.5 text-[10px] font-medium uppercase',
                          typeStyles[n.type]
                        )}
                      >
                        {n.type}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{n.time}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.message}</p>
                  </button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    title="Delete"
                    onClick={() => deleteNotification(n.id, n.title, n.fromDb)}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
