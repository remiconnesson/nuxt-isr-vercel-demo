<script setup lang="ts">
useSeoMeta({
  title: 'Nuxt ISR Demo - Incremental Static Regeneration on Vercel',
  description: 'A pedagogical demonstration of ISR (Incremental Static Regeneration) with Nuxt on Vercel: time-based revalidation, on-demand revalidation, pre-rendered vs on-first-request.'
})

const fullConfigCode = `// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    // Pure static: generated once at build, never changes
    '/': { prerender: true },

    // ISR (pre-rendered): built at deploy, revalidated every 15s
    '/isr-prerendered': { isr: 15 },

    // ISR (on-demand): built on first request, revalidated every 15s
    '/isr-on-demand': { isr: 15 }
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      // Only these routes are generated at build time
      routes: ['/', '/isr-prerendered']
    }
  }
})`

const revalidateCode = `// server/api/revalidate.post.ts
export default defineEventHandler(async (event) => {
  const { path } = await readBody(event)
  const { bypassToken } = useRuntimeConfig(event)
  // bypassToken is set via NUXT_BYPASS_TOKEN env var

  // Vercel-specific: purge the ISR cache for a path
  const requestUrl = getRequestURL(event)
  const baseUrl = \`\${requestUrl.protocol}//\${requestUrl.host}\`
  await fetch(\`\${baseUrl}\${path}\`, {
    method: 'HEAD',
    headers: { 'x-prerender-revalidate': bypassToken }
  })

  return { revalidated: true, path }
})`
</script>

<template>
  <div>
    <UPageHero
      title="Nuxt ISR on Vercel"
      description="Incremental Static Regeneration lets you build static pages that automatically refresh. This demo shows time-based (15s) and on-demand revalidation with two ISR pages: one pre-rendered at build time, one generated on first request."
      :links="[
        {
          label: 'ISR Pre-rendered',
          to: '/isr-prerendered',
          trailingIcon: 'i-lucide-arrow-right',
          size: 'xl'
        },
        {
          label: 'ISR On-demand',
          to: '/isr-on-demand',
          trailingIcon: 'i-lucide-arrow-right',
          size: 'xl',
          color: 'neutral',
          variant: 'subtle'
        }
      ]"
    />

    <UPageSection
      id="what-is-isr"
      headline="Concept"
      title="What is ISR?"
      description="ISR combines the best of static generation (SSG) and server-side rendering (SSR). Pages are pre-built for instant loading, then automatically refreshed in the background."
    >
      <div class="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        <UCard>
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-file-check"
                class="size-5 text-primary"
              />
              <h3 class="font-semibold text-highlighted">
                Static (SSG)
              </h3>
            </div>
            <p class="text-sm text-muted">
              Pages generated at build time. Blazing fast, but content is frozen until the next deploy.
            </p>
            <UBadge
              label="prerender: true"
              color="neutral"
              variant="subtle"
              class="self-start font-mono text-xs"
            />
          </div>
        </UCard>

        <UCard>
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-refresh-cw"
                class="size-5 text-primary"
              />
              <h3 class="font-semibold text-highlighted">
                ISR
              </h3>
            </div>
            <p class="text-sm text-muted">
              Pages are cached like static, but automatically regenerated after a set interval. Best of both worlds.
            </p>
            <UBadge
              label="isr: 15"
              color="primary"
              variant="subtle"
              class="self-start font-mono text-xs"
            />
          </div>
        </UCard>

        <UCard>
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-server"
                class="size-5 text-primary"
              />
              <h3 class="font-semibold text-highlighted">
                SSR
              </h3>
            </div>
            <p class="text-sm text-muted">
              Pages rendered on every request. Always fresh, but slower because each request runs server-side code.
            </p>
            <UBadge
              label="(default)"
              color="neutral"
              variant="subtle"
              class="self-start font-mono text-xs"
            />
          </div>
        </UCard>
      </div>
    </UPageSection>

    <UPageSection
      id="demo-pages"
      headline="Live Demo"
      title="Two ISR pages, two strategies"
      description="Both pages use ISR with a 15-second revalidation window, but they differ in when the first render happens."
    >
      <div class="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <UCard>
          <div class="flex flex-col gap-4">
            <UBadge
              label="Pre-rendered at build"
              color="primary"
              variant="subtle"
              class="self-start"
            />
            <h3 class="text-lg font-semibold text-highlighted">
              /isr-prerendered
            </h3>
            <p class="text-sm text-muted">
              Generated during
              <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">nuxt build</code>.
              The first visitor gets an instant cache hit. No cold start.
            </p>
            <p class="text-sm text-muted">
              <strong class="text-highlighted">Use case:</strong> Popular pages, landing pages, product pages you know will get traffic immediately.
            </p>
            <UButton
              label="Visit page"
              to="/isr-prerendered"
              trailing-icon="i-lucide-arrow-right"
              class="self-start"
            />
          </div>
        </UCard>

        <UCard>
          <div class="flex flex-col gap-4">
            <UBadge
              label="Generated on first request"
              color="warning"
              variant="subtle"
              class="self-start"
            />
            <h3 class="text-lg font-semibold text-highlighted">
              /isr-on-demand
            </h3>
            <p class="text-sm text-muted">
              NOT generated at build time. The first visitor triggers SSR, and the result is cached. Subsequent requests are served from cache.
            </p>
            <p class="text-sm text-muted">
              <strong class="text-highlighted">Use case:</strong> Long-tail pages (e.g. user profiles, old blog posts) where pre-rendering everything would slow down builds.
            </p>
            <UButton
              label="Visit page"
              to="/isr-on-demand"
              trailing-icon="i-lucide-arrow-right"
              color="neutral"
              variant="subtle"
              class="self-start"
            />
          </div>
        </UCard>
      </div>
    </UPageSection>

    <UPageSection
      id="how-it-works"
      headline="Deep Dive"
      title="The ISR request lifecycle"
      description="Understanding what happens at each stage helps you choose the right caching strategy."
    >
      <div class="mx-auto flex max-w-3xl flex-col gap-6">
        <div class="flex flex-col gap-4">
          <div class="flex items-start gap-4">
            <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-inverted">
              1
            </div>
            <div>
              <h4 class="font-semibold text-highlighted">
                Build / First Request
              </h4>
              <p class="text-sm text-muted">
                The page is rendered to HTML. If it is in the prerender list, this happens during
                <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">nuxt build</code>.
                Otherwise, it happens when the first visitor requests the page.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-inverted">
              2
            </div>
            <div>
              <h4 class="font-semibold text-highlighted">
                Cache HIT (0 - 15s)
              </h4>
              <p class="text-sm text-muted">
                All requests within the revalidation window return the cached HTML instantly from Vercel&apos;s edge CDN.
                No server code runs. Response headers show
                <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">x-vercel-cache: HIT</code>.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-inverted">
              3
            </div>
            <div>
              <h4 class="font-semibold text-highlighted">
                STALE (after 15s)
              </h4>
              <p class="text-sm text-muted">
                The first request after 15s still returns the stale cached page (fast!), but triggers a background regeneration.
                Response headers show
                <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">x-vercel-cache: STALE</code>.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-inverted">
              4
            </div>
            <div>
              <h4 class="font-semibold text-highlighted">
                Fresh Cache
              </h4>
              <p class="text-sm text-muted">
                Once the background regeneration completes, the new HTML replaces the stale version.
                The next request gets the fresh page and the cycle restarts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      id="configuration"
      headline="Code"
      title="Full configuration"
      description="Everything you need in your nuxt.config.ts and server API to enable ISR with both time-based and on-demand revalidation."
    >
      <div class="mx-auto flex max-w-3xl flex-col gap-8">
        <div class="flex flex-col gap-3">
          <h3 class="text-lg font-semibold text-highlighted">
            Route Rules (time-based ISR)
          </h3>
          <CodeBlock
            filename="nuxt.config.ts"
            :code="fullConfigCode"
          />
        </div>

        <div class="flex flex-col gap-3">
          <h3 class="text-lg font-semibold text-highlighted">
            On-demand Revalidation API
          </h3>
          <p class="text-sm text-muted">
            To purge the ISR cache without waiting for the TTL, Vercel supports an
            <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">x-prerender-revalidate</code>
            header. Set a
            <code class="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">BYPASS_TOKEN</code>
            environment variable in your Vercel project, then call your API route.
          </p>
          <CodeBlock
            filename="server/api/revalidate.post.ts"
            :code="revalidateCode"
          />
        </div>

        <UAlert
          title="Key differences: isr vs swr vs prerender"
          icon="i-lucide-lightbulb"
          color="primary"
          variant="subtle"
        >
          <template #description>
            <ul class="mt-2 flex list-disc flex-col gap-1 pl-4 text-sm">
              <li>
                <code class="font-mono text-xs">prerender: true</code> - Pure static. Generated once at build. Never changes until redeployed.
              </li>
              <li>
                <code class="font-mono text-xs">isr: 15</code> - Static + revalidation. Cached on the edge, regenerated in the background every 15s. On Vercel, supports on-demand purging.
              </li>
              <li>
                <code class="font-mono text-xs">swr: 3600</code> - Similar to ISR but uses Nitro&apos;s built-in SWR cache. Works on any hosting, not just Vercel.
              </li>
              <li>
                <code class="font-mono text-xs">ssr: false</code> - Client-side only. No server rendering. The page is a SPA shell.
              </li>
            </ul>
          </template>
        </UAlert>
      </div>
    </UPageSection>

    <UPageSection>
      <UPageCTA
        title="Try the ISR pages yourself"
        description="Open the ISR pages, watch the timestamps, reload after 15 seconds, and see ISR in action."
        variant="subtle"
        :links="[
          {
            label: 'ISR Pre-rendered',
            to: '/isr-prerendered',
            trailingIcon: 'i-lucide-arrow-right',
            color: 'neutral'
          },
          {
            label: 'ISR On-demand',
            to: '/isr-on-demand',
            trailingIcon: 'i-lucide-arrow-right',
            color: 'neutral',
            variant: 'outline'
          }
        ]"
      />
    </UPageSection>
  </div>
</template>
