import 'server-only'

export const isAuthConfigured = () => Boolean(process.env.BETTER_AUTH_SECRET && process.env.DATABASE_URL)
