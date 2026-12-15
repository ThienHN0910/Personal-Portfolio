const VERCEL_PREVIEW_HOST_REGEX = /^(?:thienhn0910|personal-portfolio)(?:-[a-z0-9-]+)?\.vercel\.app$/i

export function isAllowedOrigin(origin: string, allowlist: string[]): boolean {
  const cleanOrigin = origin.trim().replace(/\/$/, '')
  if (!cleanOrigin) return false

  try {
    const parsed = new URL(cleanOrigin)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false
    }

    if (allowlist.includes(parsed.origin)) {
      return true
    }

    const hostname = parsed.hostname.toLowerCase()
    if (hostname === 'thienhn.io.vn' || hostname.endsWith('.thienhn.io.vn')) {
      return true
    }

    if (parsed.protocol === 'https:' && VERCEL_PREVIEW_HOST_REGEX.test(hostname)) {
      return true
    }

    return false
  } catch {
    return false
  }
}
