<script setup lang="ts">
useSeoMeta({
  title: 'ISR - Generated on First Request',
  description: 'This page is NOT pre-rendered at build time. It is generated on the first request, then cached and revalidated every 15 seconds.'
})

const revalidating = ref(false)
const revalidationResult = ref<{ success: boolean, message: string } | null>(null)

async function triggerRevalidation() {
  revalidating.value = true
  revalidationResult.value = null

  try {
    const result = await $fetch('/api/revalidate', {
      method: 'POST',
      body: { path: '/isr-on-demand' }
    })
    revalidationResult.value = { success: true, message: result.message }
  } catch {
    revalidationResult.value = {
      success: false,
      message: 'Failed to trigger revalidation. Make sure BYPASS_TOKEN is set and the app is deployed on Vercel.'
    }
  } finally {
    revalidating.value = false
  }
}

const configCode = `// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    // Generated on first request, then revalidated
    // every 15 seconds in the background
    '/isr-on-demand': { isr: 15 }
  },
  nitro: {
    prerender: {
      routes: ['/', '/isr-prerendered']
      // Note: '/isr-on-demand' is NOT listed here
      // so it won't be generated at build time
    }
  }
})`

const revalidateCode = `// server/api/revalidate.post.ts
export default defineEventHandler(async (event) => {
  const { path } = await readBody(event)
  const { bypassToken } = useRuntimeConfig(event)
  // bypassToken is set via NUXT_BYPASS_TOKEN env var

  // On-demand revalidation on Vercel:
  // Send a HEAD request with x-prerender-revalidate header
  const requestUrl = getRequestURL(event)
  const baseUrl = \`\${requestUrl.protocol}//\${requestUrl.host}\`
  await fetch(\`\${baseUrl}\${path}\`, {
    method: 'HEAD',
    headers: {
      'x-prerender-revalidate': bypassToken
    }
  })

  return { revalidated: true }
})`

const curlCode = `# Revalidate via curl (production only)
curl -I \\
  -H "x-prerender-revalidate: YOUR_BYPASS_TOKEN" \\
  https://your-app.vercel.app/isr-on-demand`
</script>

<template>
  <UPageSection>
    <div class="mx-auto flex max-w-3xl flex-col gap-10">
      <UBadge
        label="Generated on first request"
        color="warning"
        variant="subtle"
        size="lg"
      />

      <RenderInfo
        title="ISR Page (Not Pre-rendered)"
        description="This page was NOT generated at build time. The first visitor triggers SSR, and the result is cached. After that, it behaves identically to the pre-rendered ISR page."
      >
        <UCard>
          <div class="flex flex-col gap-4">
            <p class="text-sm text-muted">
              Click the button below to trigger on-demand revalidation. This calls the
              <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-highlighted">/api/revalidate</code>
              endpoint which sends the
              <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-highlighted">x-prerender-revalidate</code>
              header to Vercel.
            </p>

            <div class="flex items-center gap-4">
              <UButton
                label="Revalidate now"
                icon="i-lucide-refresh-cw"
                :loading="revalidating"
                color="warning"
                @click="triggerRevalidation"
              />
              <p
                v-if="revalidationResult"
                class="text-sm"
                :class="revalidationResult.success ? 'text-success' : 'text-error'"
              >
                {{ revalidationResult.message }}
              </p>
            </div>

            <UAlert
              title="Note"
              description="On-demand revalidation only works on Vercel in production. In local dev, pages are always server-rendered on every request."
              icon="i-lucide-info"
              color="neutral"
              variant="outline"
            />
          </div>
        </UCard>
      </RenderInfo>

      <div class="flex flex-col gap-4">
        <h3 class="text-lg font-semibold text-highlighted">
          How it works
        </h3>

        <div class="flex flex-col gap-3">
          <UAlert
            title="Step 1: First request (cache miss)"
            description="Because this route is NOT in `nitro.prerender.routes`, no HTML exists at deploy time. The first visitor triggers server-side rendering. This request is slower."
            icon="i-lucide-hourglass"
            color="warning"
            variant="subtle"
          />
          <UAlert
            title="Step 2: Cache the result"
            description="Vercel caches the rendered HTML on the edge. All subsequent requests within the 15-second window return this cached version instantly."
            icon="i-lucide-database"
            color="success"
            variant="subtle"
          />
          <UAlert
            title="Step 3: Background revalidation (same as pre-rendered)"
            description="After 15 seconds, the next request triggers background regeneration. The stale page is served while the fresh one is being built."
            icon="i-lucide-refresh-cw"
            color="primary"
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
      </div>

      <USeparator label="On-Demand Revalidation" />

      <div class="flex flex-col gap-4">
        <h3 class="text-lg font-semibold text-highlighted">
          Trigger on-demand revalidation
        </h3>
        <p class="text-sm text-muted">
          Instead of waiting for the 15-second TTL, you can purge the cache immediately.
          On Vercel, this uses the
          <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-highlighted">x-prerender-revalidate</code>
          header with a bypass token.
        </p>

        <CodeBlock
          filename="server/api/revalidate.post.ts"
          :code="revalidateCode"
        />

        <CodeBlock
          filename="Terminal"
          :code="curlCode"
        />
      </div>

      <div class="flex gap-3">
        <UButton
          label="View pre-rendered ISR"
          to="/isr-prerendered"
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
