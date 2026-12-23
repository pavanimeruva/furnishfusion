import { toNextJsHandler } from 'better-auth/next-js'
import { isAuthConfigured } from '@/lib/auth-config'

const unavailable = () => Response.json({ error: 'Authentication is not configured' }, { status: 503 })

async function handler() {
  const { auth } = await import('@/lib/auth')
  return toNextJsHandler(auth)
}

export async function GET(request: Request) {
  if (!isAuthConfigured()) return unavailable()
  return (await handler()).GET(request)
}

export async function POST(request: Request) {
  if (!isAuthConfigured()) return unavailable()
  return (await handler()).POST(request)
}
