<script setup lang="ts">
useSeoMeta({
  title: 'ISR - Pre-rendered at Build Time',
  description: 'This page is generated at build time and revalidated every 15 seconds via ISR.'
})

const configCode = `// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    // Generated at build time, then revalidated
    // every 15 seconds in the background
    '/isr-prerendered': { isr: 15 }
  },
  nitro: {
    prerender: {
      routes: ['/', '/isr-prerendered']
      //         ^^^^^^^^^^^^^^^^^^
      //  This route IS in the prerender list
    }
  }
})`
</script>

<template>
  <UPageSection>
    <div class="mx-auto flex max-w-3xl flex-col gap-10">
      <UBadge
        label="Pre-rendered at build time"
        color="primary"
        variant="subtle"
        size="lg"
      />

      <RenderInfo
        title="ISR Page (Pre-rendered)"
        description="This page was generated at build time. The first visitor gets an instant cache hit. After 15 seconds, Vercel regenerates it in the background."
      />

      <div class="flex flex-col gap-4">
        <h3 class="text-lg font-semibold text-highlighted">
          How it works
        </h3>

        <div class="flex flex-col gap-3">
          <UAlert
            title="Step 1: Build time"
            description="Nuxt generates this page during `nuxt build` because '/isr-prerendered' is listed in `nitro.prerender.routes`. The HTML is cached on Vercel's edge."
            icon="i-lucide-hammer"
            color="primary"
            variant="subtle"
          />
          <UAlert
            title="Step 2: Serve from cache"
            description="Every request within the 15-second window returns the cached HTML instantly. No server-side rendering happens."
            icon="i-lucide-zap"
            color="success"
            variant="subtle"
          />
          <UAlert
            title="Step 3: Background revalidation"
            description="After 15 seconds, the next request triggers a background regeneration. The stale page is served immediately while the new version is built. Subsequent requests get the fresh page."
            icon="i-lucide-refresh-cw"
            color="warning"
            variant="subtle"
          />
        </div>
      </div>

      <div class="flex flex-col gap-4">
        <h3 class="text-lg font-semibold text-highlighted">
          Configuration
        </h3>
        <CodeBlock
          filename="nuxt.config.ts"
          :code="configCode"
        />
        <p class="text-sm text-muted">
          The key difference with the other ISR page: this route is listed in
          <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-highlighted">nitro.prerender.routes</code>,
          so it gets generated during the build. The first visitor never waits for SSR.
        </p>
      </div>

      <div class="flex gap-3">
        <UButton
          label="View non-prerendered ISR"
          to="/isr-on-demand"
          variant="subtle"
          trailing-icon="i-lucide-arrow-right"
        />
        <UButton
          label="Back to overview"
          to="/"
          color="neutral"
          variant="ghost"
        />
      </div>
    </div>
  </UPageSection>
</template>
