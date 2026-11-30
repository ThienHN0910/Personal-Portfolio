import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBlogStore } from '@/stores/blog'
import { useProjectsStore } from '@/stores/projects'
import { applySeo, type SeoMetaInput } from '@/utils/seo'
import { getBlogDetailSeoMeta, getProjectDetailSeoMeta } from '@/utils/seoPriority'

type RouteSeoMeta = Pick<SeoMetaInput, 'title' | 'description' | 'keywords' | 'image' | 'type' | 'noindex'>

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: {
        seo: {
          title: 'Home',
          description: 'Portfolio of Hồ Ngọc Thiện (ThienHN) — Fresher / Junior Full-Stack Developer (.NET 8, Vue 3, TypeScript, Node.js, Docker).',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: {
        seo: {
          title: 'About Hồ Ngọc Thiện',
          description: 'Background of Hồ Ngọc Thiện: FPT University SE student (GPA 3.1/4.0, graduating Feb 2027), internships, contract work, and technical skills.',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/cv',
      name: 'cv-viewer',
      component: () => import('@/views/CvViewerView.vue'),
      meta: {
        seo: {
          title: 'Hồ Ngọc Thiện — Curriculum Vitae',
          description: 'Interactive PDF viewer and download for the Curriculum Vitae of Hồ Ngọc Thiện — Fresher / Junior Full-Stack Developer.',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/ProjectsView.vue'),
      meta: {
        seo: {
          title: 'Case Studies',
          description: 'Explore 12 full-stack case studies by Hồ Ngọc Thiện including ACVIS (DevSecOps SAST/DAST), Innovation-lab, G-Ops Hub, and Dev Assistant Bot.',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/projects/:slug',
      name: 'project-detail',
      component: () => import('@/views/ProjectDetailView.vue'),
      meta: {
        seo: {
          title: 'Case Study',
          description: 'Detailed full-stack case study with architecture notes, technologies, and repository links.',
          type: 'article',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('@/views/BlogView.vue'),
      meta: {
        seo: {
          title: 'Technical Articles',
          description: 'Read 11 technical articles by Hồ Ngọc Thiện covering ACVIS, .NET 8 CQRS, JWT security, Telegram vs Facebook bots, and AI workflows.',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('@/views/BlogPostView.vue'),
      meta: {
        seo: {
          title: 'Technical Article',
          description: 'In-depth technical article by Hồ Ngọc Thiện.',
          type: 'article',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
      meta: {
        seo: {
          title: 'Contact',
          description: 'Contact Hồ Ngọc Thiện (contact@thienhn.io.vn) for Fresher / Junior Full-Stack Developer roles, freelance projects, or collaboration.',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/PrivacyView.vue'),
      meta: {
        seo: {
          title: 'Privacy Policy',
          description: 'Privacy policy and telemetry data protection terms for the portfolio of Hồ Ngọc Thiện (ThienHN).',
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/auth/callback',
      name: 'auth-callback',
      component: () => import('@/views/AuthCallbackView.vue'),
      meta: {
        seo: {
          title: 'Auth Callback',
          description: 'Authentication callback route.',
          noindex: true,
        } satisfies RouteSeoMeta,
      },
    },
    {
      path: '/admin',
      component: () => import('@/components/admin/AdminLayout.vue'),
      meta: {
        seo: {
          title: 'Admin',
          description: 'Portfolio admin panel.',
          noindex: true,
        } satisfies RouteSeoMeta,
      },
      children: [
        {
          path: '',
          name: 'admin',
          component: () => import('@/views/admin/AdminDashboard.vue'),
        },
        {
          path: 'media',
          name: 'admin-media',
          component: () => import('@/views/admin/AdminMedia.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'analytics',
          name: 'admin-analytics',
          component: () => import('@/views/admin/AdminAnalytics.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'projects',
          name: 'admin-projects',
          component: () => import('@/views/admin/AdminProjects.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'blog',
          name: 'admin-blog',
          component: () => import('@/views/admin/AdminBlog.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'categories',
          name: 'admin-categories',
          component: () => import('@/views/admin/AdminCategories.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'messages',
          name: 'admin-messages',
          component: () => import('@/views/admin/AdminMessages.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'about',
          name: 'admin-about',
          component: () => import('@/views/admin/AdminAbout.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'appearance',
          name: 'admin-appearance',
          component: () => import('@/views/admin/AdminAppearance.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: {
        seo: {
          title: '404 - Page Not Found',
          description: 'The requested page could not be found.',
          noindex: true,
        } satisfies RouteSeoMeta,
      },
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isAdmin) {
    next('/admin')
  } else {
    next()
  }
})

router.afterEach((to) => {
  const routeSeo = (to.meta.seo || {}) as RouteSeoMeta
  const slugParam = typeof to.params.slug === 'string' ? to.params.slug : ''

  if (to.name === 'project-detail' && slugParam) {
    const cached = useProjectsStore().getCachedProject(slugParam)
    if (cached) {
      applySeo({ ...getProjectDetailSeoMeta(cached), url: to.path })
    } else if (!document.title || document.title === 'Hồ Ngọc Thiện (ThienHN) - Portfolio') {
      applySeo({ ...routeSeo, title: slugParam.replace(/-/g, ' '), url: to.path })
    }
  } else if (to.name === 'blog-post' && slugParam) {
    const cached = useBlogStore().getCachedPost(slugParam)
    if (cached) {
      applySeo({ ...getBlogDetailSeoMeta(cached), url: to.path })
    } else if (!document.title || document.title === 'Hồ Ngọc Thiện (ThienHN) - Portfolio') {
      applySeo({ ...routeSeo, title: slugParam.replace(/-/g, ' '), url: to.path })
    }
  } else {
    applySeo({
      ...routeSeo,
      url: to.path,
    })
  }

  if (!to.path.startsWith('/admin') && !to.path.startsWith('/auth/callback')) {
    const queryFrom = typeof to.query.from === 'string' ? to.query.from.trim() : ''
    if (queryFrom && typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem('cv_from', queryFrom)
      } catch {
        // Ignore storage errors
      }
    }

    let fromCompany = queryFrom
    if (!fromCompany && typeof sessionStorage !== 'undefined') {
      try {
        fromCompany = sessionStorage.getItem('cv_from') || ''
      } catch {
        fromCompany = ''
      }
    }

    import('@/stores/analytics').then(({ useAnalyticsStore }) => {
      const analyticsStore = useAnalyticsStore()
      void analyticsStore.trackVisit(to.fullPath || to.path, fromCompany)
    }).catch(() => {})
  }
})


export default router
