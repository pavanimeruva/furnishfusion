export function safeRedirect(value: string | string[] | undefined | null, fallback = '/') {
  const target = Array.isArray(value) ? value[0] : value
  if (!target || !target.startsWith('/') || target.startsWith('//') || target.startsWith('/\\')) return fallback
  return target
}
