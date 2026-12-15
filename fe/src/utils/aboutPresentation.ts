import type { AboutData } from '@/types'

export type AboutLinkItem = {
  label: string
  href: string
}

export type AboutContactItem = {
  label: string
  value: string
  href?: string
}

export const DEFAULT_BRAND_NAME = 'Hồ Ngọc Thiện'
export const DEFAULT_ROLE_TITLE = 'Fresher / Junior Full-Stack Developer'
export const DEFAULT_BRAND_DESCRIPTION =
  'Final-year Software Engineering student at FPT University (graduating Feb 2027), targeting Fresher / Junior Full-Stack Developer roles across .NET 8, Vue 3, TypeScript, Node.js, and Docker.'

const DEFAULT_SOCIAL_LINKS: AboutLinkItem[] = [
  { label: 'Github', href: 'https://github.com/ThienHN0910' },
  { label: 'Linkedin', href: 'https://www.linkedin.com/in/ThienHN0910/' },
  { label: 'Itch', href: 'https://meoleodeo.itch.io/' },
  { label: 'Facebook', href: 'https://www.facebook.com/Meo.leo.deo/' },
]

const DEFAULT_CONTACT_INFO = {
  email: 'contact@thienhn.io.vn',
  location: 'Da Nang, Vietnam',
}

export function getBrandName(about: AboutData | null | undefined): string {
  return about?.name?.trim() || DEFAULT_BRAND_NAME
}

export function getBrandDescription(about: AboutData | null | undefined): string {
  return about?.bio?.trim() || DEFAULT_BRAND_DESCRIPTION
}

export function hasAnyContactInfo(about: AboutData | null | undefined): boolean {
  return Boolean(
    about?.contactInfo?.email
      || about?.contactInfo?.phone
      || about?.contactInfo?.phoneEncoded
      || about?.contactInfo?.location
      || about?.contactInfo?.website,
  )
}

export function hasProtectedPhone(about: AboutData | null | undefined): boolean {
  return Boolean(about?.contactInfo?.phoneEncoded?.trim() || about?.contactInfo?.phone?.trim())
}

export function revealProtectedPhone(about: AboutData | null | undefined): string {
  const encoded = about?.contactInfo?.phoneEncoded?.trim()
  if (encoded) {
    try {
      const decoded = typeof atob === 'function'
        ? atob(encoded)
        : Buffer.from(encoded, 'base64').toString('utf8')
      return decoded.split('').reverse().join('')
    } catch {
      return ''
    }
  }
  return about?.contactInfo?.phone?.trim() || ''
}

export function getPublicSocialLinks(about: AboutData | null | undefined): AboutLinkItem[] {
  const links = about?.socialLinks?.length ? about.socialLinks : DEFAULT_SOCIAL_LINKS
  return links
    .map((item) => ({
      label: item.label?.trim() || 'Link',
      href: ('url' in item ? item.url : item.href)?.trim() || '',
    }))
    .filter((item) => Boolean(item.href))
}

export function getFooterConnectLinks(about: AboutData | null | undefined): AboutLinkItem[] {
  const links: AboutLinkItem[] = [...getPublicSocialLinks(about)]

  if (about?.contactInfo?.website) {
    links.push({ label: 'Website', href: about.contactInfo.website })
  }

  const email = about?.contactInfo?.email || DEFAULT_CONTACT_INFO.email
  if (email) {
    const normalized = `mailto:${email}`
    if (!links.some((item) => item.href.toLowerCase() === normalized.toLowerCase())) {
      links.push({ label: 'Email', href: normalized })
    }
  }

  return links
}

export function getFooterContactItems(about: AboutData | null | undefined): AboutContactItem[] {
  const items: AboutContactItem[] = []
  const email = about?.contactInfo?.email || DEFAULT_CONTACT_INFO.email
  const location = about?.contactInfo?.location || DEFAULT_CONTACT_INFO.location

  if (email) {
    items.push({
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
    })
  }

  if (location) {
    items.push({
      label: 'Location',
      value: location,
    })
  }

  return items
}

function inferIcon(label: string, href: string): 'github' | 'linkedin' | 'mail' | 'external' {
  const lowerLabel = label.toLowerCase()
  const lowerHref = href.toLowerCase()

  if (lowerHref.startsWith('mailto:') || lowerLabel.includes('mail') || lowerLabel.includes('email')) {
    return 'mail'
  }

  if (lowerHref.includes('github.com') || lowerLabel.includes('github')) {
    return 'github'
  }

  if (lowerHref.includes('linkedin.com') || lowerLabel.includes('linkedin')) {
    return 'linkedin'
  }

  return 'external'
}

export function getFooterIconLinks(about: AboutData | null | undefined): Array<AboutLinkItem & { icon: 'github' | 'linkedin' | 'mail' | 'external' }> {
  const links = getPublicSocialLinks(about)
    .map((item) => ({
      ...item,
      icon: inferIcon(item.label, item.href),
    }))

  const email = about?.contactInfo?.email || DEFAULT_CONTACT_INFO.email
  if (email) {
    const normalized = `mailto:${email}`
    if (!links.some((item) => item.href.toLowerCase() === normalized.toLowerCase())) {
      links.push({
        label: 'Email',
        href: normalized,
        icon: 'mail',
      })
    }
  }

  return links
}
