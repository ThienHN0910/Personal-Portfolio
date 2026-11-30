<template>
  <div class="min-h-[100dvh] bg-transparent relative">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <!-- Breadcrumb Link -->
      <RouterLink to="/about" class="inline-flex items-center gap-2 text-ink-tertiary hover:text-ink transition-colors text-xs font-mono group active:scale-95">
        <span class="group-hover:-translate-x-0.5 transition-transform">←</span>
        <span>Back to Biography</span>
      </RouterLink>

      <!-- Page Header -->
      <div data-aos="fade-up" class="editorial-card">
        <div class="editorial-card__inner p-8 sm:p-12 flex flex-col justify-between gap-6">
          <div class="flex items-center justify-between gap-3">
            <span class="eyebrow-tag">
              <span class="status-dot"></span>
              Official Document
            </span>
            <span class="hidden sm:block font-mono text-[10px] text-ink-tertiary uppercase tracking-widest">
              Resume &amp; CV
            </span>
          </div>

          <div class="space-y-3 max-w-2xl">
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] leading-[1.05] text-ink">
              Curriculum Vitae
              <span class="block italic text-ink-secondary mt-1">&amp; career record</span>
            </h1>
            <p class="text-base text-ink-secondary leading-relaxed font-sans font-light">
              Interactive document preview of credentials, career timeline, and engineering achievements by Hồ Ngọc Thiện.
            </p>
          </div>
        </div>
      </div>

      <LoadingSpinner v-if="loading" />

      <div v-else-if="!resumeUrl" class="editorial-card">
        <div class="editorial-card__inner p-12 text-center text-ink-tertiary space-y-3">
          <p class="text-base text-ink font-serif font-normal">Curriculum Vitae is currently unavailable.</p>
          <p class="text-xs text-ink-tertiary font-mono">Please check back soon or send a direct inquiry via the contact page.</p>
        </div>
      </div>

      <div v-else class="space-y-6">
        <!-- PDF Actions Header Bar -->
        <div data-aos="fade-up" data-aos-delay="100" class="editorial-card">
          <div class="editorial-card__inner p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-2 text-xs font-mono text-ink-secondary">
              <span class="w-1.5 h-1.5 rounded-full bg-pastel-green-text"></span>
              <span class="tabular-nums">Document Pages: {{ totalPages }}</span>
            </div>

            <div class="flex items-center gap-2.5">
              <a
                :href="resumeUrl"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="visit"
                data-cursor-label="Open"
                class="px-3.5 py-2 rounded-md bg-bone border border-stroke text-ink-secondary text-xs font-mono hover:border-ink/20 hover:text-ink active:scale-[0.98] transition-all"
              >
                Open in Tab ↗
              </a>
              <a
                :href="resumeUrl"
                download="Ho-Ngoc-Thien-CV.pdf"
                data-cursor="verify"
                data-cursor-label="Download"
                class="px-4 py-2 rounded-md bg-ink text-surface text-xs font-sans font-medium active:scale-[0.98] transition-all inline-flex items-center gap-1.5"
              >
                <span>Download PDF</span>
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>

        <div v-if="renderError" class="p-4 rounded-md bg-pastel-red border border-pastel-red-text/20 text-pastel-red-text text-xs font-mono">
          {{ renderError }}
        </div>

        <div ref="pagesContainer" class="space-y-6" />
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import { useAboutStore } from '@/stores/about'
import { useHomeStore } from '@/stores/home'
import { applySeo } from '@/utils/seo'
import { getCvSeoMeta } from '@/utils/seoPriority'

type PdfJsModule = typeof import('pdfjs-dist')

let pdfjsModulePromise: Promise<PdfJsModule> | null = null

function getPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsModulePromise) {
    pdfjsModulePromise = import('pdfjs-dist').then((module) => {
      module.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.mjs', import.meta.url).toString()
      return module
    })
  }

  return pdfjsModulePromise
}

const aboutStore = useAboutStore()
const homeStore = useHomeStore()
const initialResumeUrl = aboutStore.aboutData?.resumeUrl || ''
const loading = ref(!initialResumeUrl)
const resumeUrl = ref(initialResumeUrl)
const totalPages = ref(0)
const renderError = ref('')
const pagesContainer = ref<HTMLDivElement | null>(null)
const renderedPages = new Set<number>()
const renderingPages = new Set<number>()
let pageObserver: IntersectionObserver | null = null
let activePdf: any = null
let activePdfUrl = ''
let resizeTimer: ReturnType<typeof setTimeout> | null = null

function resetPageState(clearPdf = true): void {
  renderedPages.clear()
  renderingPages.clear()
  pageObserver?.disconnect()
  pageObserver = null
  if (clearPdf) {
    activePdf = null
    activePdfUrl = ''
  }
}

let lastRenderWidth = 0

function handleResize(): void {
  // Mobile browsers fire resize when the address bar shows/hides; only width affects layout.
  if (window.innerWidth === lastRenderWidth) return
  if (resizeTimer) {
    clearTimeout(resizeTimer)
  }
  resizeTimer = setTimeout(() => {
    lastRenderWidth = window.innerWidth
    if (resumeUrl.value && !loading.value) {
      void renderPdf(resumeUrl.value)
    }
  }, 200)
}

async function renderPage(pageNumber: number, wrapper: HTMLDivElement): Promise<void> {
  if (!activePdf || renderedPages.has(pageNumber) || renderingPages.has(pageNumber)) return

  renderingPages.add(pageNumber)

  try {
    const page = await activePdf.getPage(pageNumber)
    const containerWidth = pagesContainer.value?.clientWidth || (window.innerWidth - 32)
    const scale = Math.min(1.25, containerWidth / page.getViewport({ scale: 1 }).width)
    const viewport = page.getViewport({ scale })
    const contextCanvas = document.createElement('canvas')
    contextCanvas.width = viewport.width
    contextCanvas.height = viewport.height
    contextCanvas.style.maxWidth = '100%'
    contextCanvas.style.height = 'auto'
    contextCanvas.style.display = 'block'
    contextCanvas.style.margin = '0 auto'
    contextCanvas.style.borderRadius = '0.75rem'

    const context = contextCanvas.getContext('2d')
    if (!context) return

    await page.render({
      canvasContext: context,
      viewport,
    }).promise

    wrapper.innerHTML = ''
    const title = document.createElement('p')
    title.className = 'text-xs font-mono text-ink-secondary mb-3'
    title.textContent = `Page ${pageNumber} of ${totalPages.value}`
    wrapper.appendChild(title)
    wrapper.appendChild(contextCanvas)

    renderedPages.add(pageNumber)
  } finally {
    renderingPages.delete(pageNumber)
  }
}

async function renderPdf(url: string): Promise<void> {
  renderError.value = ''

  if (!pagesContainer.value) return
  pagesContainer.value.innerHTML = ''
  resetPageState(false)

  try {
    if (!activePdf || activePdfUrl !== url) {
      const pdfjsLib = await getPdfJs()
      const loadingTask = pdfjsLib.getDocument({
        url,
        withCredentials: false,
      })

      activePdf = await loadingTask.promise
      activePdfUrl = url
    }
    totalPages.value = activePdf.numPages

    if ('IntersectionObserver' in window) {
      pageObserver = new IntersectionObserver((entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            const target = entry.target as HTMLDivElement
            const pageNumber = Number(target.dataset.page)
            if (!Number.isNaN(pageNumber)) {
              void renderPage(pageNumber, target)
            }
            pageObserver?.unobserve(target)
          })
      }, { rootMargin: '400px 0px' })
    }

    for (let pageNumber = 1; pageNumber <= activePdf.numPages; pageNumber += 1) {
      const wrapper = document.createElement('div')
      wrapper.className = 'glass-panel p-4 overflow-x-auto border border-stroke-soft'
      wrapper.dataset.page = String(pageNumber)

      const title = document.createElement('p')
      title.className = 'text-xs font-mono text-ink-secondary mb-3'
      title.textContent = `Page ${pageNumber} (Loading...)`

      const skeleton = document.createElement('div')
      skeleton.className = 'h-96 rounded-xl bg-bone animate-pulse'

      wrapper.appendChild(title)
      wrapper.appendChild(skeleton)
      pagesContainer.value.appendChild(wrapper)

      if (pageObserver) {
        pageObserver.observe(wrapper)
      } else {
        await renderPage(pageNumber, wrapper)
      }
    }
  } catch {
    renderError.value = 'Unable to render PDF directly. Please click "Open in New Tab" above.'
  }
}

onMounted(async () => {
  lastRenderWidth = window.innerWidth
  window.addEventListener('resize', handleResize)

  const refreshPromise = Promise.all([
    aboutStore.fetchAboutData(),
    homeStore.homeData ? Promise.resolve() : homeStore.fetchHomeData(),
  ])

  if (!resumeUrl.value) {
    await refreshPromise
  } else {
    void refreshPromise
    await nextTick()
    void renderPdf(resumeUrl.value)
  }

  applySeo({
    ...getCvSeoMeta({
      about: aboutStore.aboutData,
      home: homeStore.homeData,
    }),
    url: '/cv',
  })

  const latestResumeUrl = aboutStore.aboutData?.resumeUrl || ''
  loading.value = false
  if (latestResumeUrl && latestResumeUrl !== activePdfUrl) {
    resumeUrl.value = latestResumeUrl
    await nextTick()
    await renderPdf(latestResumeUrl)
  }
})

onBeforeUnmount(() => {
  if (resizeTimer) {
    clearTimeout(resizeTimer)
    resizeTimer = null
  }
  window.removeEventListener('resize', handleResize)
  resetPageState(true)
})
</script>
