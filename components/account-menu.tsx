'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LogOut, User } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

export function AccountMenu() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()

  if (isPending) return <span className="h-5 w-16" aria-hidden="true" />

  if (!session?.user) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <Link href="/sign-in" className="flex items-center gap-1 hover:text-gold">
          <User className="size-5" aria-hidden="true" />
          <span>Login</span>
        </Link>
        <Link
          href="/sign-up"
          className="hidden rounded-lg bg-gold px-3 py-1.5 font-semibold text-gold-foreground hover:brightness-95 sm:inline-block"
        >
          Sign up
        </Link>
      </div>
    )
  }

  const firstName = session.user.name.split(' ')[0]

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="flex items-center gap-1" title={session.user.email}>
        <User className="size-5 text-gold" aria-hidden="true" />
        <span className="hidden max-w-24 truncate sm:inline">Hi, {firstName}</span>
      </span>
      <button
        type="button"
        onClick={async () => {
          await authClient.signOut()
          router.push('/')
          router.refresh()
        }}
        className="flex items-center gap-1 hover:text-gold"
        aria-label="Log out"
      >
        <LogOut className="size-5" aria-hidden="true" />
        <span className="hidden lg:inline">Logout</span>
      </button>
    </div>
  )
}
