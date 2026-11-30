<template>
  <div class="min-h-[100dvh] bg-transparent">
    <div class="w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-12 py-8 sm:py-14 space-y-12 sm:space-y-16">

      <!-- ── Page Header: Avant-Garde Publication Masthead ───────────── -->
      <header class="editorial-card">
        <div class="editorial-card__inner p-8 sm:p-14 flex flex-col justify-between gap-8">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <span class="eyebrow-tag">
              <span class="status-dot"></span>
              Engineering Publications &amp; Insights
            </span>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-bone border border-stroke text-ink-secondary tabular-nums">
                {{ totalPosts }} Articles Published
              </span>
              <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-pastel-green text-pastel-green-text uppercase font-medium">
                Technical Dispatches
              </span>
            </div>
          </div>

          <div class="space-y-4 max-w-4xl">
            <h1 class="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.035em] leading-[1.04] text-ink text-balance">
              Technical writings &amp;
              <span class="block italic text-ink-secondary mt-1">architectural notes</span>
            </h1>
            <p class="text-base sm:text-lg text-ink-secondary leading-relaxed font-sans font-light max-w-3xl">
              Deep dives on Vue 3 reactivity internals, TypeScript type systems, web performance engineering, and scalable distributed system design by Hồ Ngọc Thiện.
            </p>
          </div>

          <!-- Quick Metrics Bar (Dynamic Publications Telemetry) -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-stroke text-xs font-mono">
            <div class="p-3 rounded-lg bg-bone border border-stroke space-y-1">
              <span class="text-[10px] text-ink-tertiary uppercase">Total Articles</span>
              <span class="text-ink text-sm font-medium block tabular-nums">{{ totalPosts }} Publications</span>
            </div>
            <div class="p-3 rounded-lg bg-bone border border-stroke space-y-1">
              <span class="text-[10px] text-ink-tertiary uppercase">Focus Areas</span>
              <span class="text-ink text-sm font-medium block truncate">{{ focusAreas }}</span>
            </div>
            <div class="p-3 rounded-lg bg-bone border border-stroke space-y-1">
              <span class="text-[10px] text-ink-tertiary uppercase">Topic Filter</span>
              <span class="text-pastel-green-text text-sm font-medium block truncate">{{ activeCategory || 'All Topics' }}</span>
            </div>
            <div class="p-3 rounded-lg bg-bone border border-stroke space-y-1">
              <span class="text-[10px] text-ink-tertiary uppercase">Reading Mode</span>
              <span class="text-ink text-sm font-medium block truncate">{{ readingMetric }}</span>
            </div>
          </div>
        </div>
      </header>

      <!-- ── Search & Topic Filters ──────────────────────────────────── -->
      <div class="editorial-card">
        <div class="editorial-card__inner p-5 sm:p-6 space-y-4">
          <div class="relative">
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-ink-tertiary w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search articles, technical topics, keywords (Vue 3, TypeScript, Reactivity, Performance, Architecture...)"
              class="w-full pl-11 pr-10 py-3 rounded-lg bg-bone border border-stroke text-ink placeholder-ink-tertiary font-sans text-sm focus:outline-none focus:border-ink/40 transition-all"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bone border border-stroke text-ink-tertiary hover:text-ink flex items-center justify-center text-xs transition-colors"
              @click="searchQuery = ''"
            >
              ✕
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              class="px-3.5 py-1.5 rounded-md text-xs font-mono transition-all border active:scale-95 duration-200 inline-flex items-center gap-2"
              :class="activeCategory === '' ? 'bg-ink text-surface border-ink font-medium shadow-sm' : 'bg-bone text-ink-secondary border-stroke hover:border-ink/20 hover:text-ink'"
              @click="activeCategory = ''"
            >
              <span>All Topics</span>
              <span class="text-[10px] px-1.5 py-0.2 rounded-full tabular-nums" :class="activeCategory === '' ? 'bg-surface/20 text-surface' : 'bg-canvas text-ink-tertiary'">
                {{ totalPosts }}
              </span>
            </button>
            <button
              v-for="category in blogCategoryOptions"
              :key="category"
              type="button"
              class="px-3.5 py-1.5 rounded-md text-xs font-mono transition-all border active:scale-95 duration-200 inline-flex items-center gap-1.5"
              :class="activeCategory === category ? 'bg-ink text-surface border-ink font-medium shadow-sm' : 'bg-bone text-ink-secondary border-stroke hover:border-ink/20 hover:text-ink'"
              @click="activeCategory = category"
            >
              <span>{{ category }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- ── Articles Grid: Asymmetric Broken Bento ──────────────────── -->
      <LoadingSpinner v-if="initialLoading" />

      <!-- Error State: request failed and nothing is loaded yet -->
      <div v-else-if="blogStore.error && !blogStore.posts.length" class="editorial-card" role="alert">
        <div class="editorial-card__inner p-12 sm:p-16 text-center text-ink-tertiary space-y-4 max-w-lg mx-auto">
          <p class="text-lg text-ink font-serif font-light">Could not load articles</p>
          <p class="text-xs text-ink-secondary font-mono leading-relaxed">
            The server did not respond. Check your connection and try again.
          </p>
          <button
            type="button"
            class="px-4 py-2 rounded-md bg-ink text-surface text-xs font-mono font-medium active:scale-95 transition-all"
            @click="loadPosts(true)"
          >
            Retry
          </button>
        </div>
      </div>

      <div
        v-else-if="blogStore.posts.length"
        ref="blogGridRef"
        class="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8"
      >
        <div
          v-for="(post, index) in blogStore.posts"
          :key="post._id"
          :class="[
            index % 5 === 0 ? 'col-span-12 xl:col-span-8' :
            index % 5 === 1 ? 'col-span-12 xl:col-span-4' :
            index % 5 === 2 ? 'col-span-12 md:col-span-5 xl:col-span-5' :
            index % 5 === 3 ? 'col-span-12 md:col-span-7 xl:col-span-7' :
                               'col-span-12'
          ]"
        >
          <BlogCard :post="post" :layout="getMasonryLayout(index)" />
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="editorial-card">
        <div class="editorial-card__inner p-12 sm:p-16 text-center text-ink-tertiary space-y-4 max-w-lg mx-auto">
          <div class="w-12 h-12 rounded-full bg-bone border border-stroke flex items-center justify-center text-ink-tertiary mx-auto">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
          <p class="text-lg text-ink font-serif font-light">No articles matching your topic query</p>
          <p class="text-xs text-ink-secondary font-mono leading-relaxed">
            Try adjusting your search keywords or reset your topic filter to browse all published engineering notes.
          </p>
          <button
            type="button"
            class="px-4 py-2 rounded-md bg-ink text-surface text-xs font-mono font-medium active:scale-95 transition-all"
            @click="searchQuery = ''; activeCategory = ''"
          >
            Reset All Topics
          </button>
        </div>
      </div>

      <!-- Infinite Scroll Sentinel -->
      <div ref="sentinelRef" class="flex justify-center py-6">
        <div v-if="hasMorePosts || loadingMore" class="editorial-card">
          <div class="editorial-card__inner px-6 py-2.5 flex items-center gap-3 text-xs text-ink-secondary font-mono">
            <LoadingSpinner v-if="loadingMore" size="sm" />
            <span class="tabular-nums">{{ loadingMore ? 'Loading next publications...' : 'Scroll to load more' }}</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAboutStore } from '@/stores/about'
import { useBlogStore } from '@/stores/blog'
import { useCategoriesStore } from '@/stores/categories'
import { useHomeStore } from '@/stores/home'
import { useProjectsStore } from '@/stores/projects'
import BlogCard from '@/components/ui/BlogCard.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { getReadTimeMinutes, getWordCount } from '@/utils/readingTime'
import { applySeo } from '@/utils/seo'
import { getBlogSeoMeta } from '@/utils/seoPriority'

const blogStore = useBlogStore()
const homeStore = useHomeStore()
const { reveal } = useScrollReveal()
const blogGridRef = ref<HTMLElement | null>(null)
const aboutStore = useAboutStore()
const projectsStore = useProjectsStore()
const categoriesStore = useCategoriesStore()
const searchQuery = ref('')
const activeCategory = ref('')
const initialLoading = ref(blogStore.posts.length === 0)
const loadingMore = ref(false)
// Full catalog size from the API (the list itself only holds the loaded pages).
const catalogTotal = ref<number | null>(blogStore.posts.length || null)
const totalPosts = computed(() => catalogTotal.value ?? blogStore.posts.length)
const hasMorePosts = ref(false)
const currentPage = ref(1)
const pageSize = 24
const sentinelRef = ref<HTMLDivElement | null>(null)
let pageObserver: IntersectionObserver | null = null
let searchDebounce: ReturnType<typeof setTimeout> | null = null

const focusAreas = computed(() => {
  const counts: Record<string, number> = {}
  blogStore.posts.forEach((p) => {
    p.tags?.forEach((t) => {
      counts[t] = (counts[t] || 0) + 1
    })
    p.categories?.forEach((c) => {
      counts[c] = (counts[c] || 0) + 1
    })
  })
  const top = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([t]) => t)
  return top.length ? top.join(' · ') : 'Vue · TS · Architecture'
})

const readingMetric = computed(() => {
  if (!blogStore.posts.length) return 'Longform Editorial'
  const totalMinutes = blogStore.posts.reduce((acc, p) => {
    const mins = getWordCount(p.content) > 0
      ? getReadTimeMinutes(p.content, p.readTimeMinutes)
      : (p.readTimeMinutes || getReadTimeMinutes(p.excerpt))
    return acc + mins
  }, 0)
  const avgMins = Math.max(1, Math.round(totalMinutes / blogStore.posts.length))
  return `~${avgMins} min avg read`
})

function getMasonryLayout(index: number): 'featured' | 'tall' | 'wide' | 'standard' {
  if (index % 11 === 0) return 'featured'
  if (index % 5 === 0) return 'tall'
  if (index % 3 === 0) return 'wide'
  return 'standard'
}

function disconnectObserver(): void {
  pageObserver?.disconnect()
  pageObserver = null
}

function resetPagination(): void {
  currentPage.value = 1
  hasMorePosts.value = true
}

async function loadPosts(reset = false): Promise<void> {
  if (reset) {
    resetPagination()
  }

  const pagination = await blogStore.fetchPosts({
    page: currentPage.value,
    limit: pageSize,
    query: searchQuery.value,
    category: activeCategory.value,
    append: !reset && currentPage.value > 1,
  })

  if (pagination) {
    currentPage.value = pagination.page
    hasMorePosts.value = pagination.hasMore
    catalogTotal.value = pagination.total
  } else {
    hasMorePosts.value = false
  }
}

async function loadNextPage(): Promise<void> {
  if (loadingMore.value || !hasMorePosts.value) return

  loadingMore.value = true
  currentPage.value += 1
  const pagination = await blogStore.fetchPosts({
    page: currentPage.value,
    limit: pageSize,
    query: searchQuery.value,
    category: activeCategory.value,
    append: true,
  })

  if (pagination) {
    currentPage.value = pagination.page
    hasMorePosts.value = pagination.hasMore
    catalogTotal.value = pagination.total
  } else {
    hasMorePosts.value = false
  }

  loadingMore.value = false
}

function setupObserver(): void {
  disconnectObserver()

  if (!hasMorePosts.value || !sentinelRef.value || !('IntersectionObserver' in window)) return

  pageObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        void loadNextPage()
      }
    },
    { rootMargin: '400px 0px' },
  )

  pageObserver.observe(sentinelRef.value)
}

const blogCategoryOptions = computed(() => categoriesStore.categorySettings.blogCategories)

watch([searchQuery, activeCategory], () => {
  if (searchDebounce) clearTimeout(searchDebounce)
  searchDebounce = setTimeout(async () => {
    initialLoading.value = true
    await loadPosts(true)
    initialLoading.value = false
    await nextTick()
    setupObserver()
    if (blogGridRef.value && blogGridRef.value.children.length) {
      reveal(Array.from(blogGridRef.value.children), { y: 30, stagger: 0.08, duration: 0.65, scale: 0.98 })
    }
  }, 250)
})

onMounted(async () => {
  await Promise.all([
    categoriesStore.fetchCategories(),
    loadPosts(true),
    homeStore.homeData ? Promise.resolve() : homeStore.fetchHomeData(),
    aboutStore.aboutData ? Promise.resolve() : aboutStore.fetchAboutData(),
    projectsStore.projects.length ? Promise.resolve() : projectsStore.fetchProjects(),
  ])

  initialLoading.value = false
  await nextTick()
  setupObserver()
  if (blogGridRef.value && blogGridRef.value.children.length) {
    reveal(Array.from(blogGridRef.value.children), { y: 30, stagger: 0.08, duration: 0.65, scale: 0.98 })
  }

  applySeo({
    ...getBlogSeoMeta({
      posts: blogStore.posts,
      projects: projectsStore.projects,
      home: homeStore.homeData,
      about: aboutStore.aboutData,
    }),
    url: '/blog',
  })
})

onBeforeUnmount(() => {
  disconnectObserver()
  if (searchDebounce) clearTimeout(searchDebounce)
})
</script>
