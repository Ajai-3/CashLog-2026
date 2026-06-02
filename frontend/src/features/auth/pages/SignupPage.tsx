import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthLayout } from '../components/AuthLayout'
import { useAuthForm } from '../hooks/useAuthForm'
import { signupSchema, type SignupFormValues } from '../validation/signup.schema'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { PasswordInput } from '@/components/ui/password-input'
import { FormCheckbox } from '@/components/ui/form-checkbox'
import { FormFieldError } from '@/components/shared/FormFieldError'
import { APP_PATHS } from '@/constants/app-routes'

export function SignupPage() {
  const { loading, error, handleSignup } = useAuthForm()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { terms: false },
  })

  return (
    <AuthLayout>
      <Card>
        <CardHeader>
          <CardTitle>Create Account</CardTitle>
          <CardDescription>Start tracking your finances today</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit((d) => handleSignup(d.name, d.email, d.password))}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" {...register('name')} />
              <FormFieldError message={errors.name?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register('email')} />
              <FormFieldError message={errors.email?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <PasswordInput id="password" {...register('password')} />
              <FormFieldError message={errors.password?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <PasswordInput id="confirmPassword" {...register('confirmPassword')} />
              <FormFieldError message={errors.confirmPassword?.message} />
            </div>
            <FormCheckbox
              control={control}
              name="terms"
              label="I agree to the terms and conditions"
            />
            <FormFieldError message={errors.terms?.message} />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to={APP_PATHS.Login} className="text-primary hover:underline">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
