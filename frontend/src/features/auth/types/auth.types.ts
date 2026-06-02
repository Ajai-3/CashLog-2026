export interface LoginFormValues {
  email: string
  password: string
  remember?: boolean
}

export interface SignupFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
  terms: boolean
}

export interface ForgotPasswordFormValues {
  email: string
}
