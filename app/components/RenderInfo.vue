<script setup lang="ts">
import { generateDockerName } from '~/utils/docker-names'

defineProps<{
  title: string
  description: string
}>()

// Use useState so these values are preserved during client hydration.
// Plain expressions would re-execute on the client and produce fresh values
// on every page load, defeating ISR caching.
// Keys are prefixed with "render-info:" to avoid collisions with other state.
const route = useRoute()
const renderedAt = useState<string>(`render-info:rendered-at:${route.path}`, () => new Date().toISOString())
const randomName = useState<string>(`render-info:random-name:${route.path}`, () => generateDockerName())
const randomNumber = useState<number>(`render-info:random-number:${route.path}`, () => Math.floor(Math.random() * 10000))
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

        <div class="flex items-center gap-3">
          <UIcon
            name="i-lucide-hash"
            class="size-5 text-primary"
          />
          <div>
            <p class="text-sm font-medium text-muted">
              Random number
            </p>
            <p class="font-mono text-lg font-semibold text-highlighted">
              {{ randomNumber }}
            </p>
          </div>
        </div>

        <USeparator />

        <div class="flex items-center gap-3">
          <UIcon
            name="i-lucide-tag"
            class="size-5 text-primary"
          />
          <div>
            <p class="text-sm font-medium text-muted">
              Random name
            </p>
            <p class="font-mono text-lg font-semibold text-highlighted">
              {{ randomName }}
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
