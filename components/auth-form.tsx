'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Field } from '@/components/address-manager'

export function AuthForm({
  mode,
  redirectTo,
  available,
}: {
  mode: 'sign-in' | 'sign-up'
  redirectTo: string
  available: boolean
}) {
  const router = useRouter()
  const isSignUp = mode === 'sign-up'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (isSignUp && name.trim().length < 2) return setError('Please enter your full name.')
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    setLoading(true)

    const { error } = isSignUp
      ? await authClient.signUp.email({ email: email.trim(), password, name: name.trim() })
      : await authClient.signIn.email({ email: email.trim(), password })

    setLoading(false)
    if (error) {
      console.error('Auth error:', error)
      setError(
        isSignUp
          ? 'We could not create your account. Please check your details or try signing in.'
          : 'Incorrect email or password. Please try again.',
      )
      return
    }
    router.push(redirectTo)
    router.refresh()
  }

  const otherHref = `${isSignUp ? '/sign-in' : '/sign-up'}${redirectTo !== '/' ? `?redirect=${encodeURIComponent(redirectTo)}` : ''}`

  return (
    <main className="mx-auto flex max-w-5xl px-4 py-10 md:py-16">
      <div className="grid w-full overflow-hidden rounded-2xl border bg-card md:grid-cols-2">
        <div className="relative hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?w=900&q=75&auto=format&fit=crop"
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary/90 to-transparent p-8 text-primary-foreground">
            <p className="font-serif text-2xl font-semibold text-balance">
              {isSignUp ? 'Join FurnishFusion and furnish your dream home.' : 'Welcome back to FurnishFusion.'}
            </p>
            <p className="mt-2 text-sm text-primary-foreground/80">Track orders, save your wishlist and check out faster.</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <div className="flex flex-col gap-1">
            <h1 className="font-serif text-3xl font-bold">{isSignUp ? 'Create your account' : 'Login'}</h1>
            <p className="text-sm text-muted-foreground">
              {isSignUp ? 'Sign up with your email in seconds.' : 'Sign in with your email and password.'}
            </p>
          </div>

          {!available && (
            <p className="rounded-lg bg-secondary p-3 text-sm text-secondary-foreground" role="status">
              Accounts are being set up and will be available soon. You can still browse and check out as a guest.
            </p>
          )}

          <fieldset disabled={!available} className="contents">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {isSignUp && <Field id="name" label="Full name" value={name} onChange={setName} autoComplete="name" required />}
            <Field id="email" label="Email address" type="email" value={email} onChange={setEmail} autoComplete="email" required />
            <Field
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              minLength={8}
              required
            />
            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="h-12 rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
            >
              {loading ? 'Please wait…' : isSignUp ? 'Create account' : 'Login'}
            </button>
          </form>
          </fieldset>

          <p className="text-center text-sm text-muted-foreground">
            {isSignUp ? 'Already have an account? ' : 'New to FurnishFusion? '}
            <Link href={otherHref} className="font-semibold text-foreground underline underline-offset-4">
              {isSignUp ? 'Login' : 'Create an account'}
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
