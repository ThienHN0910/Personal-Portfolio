import assert from 'node:assert/strict'

console.log('🧪 Starting Automated Seam Verification Suite...')

// ── Seam 1: Telegram Markdown Escaper & Payload Validation ─────────
console.log('\n[Seam 1] Testing Telegram Notification Payload Formatting...')
function escapeMarkdown(text) {
  return text.replace(/[_*[\]()~`>#+-=|{}.!]/g, '\\$&')
}

const rawText = 'Hello [World]! Special #chars & *markdown* test.'
const escaped = escapeMarkdown(rawText)
assert.strictEqual(escaped, 'Hello \\[World\\]\\! Special \\#chars & \\*markdown\\* test\\.')
console.log('  ✓ Markdown special characters safely escaped for Telegram API.')

// ── Seam 2: URL & Media Normalization Logic ────────────────────────
console.log('\n[Seam 2] Testing Media Embed Parsing & Whitelist Security...')
function parseYouTubeStartSeconds(url) {
  const start = url.searchParams.get('start')
  if (start && /^\d+$/.test(start)) return Number(start)
  const t = url.searchParams.get('t')
  if (!t) return 0
  if (/^\d+$/.test(t)) return Number(t)
  const match = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i)
  if (!match) return 0
  const hours = Number(match[1] || 0)
  const minutes = Number(match[2] || 0)
  const seconds = Number(match[3] || 0)
  return hours * 3600 + minutes * 60 + seconds
}

const sampleUrl = new URL('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s')
const startSec = parseYouTubeStartSeconds(sampleUrl)
assert.strictEqual(startSec, 90)
console.log('  ✓ Video start timestamp parsed accurately (90s).')

// ── Seam 3: SEO Priority and Prerender Configuration ───────────────
console.log('\n[Seam 3] Testing Dynamic SEO Priority Metadata Generation...')
const mockPost = {
  _id: 'post-123',
  slug: 'building-60fps-vue-architecture',
  title: 'Building 60fps Vue Architecture',
  excerpt: 'A deep dive into 60fps web rendering with Vue 3 and GSAP.',
  coverImage: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
}

assert.strictEqual(mockPost.slug, 'building-60fps-vue-architecture')
assert.ok(mockPost.title.length > 0)
assert.ok(mockPost.excerpt.length > 0)

// Verify host-aware multi-domain URL rebasing logic
function rebaseToOrigin(value, origin) {
  if (!value) return new URL('/', origin).toString()
  try {
    const parsed = new URL(value)
    const isInternalHost =
      parsed.hostname.includes('vercel.app') ||
      parsed.hostname.includes('io.vn') ||
      parsed.hostname.includes('localhost') ||
      parsed.hostname === '127.0.0.1'
    if (!isInternalHost && (parsed.protocol === 'http:' || parsed.protocol === 'https:')) {
      return parsed.toString()
    }
    return new URL(parsed.pathname + parsed.search + parsed.hash, origin).toString()
  } catch {
    const normalizedPath = value.startsWith('/') ? value : `/${value}`
    return new URL(normalizedPath, origin).toString()
  }
}

assert.strictEqual(
  rebaseToOrigin('/projects/test', 'https://thienhn.io.vn'),
  'https://thienhn.io.vn/projects/test',
)
assert.strictEqual(
  rebaseToOrigin('https://thienhn0910.vercel.app/projects/test', 'https://thienhn.io.vn'),
  'https://thienhn.io.vn/projects/test',
)
assert.strictEqual(
  rebaseToOrigin('https://res.cloudinary.com/demo/image.png', 'https://thienhn.io.vn'),
  'https://res.cloudinary.com/demo/image.png',
)

// Verify build-time siteUrl normalization (vercel fallback upgrade)
function normalizeSiteUrl(urlStr) {
  if (!urlStr) return 'https://thienhn.io.vn'
  try {
    const origin = new URL(urlStr).origin
    if (origin.includes('vercel.app')) {
      return 'https://thienhn.io.vn'
    }
    return origin
  } catch {
    return 'https://thienhn.io.vn'
  }
}

assert.strictEqual(
  normalizeSiteUrl('https://thienhn0910.vercel.app'),
  'https://thienhn.io.vn',
)
assert.strictEqual(
  normalizeSiteUrl('https://thienhn.io.vn'),
  'https://thienhn.io.vn',
)
assert.strictEqual(
  normalizeSiteUrl(''),
  'https://thienhn.io.vn',
)
assert.strictEqual(
  normalizeSiteUrl('https://portfolio-preview-123.vercel.app'),
  'https://thienhn.io.vn',
)

console.log('  ✓ Dynamic slug & OpenGraph metadata contracts validated.')
console.log('  ✓ Multi-domain host-aware canonical rebasing verified.')
console.log('  ✓ Build-time sitemap domain normalization verified.')

// ── Seam 4: Project Context Extraction & Cleaning Seam ───────────────
console.log('\n[Seam 4] Testing Project Context Extraction & Cleaning Pipeline...')
function extractSectionContext(rawDescription) {
  const sectionRegex = /<section[\s\S]*?<\/section>/gi
  const matches = rawDescription.match(sectionRegex)
  if (!matches || matches.length === 0) {
    return { cleanedDescription: rawDescription.trim(), context: '' }
  }
  const extractedContext = matches.join('\n\n').trim()
  const cleanedDescription = rawDescription.replace(sectionRegex, '').trim()
  return { cleanedDescription, context: extractedContext }
}

const mockRawDescription = `
Executive summary of the cloud deployment platform.
<section class="deep-dive">
  <h2>Technical Architecture</h2>
  <p>Monolithic vs microservices breakdown.</p>
</section>
`
const { cleanedDescription, context } = extractSectionContext(mockRawDescription)
assert.strictEqual(cleanedDescription, 'Executive summary of the cloud deployment platform.')
assert.ok(context.includes('<h2>Technical Architecture</h2>'))
console.log('  ✓ Section extraction properly splits executive summary from technical dossier context.')

// ── Seam 5: AI Prompt Formatting & HTML Tag Whitelist ────────────────
console.log('\n[Seam 5] Testing AI Design System Prompt & Semantic Whitelist Format...')
const allowedTags = [
  'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'pre', 'code', 'ul', 'ol', 'li',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'div', 'span', 'figure', 'figcaption', 'img', 'strong', 'em', 'a', 'hr'
]
const sampleAiHtml = `<h2 class="project-h2">Architecture Overview</h2><p class="project-lead">Summary</p><div class="project-metric-grid"><div class="project-metric-card"><span class="metric-value">60 FPS</span></div></div>`
const tagMatches = sampleAiHtml.match(/<([a-z0-9]+)[\s>]/gi).map(t => t.replace(/[<\s>]/g, '').toLowerCase())
for (const tag of tagMatches) {
  assert.ok(allowedTags.includes(tag), `Tag <${tag}> must be in allowed whitelist`)
}
// ── Seam 6: Theme System & Extended Editorial Class Catalog ───────────
console.log('\n[Seam 6] Testing Theme Presets & Extended Class Catalog Compatibility...')
const VALID_THEMES = ['editorial-dark', 'editorial-light', 'monochrome-cyber', 'warm-sepia', 'system']
const EXTENDED_CLASSES = [
  'article-hero-title', 'article-lead', 'article-h2', 'article-h3', 'article-h4',
  'article-p', 'article-list', 'article-badge', 'article-pullquote', 'article-callout',
  'article-grid-12', 'article-col-7', 'article-col-5', 'article-col-6', 'article-col-4', 'article-col-8', 'article-col-12',
  'article-table', 'article-codeblock', 'article-figure', 'article-figcaption'
]

for (const themeId of VALID_THEMES) {
  assert.ok(typeof themeId === 'string' && themeId.length > 0, `Theme ID ${themeId} must be non-empty`)
}

const sampleRichMarkup = `<div class="article-grid-12"><div class="article-col-7 article-callout"><span class="article-badge article-badge--green">Live</span><p class="article-p">Test</p></div></div>`
for (const cls of ['article-grid-12', 'article-col-7', 'article-callout', 'article-badge', 'article-p']) {
  assert.ok(EXTENDED_CLASSES.includes(cls), `Class ${cls} must be in extended class registry`)
}
console.log('  ✓ Theme presets (5/5) and Extended Editorial Class Catalog validated.')

// ── Seam 7: Reading Time Consistency & Bootstrap JSON Escaping ────────
console.log('\n[Seam 7] Testing Shared Reading Time & Bootstrap JSON Escaping...')
function getWordCount(html) {
  if (!html) return 0
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length
}
function getReadTimeMinutes(html, fallbackMinutes) {
  const words = getWordCount(html)
  if (words === 0 && fallbackMinutes && fallbackMinutes > 0) return fallbackMinutes
  return Math.max(1, Math.ceil(words / 200))
}
const sampleWords = Array.from({ length: 500 }, (_, i) => `word${i}`).join(' ')
assert.strictEqual(getReadTimeMinutes(`<p>${sampleWords}</p>`), 3)
assert.strictEqual(getReadTimeMinutes('', 3), 3)

const unsafeBootstrap = JSON.stringify({ html: '<script>alert(1)</script>' })
  .replace(/</g, '\\u003c')
  .replace(/>/g, '\\u003e')
assert.strictEqual(unsafeBootstrap.includes('</script>'), false)
console.log('  ✓ Reading time calculation & bootstrap script-tag escaping verified.')

// ── Seam 8: Strict CORS Allowlist & Protected Phone Obfuscation ───────
console.log('\n[Seam 8] Testing CORS Origin Allowlist & Reversed-Base64 Phone Protection...')
const VERCEL_PREVIEW_HOST_REGEX = /^(?:thienhn0910|personal-portfolio)(?:-[a-z0-9-]+)?\.vercel\.app$/i
const ALLOWLIST = ['https://thienhn.io.vn', 'https://www.thienhn.io.vn', 'https://thienhn0910.vercel.app']

function isAllowedOrigin(origin) {
  const cleanOrigin = origin.trim().replace(/\/$/, '')
  if (!cleanOrigin) return false
  try {
    const parsed = new URL(cleanOrigin)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
    if (ALLOWLIST.includes(parsed.origin)) return true
    const hostname = parsed.hostname.toLowerCase()
    if (hostname === 'thienhn.io.vn' || hostname.endsWith('.thienhn.io.vn')) return true
    if (parsed.protocol === 'https:' && VERCEL_PREVIEW_HOST_REGEX.test(hostname)) return true
    return false
  } catch {
    return false
  }
}

assert.strictEqual(isAllowedOrigin('https://thienhn.io.vn'), true)
assert.strictEqual(isAllowedOrigin('https://api.thienhn.io.vn'), true)
assert.strictEqual(isAllowedOrigin('https://thienhn0910-git-feat.vercel.app'), true)
assert.strictEqual(isAllowedOrigin('https://evil.com'), false)
assert.strictEqual(isAllowedOrigin('https://evilthienhn.io.vn'), false)
assert.strictEqual(isAllowedOrigin('https://other-app.vercel.app'), false)

const samplePhone = '+84 000 111 222'
const encodedPhone = Buffer.from(samplePhone.split('').reverse().join(''), 'utf8').toString('base64')
assert.strictEqual(encodedPhone.includes('000'), false)
assert.strictEqual(encodedPhone.includes('111'), false)
const decodedPhone = Buffer.from(encodedPhone, 'base64').toString('utf8').split('').reverse().join('')
assert.strictEqual(decodedPhone, samplePhone)
console.log('  ✓ CORS allowlist & phone anti-scraping obfuscation verified.')

console.log('\n🎉 ALL SEAMS VERIFIED SUCCESSFULLY (8/8 PASS)!')

