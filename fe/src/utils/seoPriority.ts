import type { AboutData, BlogPost, HomeData, Project } from '@/types'
import type { SeoMetaInput } from '@/utils/seo'

const DEFAULT_HOME_DESCRIPTION =
  'Portfolio of Hồ Ngọc Thiện (ThienHN), Fresher / Junior Full-Stack Developer (.NET 8, Vue 3, TypeScript, Node.js, Docker) featuring 12 case studies and 11 technical articles.'
const DEFAULT_ABOUT_DESCRIPTION =
  'Engineering background, FPT University Software Engineering education (GPA 3.1/4.0), internships, contract work, and technical skill matrix of Hồ Ngọc Thiện.'
const DEFAULT_PROJECTS_DESCRIPTION =
  'Browse 12 full-stack case studies by Hồ Ngọc Thiện including ACVIS (DevSecOps SAST/DAST), FPT Innovation-lab, G-Ops Hub, Telegram Dev Assistant Bot, and Template-P.'
const DEFAULT_BLOG_DESCRIPTION =
  'Read 11 technical articles by Hồ Ngọc Thiện covering ACVIS architecture, .NET 8 CQRS, JWT security, Telegram vs Facebook bots, and AI coding workflows.'
const DEFAULT_CONTACT_DESCRIPTION =
  'Contact Hồ Ngọc Thiện (contact@thienhn.io.vn) for Fresher / Junior Full-Stack Developer opportunities, freelance web development, or technical collaboration.'
const DEFAULT_CV_DESCRIPTION =
  'Interactive PDF viewer and download for the Curriculum Vitae of Hồ Ngọc Thiện — Fresher / Junior Full-Stack Developer (.NET 8, Vue 3, TypeScript).'

type SeoContext = {
  home?: HomeData | null
  about?: AboutData | null
  projects?: Project[]
  posts?: BlogPost[]
}

function compactText(input?: string): string {
  if (!input) return ''
  return input
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function pickFirst(...values: Array<string | undefined | null>): string {
  for (const value of values) {
    const normalized = compactText(value || '')
    if (normalized) return normalized
  }
  return ''
}

function pickFirstImage(...values: Array<string | undefined | null>): string | undefined {
  for (const value of values) {
    const normalized = (value || '').trim()
    if (normalized) return normalized
  }
  return undefined
}

function sortByDateDesc<T extends { createdAt?: string }>(items: T[] = []): T[] {
  return [...items].sort((a, b) => {
    const aTime = a.createdAt ? Date.parse(a.createdAt) : 0
    const bTime = b.createdAt ? Date.parse(b.createdAt) : 0
    return bTime - aTime
  })
}

function getPublishedPosts(posts: BlogPost[] = []): BlogPost[] {
  return sortByDateDesc(posts.filter((post) => post.published))
}

function getFeaturedProject(projects: Project[] = []): Project | undefined {
  return [...projects].sort((a, b) => {
    const featuredDiff = Number(b.featured) - Number(a.featured)
    if (featuredDiff !== 0) return featuredDiff

    const priorityDiff = (b.priority || 0) - (a.priority || 0)
    if (priorityDiff !== 0) return priorityDiff

    const aTime = a.createdAt ? Date.parse(a.createdAt) : 0
    const bTime = b.createdAt ? Date.parse(b.createdAt) : 0
    return bTime - aTime
  })[0]
}

function summarizeKeywords(values: string[], limit: number): string {
  const unique = Array.from(new Set(values.map((value) => compactText(value).toLowerCase()).filter(Boolean)))
  return unique.slice(0, limit).join(', ')
}

export function getHomeSeoMeta(context: SeoContext): SeoMetaInput {
  const projects = context.projects || []
  const posts = getPublishedPosts(context.posts || [])
  const featuredProject = getFeaturedProject(projects)
  const latestPost = posts[0]

  const projectCount = projects.length || 12
  const postCount = posts.length || 11
  const description =
    projects.length || posts.length
      ? `Portfolio of Hồ Ngọc Thiện (ThienHN) — Fresher / Junior Full-Stack Developer (.NET 8, Vue 3, TypeScript, Docker). Explore ${projectCount} case studies and ${postCount} technical articles.`
      : DEFAULT_HOME_DESCRIPTION

  const image = pickFirstImage(
    context.home?.profileImage,
    context.about?.avatarUrl,
    latestPost?.coverImage,
    featuredProject?.imageUrl,
    projects.find((project) => project.imageUrl)?.imageUrl,
  )

  return {
    title: 'Home',
    description,
    image,
    type: 'website',
  }
}

export function getAboutSeoMeta(context: SeoContext): SeoMetaInput {
  const featuredProject = getFeaturedProject(context.projects || [])
  const latestPost = getPublishedPosts(context.posts || [])[0]

  const expCount = context.about?.experience?.length || 3
  const certCount = context.about?.licensesCertifications?.length || 7
  const description =
    context.about?.experience?.length
      ? `Background of Hồ Ngọc Thiện: FPT University SE student (GPA 3.1/4.0, graduating Feb 2027), ${expCount} work experiences (FPT Software, FPT University, DIGIFNB), and ${certCount} certifications.`
      : DEFAULT_ABOUT_DESCRIPTION

  const image = pickFirstImage(
    context.about?.avatarUrl,
    context.home?.profileImage,
    featuredProject?.imageUrl,
    latestPost?.coverImage,
  )

  const title = context.about?.name ? `About ${context.about.name}` : 'About'

  return {
    title,
    description,
    image,
    type: 'website',
  }
}

export function getProjectsSeoMeta(context: SeoContext): SeoMetaInput {
  const projects = context.projects || []
  const featuredProject = getFeaturedProject(projects)
  const latestPost = getPublishedPosts(context.posts || [])[0]
  const technologies = summarizeKeywords(projects.flatMap((project) => project.technologies || []), 5)

  const description = projects.length
    ? `Explore ${projects.length} full-stack case studies by Hồ Ngọc Thiện${technologies ? ` built with ${technologies}` : ''}, including ACVIS, Innovation-lab, G-Ops Hub, and Dev Assistant Bot.`
    : DEFAULT_PROJECTS_DESCRIPTION

  const image = pickFirstImage(
    featuredProject?.imageUrl,
    projects.find((project) => project.imageUrl)?.imageUrl,
    latestPost?.coverImage,
    context.home?.profileImage,
    context.about?.avatarUrl,
  )

  return {
    title: 'Case Studies',
    description,
    image,
    type: 'website',
  }
}

export function getProjectDetailSeoMeta(project: Project, relatedPost?: BlogPost | null): SeoMetaInput {
  const description = pickFirst(project.description, relatedPost?.excerpt, relatedPost?.content) || DEFAULT_PROJECTS_DESCRIPTION

  const image = pickFirstImage(project.imageUrl, relatedPost?.coverImage)

  return {
    title: project.title,
    description,
    image,
    type: 'article',
  }
}

export function getBlogSeoMeta(context: SeoContext): SeoMetaInput {
  const posts = getPublishedPosts(context.posts || [])
  const latestPost = posts[0]
  const featuredProject = getFeaturedProject(context.projects || [])
  const tags = summarizeKeywords(posts.flatMap((post) => post.tags || []), 5)

  const description = posts.length
    ? `Browse ${posts.length} technical articles by Hồ Ngọc Thiện${tags ? ` covering ${tags}` : ''} and real-world full-stack engineering notes.`
    : DEFAULT_BLOG_DESCRIPTION

  const image = pickFirstImage(
    latestPost?.coverImage,
    posts.find((post) => post.coverImage)?.coverImage,
    featuredProject?.imageUrl,
    context.home?.profileImage,
    context.about?.avatarUrl,
  )

  return {
    title: 'Technical Articles',
    description,
    image,
    type: 'website',
  }
}

export function getBlogDetailSeoMeta(post: BlogPost): SeoMetaInput {
  const description = pickFirst(post.excerpt, post.content) || DEFAULT_BLOG_DESCRIPTION
  const image = pickFirstImage(post.coverImage)

  return {
    title: post.title,
    description,
    image,
    type: 'article',
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
  }
}

export function getContactSeoMeta(context: SeoContext): SeoMetaInput {
  const description = DEFAULT_CONTACT_DESCRIPTION

  const image = pickFirstImage(
    context.about?.avatarUrl,
    context.home?.profileImage,
    getFeaturedProject(context.projects || [])?.imageUrl,
    getPublishedPosts(context.posts || [])[0]?.coverImage,
  )

  return {
    title: 'Contact',
    description,
    image,
    type: 'website',
  }
}

export function getCvSeoMeta(context: SeoContext): SeoMetaInput {
  const personName = compactText(context.about?.name) || 'Hồ Ngọc Thiện'
  const title = `${personName} — Curriculum Vitae`

  const description = DEFAULT_CV_DESCRIPTION

  const image = pickFirstImage(
    context.about?.avatarUrl,
    context.home?.profileImage,
    getFeaturedProject(context.projects || [])?.imageUrl,
  )

  return {
    title,
    description,
    image,
    type: 'website',
  }
}
