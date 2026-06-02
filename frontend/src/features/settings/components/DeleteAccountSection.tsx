import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, FileSpreadsheet, FileText, Trash2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { PasswordInput } from '@/components/ui/password-input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { downloadAccountBackup, type BackupFormat } from '@/lib/export/accountBackup'
import { APP_PATHS } from '@/constants/app-routes'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const FORMAT_OPTIONS: { value: BackupFormat; label: string; icon: typeof FileText }[] = [
  { value: 'xlsx', label: 'Excel (.xlsx)', icon: FileSpreadsheet },
  { value: 'pdf', label: 'PDF', icon: FileText },
]

export function DeleteAccountSection() {
  const { user, deleteAccount } = useAuth()
  const { transactions, getCategoryById } = useFinance()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [format, setFormat] = useState<BackupFormat>('xlsx')
  const [busy, setBusy] = useState(false)

  const resetDialog = () => {
    setPassword('')
    setFormat('xlsx')
    setOpen(false)
  }

  const handleDelete = async () => {
    if (!password.trim()) {
      toast.error('Enter your password to confirm')
      return
    }
    setBusy(true)
    try {
      await downloadAccountBackup(
        format,
        transactions,
        (id) => getCategoryById(id)?.name ?? id,
        user?.name
      )
      toast.success('Backup downloaded')

      const ok = await deleteAccount(password)
      if (!ok) {
        toast.error('Incorrect password — your data was not deleted')
        return
      }

      toast.success('Account deleted')
      resetDialog()
      navigate(APP_PATHS.Login, { replace: true })
    } catch {
      toast.error('Could not complete account deletion')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Card className="glass-card border-destructive/30">
        <CardHeader className="border-b border-destructive/20 pb-4">
          <CardTitle className="flex items-center gap-2 text-base text-destructive">
            <AlertTriangle className="h-4 w-4" />
            Delete account & all data
          </CardTitle>
          <CardDescription>
            Permanently removes your account, transactions, categories, bills, goals, loans, and
            budgets from the server. This cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            <li>You must confirm your password</li>
            <li>A full backup (PDF or Excel) downloads before deletion</li>
            <li>Data is only deleted after your password is verified</li>
          </ul>
          <Button type="button" variant="destructive" onClick={() => setOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Delete my account
          </Button>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={(v) => !busy && (v ? setOpen(true) : resetDialog())}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-destructive">Delete account permanently?</DialogTitle>
            <p className="text-sm text-muted-foreground">
              Your backup will download first. Then we verify your password and delete everything
              linked to this account.
            </p>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Backup format</Label>
              <div className="grid grid-cols-2 gap-2">
                {FORMAT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={busy}
                    onClick={() => setFormat(opt.value)}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-lg border p-3 text-sm',
                      format === opt.value
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:bg-muted/50'
                    )}
                  >
                    <opt.icon className="h-4 w-4" />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="delete-password">Password</Label>
              <PasswordInput
                id="delete-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your current password"
                disabled={busy}
                autoComplete="current-password"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" disabled={busy} onClick={resetDialog}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" disabled={busy} onClick={handleDelete}>
              {busy ? 'Deleting…' : 'Download backup & delete'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
