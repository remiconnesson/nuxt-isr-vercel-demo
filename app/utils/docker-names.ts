/**
 * Docker-style random name generator data.
 * Adjective + scientist/notable-person surname, e.g. "eager-einstein".
 */

export const ADJECTIVES = [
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
] as const

export const NAMES = [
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
] as const

export function generateDockerName(): string {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]
  const name = NAMES[Math.floor(Math.random() * NAMES.length)]
  return `${adj}-${name}`
}
