<script setup lang="ts">
defineProps<{
  filename: string
  code: string
  language?: string
}>()
</script>

<template>
  <div class="flex flex-col gap-1">
    <div class="flex items-center gap-2 rounded-t-lg bg-elevated px-4 py-2">
      <UIcon
        name="i-lucide-file-code"
        class="size-4 text-muted"
      />
      <span class="font-mono text-xs text-muted">{{ filename }}</span>
    </div>
    <pre
      class="overflow-x-auto rounded-b-lg bg-elevated p-4 font-mono text-sm leading-relaxed text-highlighted"
    ><code>{{ code }}</code></pre>
  </div>
</template>
