import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { isAuthConfigured } from '@/lib/auth-config'
import { safeRedirect } from '@/lib/safe-redirect'
import { AuthForm } from '@/components/auth-form'

export const metadata: Metadata = { title: 'Sign Up — FurnishFusion' }

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const redirectTo = safeRedirect((await searchParams).redirect)
  const configured = isAuthConfigured()
  if (configured) {
    const { auth } = await import('@/lib/auth')
    const session = await auth.api.getSession({ headers: await headers() })
    if (session?.user) redirect(redirectTo)
  }
  return <AuthForm mode="sign-up" redirectTo={redirectTo} available={configured} />
}
