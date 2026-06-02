import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { KeyRound, Mail, Shield, User } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { PageHeader } from '@/components/shared/PageHeader'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useConfirm } from '@/hooks/useConfirm'
import { cn } from '@/lib/utils'
import { DeleteAccountSection } from '../components/DeleteAccountSection'

const emailSchema = z.object({
  email: z.email(),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6),
    newPassword: z.string().min(6),
    confirmPassword: z.string().min(6),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function SettingsPage() {
  const { user, updateEmail, updatePassword, updateName } = useAuth()
  const { confirm } = useConfirm()
  const [name, setName] = useState(user?.name ?? '')

  const emailForm = useForm({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: user?.email ?? '' },
  })

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  })

  const saveName = () => {
    confirm({
      title: 'Update display name?',
      description: `Your name will be shown as "${name}".`,
      confirmLabel: 'Save',
      onConfirm: () => updateName(name),
    })
  }

  const onEmailSubmit = emailForm.handleSubmit((data) => {
    confirm({
      title: 'Change email address?',
      description: `Your login email will change to ${data.email}. You will use this email next time you sign in.`,
      confirmLabel: 'Update email',
      onConfirm: () => {
        updateEmail(data.email)
        emailForm.reset({ email: data.email })
      },
    })
  })

  const onPasswordSubmit = passwordForm.handleSubmit((data) => {
    confirm({
      title: 'Change password?',
      description: 'Make sure you remember your new password. You will need it to log in.',
      confirmLabel: 'Update password',
      variant: 'destructive',
      onConfirm: async () => {
        const ok = await updatePassword(data.currentPassword, data.newPassword)
        if (ok) passwordForm.reset()
      },
    })
  })

  const initials = user?.name ? initialsFromName(user.name) : '?'

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Profile, sign-in email, password, and account controls"
      />

      <Card className="glass-card overflow-hidden">
        <div className="h-24 bg-gradient-to-br from-primary/25 via-primary/10 to-transparent" />
        <CardContent className="relative px-6 pb-6 pt-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="-mt-10 flex items-end gap-4">
              <div
                className={cn(
                  'flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-background',
                  'bg-primary/15 text-2xl font-bold tracking-tight text-primary shadow-lg shadow-primary/10',
                )}
              >
                {initials}
              </div>
              <div className="pb-1">
                <p className="text-lg font-semibold">{user?.name ?? 'Guest'}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              <Shield className="h-3.5 w-3.5 text-primary" />
              Secured with password · data stored on server
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card">
          <CardHeader className="border-b border-border/60 pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <User className="h-4 w-4 text-primary" />
              Display name
            </CardTitle>
            <CardDescription>Shown in the header and across CashLog</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="h-10" />
            </div>
            <Button type="button" onClick={saveName} className="w-full sm:w-auto">
              Save changes
            </Button>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="border-b border-border/60 pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <Mail className="h-4 w-4 text-primary" />
              Email address
            </CardTitle>
            <CardDescription>Used when you sign in to CashLog</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={onEmailSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" className="h-10" {...emailForm.register('email')} />
              </div>
              <Button type="submit" className="w-full sm:w-auto">
                Update email
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card">
        <CardHeader className="border-b border-border/60 pb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <KeyRound className="h-4 w-4 text-primary" />
            Password
          </CardTitle>
          <CardDescription>At least 6 characters. You will need your current password to change it.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={onPasswordSubmit} className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Current password</Label>
                <Input type="password" className="h-10" {...passwordForm.register('currentPassword')} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>New password</Label>
                <Input type="password" className="h-10" {...passwordForm.register('newPassword')} />
              </div>
              <div className="space-y-2">
                <Label>Confirm new password</Label>
                <Input type="password" className="h-10" {...passwordForm.register('confirmPassword')} />
                {passwordForm.formState.errors.confirmPassword && (
                  <p className="text-xs text-destructive">
                    {passwordForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>
            <div className="lg:col-span-2">
              <Separator className="mb-4" />
              <Button type="submit" variant="destructive">
                Change password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <DeleteAccountSection />
    </div>
  )
}
