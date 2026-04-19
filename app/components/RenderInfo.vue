<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()

// Use useState so these values are preserved during client hydration.
// Plain expressions would re-execute on the client and produce fresh values
// on every page load, defeating ISR caching.
const route = useRoute()
const renderedAt = useState<string>(`rendered-at-${route.path}`, () => new Date().toISOString())

const adjectives = [
  'admiring', 'adoring', 'affectionate', 'agitated', 'amazing', 'angry', 'awesome', 'blissful',
  'bold', 'boring', 'brave', 'busy', 'charming', 'clever', 'cool', 'compassionate', 'competent',
  'condescending', 'confident', 'cranky', 'crazy', 'dazzling', 'determined', 'distracted',
  'dreamy', 'eager', 'ecstatic', 'elastic', 'elated', 'elegant', 'eloquent', 'epic', 'exciting',
  'fervent', 'festive', 'flamboyant', 'focused', 'friendly', 'frosty', 'funny', 'gallant',
  'gifted', 'goofy', 'gracious', 'great', 'happy', 'hardcore', 'heuristic', 'hopeful', 'hungry',
  'infallible', 'inspiring', 'intelligent', 'interesting', 'jolly', 'jovial', 'keen', 'kind',
  'laughing', 'loving', 'lucid', 'magical', 'mystifying', 'modest', 'musing', 'naughty',
  'nervous', 'nice', 'nifty', 'nostalgic', 'objective', 'optimistic', 'peaceful', 'pedantic',
  'pensive', 'practical', 'priceless', 'quirky', 'quizzical', 'recursing', 'relaxed', 'reverent',
  'romantic', 'sad', 'serene', 'sharp', 'silly', 'sleepy', 'stoic', 'strange', 'stupefied',
  'suspicious', 'sweet', 'tender', 'thirsty', 'trusting', 'unruffled', 'upbeat', 'vibrant',
  'vigilant', 'vigorous', 'wizardly', 'wonderful', 'xenodochial', 'youthful', 'zealous', 'zen'
]
const names = [
  'albattani', 'allen', 'archimedes', 'babbage', 'bell', 'bohr', 'brattain', 'carson', 'cerf',
  'chatelet', 'colden', 'curie', 'darwin', 'davinci', 'diffie', 'dijkstra', 'dubinsky',
  'easley', 'edison', 'einstein', 'elgamal', 'engelbart', 'euclid', 'euler', 'faraday',
  'feistel', 'fermat', 'feynman', 'franklin', 'gagarin', 'galileo', 'galois', 'goldberg',
  'goldstine', 'goodall', 'haibt', 'hamilton', 'hawking', 'hellman', 'heisenberg', 'hermann',
  'herschel', 'hodgkin', 'hofstadter', 'hoover', 'hopper', 'hugle', 'hypatia', 'jackson',
  'jepsen', 'joliot', 'jones', 'kalam', 'kare', 'keller', 'kepler', 'khorana', 'kilby',
  'kirch', 'knuth', 'lalande', 'lamarr', 'leakey', 'leavitt', 'lichterman', 'liskov',
  'lovelace', 'lumiere', 'mahavira', 'matsumoto', 'maxwell', 'mayer', 'mccarthy', 'mcclintock',
  'mclaren', 'meitner', 'meninsky', 'merkle', 'mirzakhani', 'morse', 'moser', 'napier',
  'nash', 'neumann', 'newton', 'nightingale', 'nobel', 'noether', 'northcutt', 'panini',
  'pare', 'pascal', 'pasteur', 'perlman', 'pike', 'poincare', 'ptolemy', 'raman', 'ride',
  'ritchie', 'rosalind', 'rubin', 'saha', 'sammet', 'sanderson', 'shamir', 'shannon',
  'shirley', 'snyder', 'spence', 'stonebraker', 'swanson', 'swartz', 'tesla', 'thompson',
  'torvalds', 'turing', 'villani', 'volhard', 'wescoff', 'wilbur', 'wiles', 'williams',
  'wilson', 'wing', 'wozniak', 'wright', 'yalow', 'yonath'
]

const randomName = useState<string>(`random-name-${route.path}`, () => {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
  const name = names[Math.floor(Math.random() * names.length)]
  return `${adj}-${name}`
})
const randomNumber = useState<number>(`random-number-${route.path}`, () => Math.floor(Math.random() * 10000))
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
