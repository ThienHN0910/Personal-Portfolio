import dotenv from 'dotenv'
import fs from 'node:fs'
import path from 'node:path'
import mongoose from 'mongoose'

import About from '../models/About'
import BlogPost from '../models/BlogPost'
import Project from '../models/Project'

const backendEnvPath = path.resolve(process.cwd(), '.env')
const rootEnvPath = path.resolve(process.cwd(), '..', '.env')

if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath })
} else if (fs.existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath })
} else {
  dotenv.config()
}

const isDryRun = process.argv.includes('--dry-run')

interface ProjectSyncSpec {
  slug: string
  featured: boolean
  priority: number
  duration: string
  status: string
  milestoneMarker?: string
  milestoneHtml?: string
}

const PROJECT_UPDATES: ProjectSyncSpec[] = [
  {
    slug: 'acvis-automated-code-vulnerability-identification-system',
    featured: true,
    priority: 100,
    duration: 'Jun 2026 – Present (6+ mos · Capstone)',
    status: 'Live Deployed',
    milestoneMarker: '<!-- sync-2026-12:acvis -->',
    milestoneHtml: `
<!-- sync-2026-12:acvis -->
<h2 class="project-h2">Recent Engineering Milestones (Q4 2026)</h2>
<div class="project-architecture-callout">
  <p class="project-p"><strong>Hybrid AI &amp; Non-Destructive Exploit Verification:</strong> Expanded the verification pipeline with deterministic NDT probes (CWE-89, CWE-79, CWE-22, CWE-639, CWE-798), staging ownership proof via <code>/.well-known/acvis-verify.txt</code>, and DNS-level SSRF blocking across RFC 1918 ranges.</p>
  <ul class="article-list">
    <li><strong>Team Collaboration &amp; Real-Time Presence:</strong> Shipped Team Chat with <code>@team</code>/<code>@channel</code> broadcasts, channel muting, message search, and cross-instance online presence synchronized via Upstash Redis and RabbitMQ.</li>
    <li><strong>Hybrid LLM Routing:</strong> Paired local fine-tuned <strong>ACVIS-Coder</strong> (Qwen2.5-7B-Instruct GGUF on Ollama via Cloudflare Tunnel) with Gemini fallback and <code>gemini-embedding-001</code> vector matching.</li>
  </ul>
</div>`,
  },
  {
    slug: 'innovationlab',
    featured: true,
    priority: 90,
    duration: 'Jan 2026 – May 2026 (5 mos)',
    status: 'Live in Production',
  },
  {
    slug: 'template-p-composable-cli-scaffolder-engine',
    featured: true,
    priority: 80,
    duration: 'Sep 2026 – Present (3+ mos)',
    status: 'Published (npm)',
    milestoneMarker: '<!-- sync-2026-12:template-p -->',
    milestoneHtml: `
<!-- sync-2026-12:template-p -->
<h2 class="project-h2">v3.1 Golden Architecture &amp; Lifecycle CLI</h2>
<div class="project-architecture-callout">
  <p class="project-p"><strong>v3.1.1 Release Highlights:</strong> Upgraded the Golden presets to .NET 10 Clean Architecture + DDD ports paired with Vue 3 or React shells, EF Core PostgreSQL/SQLite migrations, JWT + refresh-token rotation, and policy-based RBAC.</p>
  <ul class="article-list">
    <li><strong>Lifecycle Commands:</strong> Added <code>list</code>, <code>explain &lt;capability&gt;</code>, <code>doctor</code>, and <code>add</code> subcommands for incremental capability composition (S3 storage, Redis cache, SMTP, OpenTelemetry, GitHub/GitLab CI, Nginx LB).</li>
    <li><strong>Developer Experience &amp; CI Gates:</strong> Bundled Scalar OpenAPI UI, <code>API.http</code> collections, Docker Compose container healthchecks, <code>--dry-run</code> composition planning, and <code>--offline --no-ai</code> deterministic mode.</li>
  </ul>
</div>`,
  },
  {
    slug: 'google-workspace-personal-assistant',
    featured: true,
    priority: 70,
    duration: 'Aug 2026 – Present (4+ mos)',
    status: 'Live Deployed',
    milestoneMarker: '<!-- sync-2026-12:g-ops-hub -->',
    milestoneHtml: `
<!-- sync-2026-12:g-ops-hub -->
<h2 class="project-h2">Production Hardening &amp; Automated Maintenance</h2>
<div class="project-architecture-callout">
  <p class="project-p"><strong>7 Recurring Hangfire Jobs &amp; Token Resilience:</strong> Expanded background orchestration with daily Google OAuth token health checks (<code>google-token-health</code>), weekly MongoDB 30-day retention cleanup (<code>db-maintenance</code>), and evening Daily Digest reports.</p>
  <ul class="article-list">
    <li><strong>Security &amp; Quota Guardrails:</strong> Enforced 500ms ReDoS timeouts on email regex rules, AES-256-GCM encrypted OAuth refresh tokens, 250k monthly Gemini token caps, and 248 backend + 16 frontend automated tests.</li>
  </ul>
</div>`,
  },
  {
    slug: 'assistantbot-telegram-overview',
    featured: true,
    priority: 60,
    duration: 'May 2026 – Nov 2026 (6 mos)',
    status: 'Live Deployed',
    milestoneMarker: '<!-- sync-2026-12:assistant-bot -->',
    milestoneHtml: `
<!-- sync-2026-12:assistant-bot -->
<h2 class="project-h2">Hub &amp; Spoke Cluster &amp; Safe Terminal Hardening</h2>
<div class="project-architecture-callout">
  <p class="project-p"><strong>Multi-VPS Orchestration:</strong> Evolved into a Hub &amp; Spoke cluster linking a GCP <code>e2-micro</code> Master Node with Oracle Cloud Ampere Worker Nodes running a lightweight <code>&lt;25MB</code> RAM agent protected by <code>X-Agent-Secret</code>.</p>
  <ul class="article-list">
    <li><strong>Whitelisted DevOps Terminal:</strong> Enforced 15 strict command aliases with ANSI stripping and shell metacharacter rejection, paired with a Vue 3 + Google OAuth Web Dashboard, HSTS/CSP headers, and 25 passing test suites.</li>
  </ul>
</div>`,
  },
  {
    slug: 'words-note',
    featured: false,
    priority: 50,
    duration: 'Mar – Sep 2026 (6 mos)',
    status: 'Completed · Live Demo',
  },
  {
    slug: 'breakthroughcv-aipowered-job-candidate-cv-optimization-platform',
    featured: false,
    priority: 45,
    duration: 'May – Sep 2026 (4 mos)',
    status: 'Completed · Live Demo',
  },
  {
    slug: 'picx-art-marketplace-website',
    featured: false,
    priority: 40,
    duration: 'May – Aug 2025 (3 mos)',
    status: 'Completed · Live Demo',
  },
  {
    slug: 'geminipowered-smart-facebook-chatbot-system',
    featured: false,
    priority: 35,
    duration: 'May – Sep 2026 (4 mos)',
    status: 'MVP · Live Demo',
  },
  {
    slug: 'sentinel-bot-discord-community-analytics',
    featured: false,
    priority: 30,
    duration: 'Sep – Oct 2026',
    status: 'MVP · Live Demo',
  },
  {
    slug: 'universal-travel-coop-2player',
    featured: false,
    priority: 20,
    duration: '2025 – 2026',
    status: 'In Development',
  },
  {
    slug: 'simplemp3-app-desktop',
    featured: false,
    priority: 10,
    duration: 'Jul 2025',
    status: 'Completed (Desktop)',
  },
]

function sanitizeTemplatePContent(html: string): string {
  return html
    .replace(/COMMAND INJECTION/g, 'CLI DELEGATION')
    .replace(/Dynamic Command Injection/g, 'Upstream CLI Delegation')
    .replace(/dynamic command injection/g, 'dynamic command orchestration')
    .replace(/Command Injection/g, 'Upstream CLI Delegation')
    .replace(/command injection/g, 'upstream CLI delegation')
}

function groundAiTone(html: string): string {
  return html
    .replace(/state-of-the-art autonomous AI coding assistants/gi, 'AI coding assistants')
    .replace(/requires transcending simplistic conversational prompts/gi, 'works much better with explicit constraints than with open-ended chat prompts')
    .replace(/disciplined Senior Pair Programmers/gi, 'predictable implementation helpers')
    .replace(/The modern software engineering paradigm is transitioning from manual syntax authoring toward architecting autonomous subagent systems\./gi, 'When working with coding agents across multiple repositories, repeatable conventions matter more than ad-hoc prompting.')
    .replace(/dramatically/gi, 'noticeably')
    .replace(/revolutionize/gi, 'simplify')
    .replace(/seamlessly/gi, 'reliably')
}

async function run(): Promise<void> {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment')
  }

  await mongoose.connect(uri)
  console.log(`Connected to MongoDB (${isDryRun ? 'DRY RUN' : 'LIVE APPLY'})`)

  // 1. Clear About.pillars
  const about = await About.findOne()
  if (about) {
    console.log(`[About] Current pillars count: ${about.pillars?.length || 0} -> 0`)
    if (!isDryRun) {
      about.pillars = []
      await about.save()
    }
  }

  // 2. Sync all 12 Projects
  for (const spec of PROJECT_UPDATES) {
    const project = await Project.findOne({ slug: spec.slug })
    if (!project) {
      console.warn(`[Project] NOT FOUND: ${spec.slug}`)
      continue
    }

    let nextContext = project.context || ''
    if (spec.milestoneMarker && spec.milestoneHtml && !nextContext.includes(spec.milestoneMarker)) {
      nextContext = `${nextContext.trim()}\n${spec.milestoneHtml}`.trim()
    }

    console.log(
      `[Project] ${spec.slug}: featured=${project.featured}->${spec.featured}, priority=${project.priority}->${spec.priority}, duration="${project.duration}"->"${spec.duration}", status="${project.status}"->"${spec.status}"`,
    )

    if (!isDryRun) {
      project.featured = spec.featured
      project.priority = spec.priority
      project.duration = spec.duration
      project.status = spec.status
      if (nextContext !== (project.context || '')) {
        project.context = nextContext
      }
      await project.save()
    }
  }

  // 3. Fix Template-P BlogPost terminology (keep original slug intact via updateOne to bypass pre('save'))
  const originalTemplatePSlug = 'building-template-p-scaffolding-monorepos-with-npx'
  const renamedTemplatePSlug =
    'under-the-hood-of-templatep-engineering-an-npxfirst-cli-scaffolder-with-upstream-cli-delegation-and-preflight-checks'
  const templatePBlog = await BlogPost.findOne({
    slug: { $in: [originalTemplatePSlug, renamedTemplatePSlug] },
  })
  if (templatePBlog) {
    const nextTitle =
      'Under the Hood of Template-P: Engineering an npx-First CLI Scaffolder with Upstream CLI Delegation and Preflight Checks'
    const nextExcerpt =
      'How Template-P scaffolds full-stack monorepos with a single npx command: pinned upstream CLI delegation, preflight environment diagnostics, dry-run composition, and optional agent context.'
    const nextTags = (templatePBlog.tags || []).map((t: string) =>
      t.toLowerCase() === 'command injection' ? 'CLI Delegation' : t,
    )
    const nextContent = sanitizeTemplatePContent(templatePBlog.content || '')

    console.log(`[Blog] ${templatePBlog.slug} -> ${originalTemplatePSlug}: updating title, excerpt, tags, content`)
    if (!isDryRun) {
      await BlogPost.updateOne(
        { _id: templatePBlog._id },
        {
          $set: {
            slug: originalTemplatePSlug,
            title: nextTitle,
            excerpt: nextExcerpt,
            tags: nextTags,
            content: nextContent,
          },
        },
      )
    }
  }

  // 4. Tone down AI-cliche phrasing in the 2 AI workflow blog posts
  for (const slug of [
    'optimizing-ai-coding-workflow-matt-pocock-and-taste-skills',
    'architecting-custom-agent-skills-mcp-workflows',
  ]) {
    const post = await BlogPost.findOne({ slug })
    if (!post) continue
    const updated = groundAiTone(post.content || '')
    const changed = updated !== (post.content || '')
    console.log(`[Blog] ${slug}: tone grounded=${changed}`)
    if (!isDryRun && changed) {
      post.content = updated
      await post.save()
    }
  }

  // 5. Readback verification
  const featuredCount = await Project.countDocuments({ featured: true })
  const labCount = await Project.countDocuments({ featured: false })
  const tpVerify = await BlogPost.findOne({ slug: 'building-template-p-scaffolding-monorepos-with-npx' })
  const hasCmdInj = Boolean(
    tpVerify && /command injection/i.test(`${tpVerify.title} ${tpVerify.excerpt} ${(tpVerify.tags || []).join(' ')} ${tpVerify.content}`),
  )
  const aboutVerify = await About.findOne()

  console.log('\n=== VERIFICATION SUMMARY ===')
  console.log(`Flagship projects (featured=true): ${featuredCount}`)
  console.log(`Lab projects (featured=false): ${labCount}`)
  console.log(`Template-P blog still contains "Command Injection": ${hasCmdInj}`)
  console.log(`About pillars count: ${aboutVerify?.pillars?.length ?? 0}`)

  await mongoose.disconnect()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
