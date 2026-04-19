<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()

// Use useState so the server-rendered timestamp is preserved during client
// hydration. A plain `new Date()` would re-execute on the client and produce
// a fresh timestamp on every page load, defeating ISR caching.
const route = useRoute()
const renderedAt = useState<string>(`rendered-at-${route.path}`, () => new Date().toISOString())
</script>

<template>
  <div class="flex flex-col gap-6">
    <div>
      <h2 class="text-2xl font-bold text-highlighted">
        {{ title }}
      </h2>
      <p class="mt-1 text-muted">
        {{ description }}
      </p>
    </div>

    <UCard>
      <div class="flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <UIcon
            name="i-lucide-clock"
            class="size-5 text-primary"
          />
          <div>
            <p class="text-sm font-medium text-muted">
              Rendered at (server time)
            </p>
            <p class="font-mono text-lg font-semibold text-highlighted">
              {{ renderedAt }}
            </p>
          </div>
        </div>

        <USeparator />

        <p class="text-sm text-muted">
          Reload this page multiple times. If the timestamp stays the same, you are seeing a
          <strong class="text-highlighted">cached (ISR) response</strong>. Once the 15-second
          revalidation window elapses, Vercel regenerates the page in the background and
          subsequent requests will show the new timestamp.
        </p>
      </div>
    </UCard>
  </div>
</template>
