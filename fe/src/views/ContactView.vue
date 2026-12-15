<template>
  <div class="min-h-[100dvh] bg-transparent">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <!-- Header -->
      <div ref="headerCardRef" class="editorial-card">
        <div class="editorial-card__inner p-8 sm:p-12 flex flex-col justify-between gap-6">
          <div class="flex items-center justify-between gap-3">
            <span class="eyebrow-tag">
              <span class="status-dot"></span>
              Inquiries &amp; Collaboration
            </span>
            <span class="hidden sm:block font-mono text-[10px] text-ink-tertiary uppercase tracking-widest">
              Direct Contact
            </span>
          </div>

          <div class="space-y-3 max-w-2xl">
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] leading-[1.05] text-ink">
              Let's connect
              <span class="block italic text-ink-secondary mt-1">&amp; engineer together.</span>
            </h1>
            <p class="text-base text-ink-secondary leading-relaxed font-sans font-light">
              Open to Fresher / Junior Full-Stack Developer roles, freelance web projects, or technical collaboration. Send a direct message below.
            </p>
          </div>

          <div class="pt-4 border-t border-stroke flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-ink-secondary">
            <div v-for="item in contactItems" :key="item.label" class="flex items-center gap-1.5">
              <span class="text-ink-tertiary">{{ item.label }}:</span>
              <a v-if="item.href" :href="item.href" class="text-ink hover:underline">{{ item.value }}</a>
              <span v-else class="text-ink">{{ item.value }}</span>
            </div>
            <div v-if="canRevealPhone" class="flex items-center gap-2">
              <span class="text-ink-tertiary">Phone:</span>
              <a
                v-if="revealedPhone"
                :href="`tel:${revealedPhone.replace(/\s+/g, '')}`"
                class="text-ink hover:underline"
              >
                {{ revealedPhone }}
              </a>
              <button
                v-else
                type="button"
                class="px-2.5 py-0.5 rounded bg-bone border border-stroke text-[11px] text-ink-secondary hover:text-ink hover:border-ink/30 transition-colors active:scale-95"
                @click="handleRevealPhone"
              >
                Reveal phone
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Form & Info Grid -->
      <div ref="formCardRef" class="editorial-card">
        <div class="editorial-card__inner p-6 sm:p-10 space-y-8">
          <form class="space-y-5" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <!-- Name Input -->
              <div class="space-y-1.5">
                <label for="name" class="block text-[11px] font-mono text-ink-secondary uppercase tracking-wider">Full Name *</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  placeholder="Your full name"
                  required
                  class="w-full px-4 py-2.5 rounded-lg bg-bone border border-stroke text-ink placeholder-ink-tertiary font-sans text-sm focus:outline-none focus:border-ink/30 transition-all"
                />
              </div>

              <!-- Email Input -->
              <div class="space-y-1.5">
                <label for="email" class="block text-[11px] font-mono text-ink-secondary uppercase tracking-wider">Email Address *</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="email@example.com"
                  required
                  class="w-full px-4 py-2.5 rounded-lg bg-bone border border-stroke text-ink placeholder-ink-tertiary font-sans text-sm focus:outline-none focus:border-ink/30 transition-all"
                />
              </div>
            </div>

            <!-- Subject Input -->
            <div class="space-y-1.5">
              <label for="subject" class="block text-[11px] font-mono text-ink-secondary uppercase tracking-wider">Subject *</label>
              <input
                id="subject"
                v-model="form.subject"
                type="text"
                placeholder="Project inquiry / Opportunity"
                required
                class="w-full px-4 py-2.5 rounded-lg bg-bone border border-stroke text-ink placeholder-ink-tertiary font-sans text-sm focus:outline-none focus:border-ink/30 transition-all"
              />
            </div>

            <!-- Message Textarea -->
            <div class="space-y-1.5">
              <label for="message" class="block text-[11px] font-mono text-ink-secondary uppercase tracking-wider">Message *</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="6"
                maxlength="2000"
                placeholder="Details of your inquiry or technical project..."
                required
                class="w-full px-4 py-3 rounded-lg bg-bone border border-stroke text-ink placeholder-ink-tertiary font-sans text-sm focus:outline-none focus:border-ink/30 transition-all resize-y"
              />
            </div>

            <!-- Cloudflare Turnstile Container -->
            <div id="turnstile-container" class="min-h-[65px] flex items-center justify-center pt-2"></div>

            <!-- Error Alert -->
            <div v-if="contactStore.error" class="p-4 rounded-md bg-pastel-red border border-pastel-red-text/20 text-pastel-red-text text-xs font-mono">
              {{ contactStore.error }}
            </div>

            <!-- Success Alert -->
            <div v-if="contactStore.success" class="p-4 rounded-md bg-pastel-green border border-pastel-green-text/20 text-pastel-green-text text-xs font-mono flex items-center gap-2">
              <span class="text-sm">✓</span>
              <span>Your message has been sent successfully. I will get back to you shortly.</span>
            </div>

            <!-- Submit Button (Button in button) -->
            <button
              type="submit"
              class="group w-full py-3 px-6 rounded-md bg-ink text-surface font-sans font-medium text-sm flex items-center justify-center gap-3 active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
              :disabled="contactStore.loading"
              @mousemove="handleMagneticMove"
              @mouseleave="handleMagneticLeave"
            >
              <span>{{ contactStore.loading ? 'Sending message...' : 'Send Message' }}</span>
              <span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform duration-200">
                <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2.5 9.5 9.5 2.5M5 2.5h4.5V7"/>
                </svg>
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, nextTick } from 'vue'

import { useAboutStore } from '@/stores/about'
import { useContactStore } from '@/stores/contact'
import { useHomeStore } from '@/stores/home'
import { useMagnetic } from '@/composables/useMagnetic'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { getFooterContactItems, hasProtectedPhone, revealProtectedPhone } from '@/utils/aboutPresentation'
import { applySeo } from '@/utils/seo'
import { getContactSeoMeta } from '@/utils/seoPriority'

const contactStore = useContactStore()
const aboutStore = useAboutStore()
const homeStore = useHomeStore()
const { reveal } = useScrollReveal()
const { handleMagneticMove, handleMagneticLeave } = useMagnetic()
const headerCardRef = ref<HTMLElement | null>(null)
const formCardRef = ref<HTMLElement | null>(null)
const about = computed(() => aboutStore.aboutData)
const contactItems = computed(() => getFooterContactItems(about.value))
const canRevealPhone = computed(() => hasProtectedPhone(about.value))
const revealedPhone = ref('')

function handleRevealPhone(): void {
  revealedPhone.value = revealProtectedPhone(about.value)
}

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const turnstileToken = ref<string>('')
const turnstileWidgetId = ref<string | null>(null)

async function handleSubmit() {
  if (!turnstileToken.value) {
    contactStore.error = 'Please complete the CAPTCHA verification to submit the form'
    return
  }

  try {
    await contactStore.sendMessage({
      ...form,
      cfTurnstileResponse: turnstileToken.value
    })

    if (contactStore.success) {
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
    }
  } catch {
    // contactStore.error already holds the message shown in the form.
  } finally {
    // A Turnstile token is single-use: always reset so the user can retry without reloading.
    if ((window as any).turnstile && turnstileWidgetId.value !== null) {
      (window as any).turnstile.reset(turnstileWidgetId.value)
      turnstileToken.value = ''
    }
  }
}

onMounted(async () => {
  await Promise.all([
    aboutStore.aboutData ? Promise.resolve() : aboutStore.fetchAboutData(),
    homeStore.homeData ? Promise.resolve() : homeStore.fetchHomeData(),
  ])

  await nextTick()
  if (headerCardRef.value) {
    reveal(headerCardRef.value, { y: 24, duration: 0.65 })
  }
  if (formCardRef.value) {
    reveal(formCardRef.value, { y: 30, duration: 0.75, delay: 0.1 })
  }

  applySeo({
    ...getContactSeoMeta({
      about: aboutStore.aboutData,
      home: homeStore.homeData,
    }),
    url: '/contact',
  })

  const initTurnstile = () => {
    if ((window as any).turnstile) {
      const widgetId = (window as any).turnstile.render('#turnstile-container', {
        sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
        callback: (token: string) => {
          turnstileToken.value = token
          contactStore.error = null
        },
        'error-callback': () => {
          contactStore.error = 'CAPTCHA error. Please refresh the page and try again.'
        }
      })
      turnstileWidgetId.value = widgetId
    }
  }

  if ((window as any).turnstile) {
    initTurnstile()
  } else {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.defer = true
    script.onload = () => {
      initTurnstile()
    }
    document.head.appendChild(script)
  }
})
</script>
