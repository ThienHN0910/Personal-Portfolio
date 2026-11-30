import type { AboutData, BlogPost, HomeData, Project } from '@/types'

interface BootstrapPayload {
  home?: HomeData | null
  about?: AboutData | null
  projects?: Project[]
  posts?: BlogPost[]
  activeProject?: Project | null
  activePost?: BlogPost | null
}

let cachedPayload: BootstrapPayload | null | undefined

function readBootstrapPayload(): BootstrapPayload | null {
  if (cachedPayload !== undefined) return cachedPayload
  if (typeof document === 'undefined') {
    cachedPayload = null
    return null
  }

  const el = document.getElementById('__PORTFOLIO_BOOTSTRAP__')
  if (!el || !el.textContent) {
    cachedPayload = null
    return null
  }

  try {
    cachedPayload = JSON.parse(el.textContent) as BootstrapPayload
  } catch {
    cachedPayload = null
  }

  return cachedPayload
}

export function getBootstrappedHome(): HomeData | null {
  return readBootstrapPayload()?.home ?? null
}

export function getBootstrappedAbout(): AboutData | null {
  return readBootstrapPayload()?.about ?? null
}

export function getBootstrappedProjects(): Project[] {
  const list = readBootstrapPayload()?.projects
  return Array.isArray(list) ? list : []
}

export function getBootstrappedPosts(): BlogPost[] {
  const list = readBootstrapPayload()?.posts
  return Array.isArray(list) ? list : []
}

export function getBootstrappedProjectBySlug(idOrSlug: string): Project | null {
  const payload = readBootstrapPayload()
  if (!payload || !idOrSlug) return null

  const active = payload.activeProject
  if (active && (active.slug === idOrSlug || active._id === idOrSlug)) {
    return active
  }

  return null
}

export function getBootstrappedPostBySlug(idOrSlug: string): BlogPost | null {
  const payload = readBootstrapPayload()
  if (!payload || !idOrSlug) return null

  const active = payload.activePost
  if (active && (active.slug === idOrSlug || active._id === idOrSlug)) {
    return active
  }

  return null
}
