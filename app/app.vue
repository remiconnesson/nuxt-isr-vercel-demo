<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Nuxt ISR Demo'
const description = 'A pedagogical demonstration of Incremental Static Regeneration (ISR) with Nuxt on Vercel. Time-based revalidation, on-demand revalidation, pre-rendered vs on-first-request.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterCard: 'summary_large_image'
})

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: 'ISR Pre-rendered',
    to: '/isr-prerendered',
    icon: 'i-lucide-hammer'
  },
  {
    label: 'ISR On-demand',
    to: '/isr-on-demand',
    icon: 'i-lucide-refresh-cw'
  }
])
</script>

<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink
          to="/"
          class="flex items-center gap-2"
        >
          <UIcon
            name="i-lucide-layers"
            class="size-6 text-primary"
          />
          <span class="font-semibold text-highlighted">Nuxt ISR Demo</span>
        </NuxtLink>
      </template>

      <UNavigationMenu :items="navItems" />

      <template #right>
        <UColorModeButton />
        <UButton
          to="https://vercel.com/docs/incremental-static-regeneration"
          target="_blank"
          label="Vercel ISR Docs"
          icon="i-lucide-external-link"
          color="neutral"
          variant="ghost"
          size="sm"
        />
      </template>

      <template #body>
        <UNavigationMenu
          :items="navItems"
          orientation="vertical"
          class="-mx-2.5"
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <USeparator />

    <UFooter>
      <template #left>
        <p class="text-sm text-muted">
          Nuxt ISR Demo &mdash; Built with Nuxt UI
        </p>
      </template>

      <template #right>
        <UButton
          to="https://github.com/remiconnesson/nuxt-isr-vercel-demo"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UFooter>
  </UApp>
</template>
