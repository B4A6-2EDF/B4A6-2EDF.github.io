/**
 * Hookline assistant — knowledge base
 * ------------------------------------------------------------
 * A dependency-free, always-on assistant for the site. Edit the
 * `intents` below to change what the chat can answer. Everything
 * is matched locally in the browser (no API key, no server).
 *
 * To connect a real LLM later, replace `answerFor` with a call to
 * your own endpoint (see README → "Upgrading the chat").
 */

export const EMAIL = 'hello@hookline.studio'

export type ChatLink = { label: string; href: string }

export type ChatReply = {
  text: string
  links?: ChatLink[]
}

type Intent = {
  id: string
  /** Words or phrases that should trigger this answer. */
  keywords: string[]
  answer: string
  links?: ChatLink[]
}

export const quickReplies = [
  'Pricing',
  'Turnaround',
  'How it works',
  'See the work',
  'Talk to a human',
]

const intents: Intent[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'yo', 'howdy', 'good morning', 'good afternoon', 'good evening'],
    answer:
      "Hey — I'm the Hookline assistant. Ask me about pricing, timelines, the process, or what you actually get. I'm here 24/7.",
  },
  {
    id: 'pricing',
    keywords: [
      'price',
      'pricing',
      'cost',
      'budget',
      'how much',
      'rate',
      'rates',
      'quote',
      'expensive',
      'cheap',
      'afford',
      'packages',
      'plans',
      'plan',
      'tiers',
      'starter',
      'growth',
      'scale',
    ],
    answer:
      'Three ways to work together: Starter is $390 for one ad, Growth is $1,190 for three ads, and Scale is $2,900/month for eight ads plus weekly testing. Custom scopes get a fixed quote before anything starts.',
    links: [
      { label: 'See pricing', href: '#pricing' },
      { label: 'Get a quote', href: '#contact' },
    ],
  },
  {
    id: 'turnaround',
    keywords: [
      'turnaround',
      'how fast',
      'how long',
      'delivery',
      'deliver',
      'deadline',
      'rush',
      'timeline',
      'when',
      'speed',
      '72',
      'days',
      'weeks',
    ],
    answer:
      'First cut in 72 hours on retainers, and five working days on one-off projects. Rush delivery is available for a 30% fee, subject to capacity at the time you book.',
    links: [{ label: 'Check availability', href: '#contact' }],
  },
  {
    id: 'process',
    keywords: [
      'process',
      'how it works',
      'how do you work',
      'steps',
      'workflow',
      'brief',
      'concept',
      'concepts',
      'revision',
      'revisions',
      'feedback',
      'rounds',
    ],
    answer:
      'Four steps: a 30-minute brief, concepts and hooks within 48 hours, production across 3 days, then platform-ready delivery. Revisions are included — 2 rounds on Starter, 3 on Growth, and ongoing iteration on Scale.',
    links: [{ label: 'See the process', href: '#process' }],
  },
  {
    id: 'services',
    keywords: [
      'service',
      'services',
      'what do you do',
      'what do you make',
      'deliverable',
      'deliverables',
      'ugc',
      'ads',
      'ad',
      'video',
      'videos',
      'creative',
    ],
    answer:
      'Everything from concept to final cut: angle research and hooks, AI creator casting, edit and sound design, plus testing guidance. You get native-feeling UGC ads, not template renders.',
    links: [{ label: 'Explore services', href: '#services' }],
  },
  {
    id: 'ai',
    keywords: [
      'ai',
      'artificial',
      'real',
      'fake',
      'actor',
      'actors',
      'creator',
      'creators',
      'uncanny',
      'authentic',
      'authenticity',
      'quality',
      'render',
      'cgi',
    ],
    answer:
      "AI UGC uses generative video and voice to create creator-style ads without booking real creators. It should look native to the feed — I control casting, lighting, pacing and sound, and every frame is reviewed. If a take feels uncanny, it doesn't ship.",
    links: [{ label: 'See the work', href: '#work' }],
  },
  {
    id: 'platforms',
    keywords: [
      'platform',
      'platforms',
      'tiktok',
      'instagram',
      'reels',
      'facebook',
      'meta',
      'youtube',
      'shorts',
      'aspect',
      'format',
      'formats',
      'export',
      'exports',
      'vertical',
      'square',
      'captions',
      'subtitles',
      'sound',
    ],
    answer:
      'TikTok, Instagram Reels, Facebook, YouTube Shorts and app campaigns. Exports come in 9:16, 4:5, 1:1 and 16:9 on request, always with captions and sound design for muted autoplay.',
  },
  {
    id: 'rights',
    keywords: [
      'own',
      'owner',
      'ownership',
      'rights',
      'license',
      'licensing',
      'usage',
      'legal',
      'exclusive',
      'exclusivity',
      'competitor',
    ],
    answer:
      'You own the ads outright. Full paid and organic usage rights are included with no extra licensing fees, and the AI creator likenesses used in your ads are cleared for commercial use.',
  },
  {
    id: 'product',
    keywords: [
      'product',
      'sample',
      'ship',
      'shipping',
      'photo',
      'photos',
      'footage',
      'physical',
      'send',
      'materials',
      'brief',
    ],
    answer:
      'A product photo and a few details about the offer are enough to start. If you have the physical product on hand, sending one helps me match it more accurately — but it is not required.',
  },
  {
    id: 'results',
    keywords: [
      'results',
      'roas',
      'performance',
      'profitable',
      'profit',
      'cpa',
      'conversion',
      'conversions',
      'ctr',
      'case study',
      'case studies',
      'proof',
      'data',
      'metrics',
      'benchmarks',
    ],
    answer:
      'Recent campaigns run 2.9×–5.2× ROAS with 29–41% lower CPA. The honest caveat: results depend on your offer, creative volume and spend — the first job is finding a hook that holds attention.',
    links: [{ label: 'See case studies', href: '#work' }],
  },
  {
    id: 'niches',
    keywords: [
      'niche',
      'niches',
      'industry',
      'industries',
      'category',
      'categories',
      'skincare',
      'supplements',
      'fitness',
      'app',
      'apps',
      'saas',
      'ecommerce',
      'e-commerce',
      'dtc',
      'beauty',
      'wellness',
      'coffee',
      'travel',
      'b2b',
      'brand',
      'brands',
    ],
    answer:
      "Most work is DTC: skincare, supplements, wellness, fitness, apps, food and drink, travel gear. If your product has a clear offer and a real objection to overcome, it's a fit.",
    links: [{ label: 'See case studies', href: '#work' }],
  },
  {
    id: 'work',
    keywords: ['work', 'portfolio', 'example', 'examples', 'case', 'showreel', 'campaign', 'campaigns'],
    answer:
      'The portfolio covers supplements, fitness, skincare, coffee, travel gear and wellness. Every study shows the angle, the deliverables and the numbers behind it.',
    links: [{ label: 'Open the portfolio', href: '#work' }],
  },
  {
    id: 'start',
    keywords: [
      'start',
      'starting',
      'book',
      'booking',
      'call',
      'contact',
      'email',
      'hire',
      'work with',
      'onboard',
      'availability',
      'available',
      'slots',
      'schedule',
      'quote',
      'next step',
    ],
    answer:
      'Send the brief form — name, product, budget and what you have already tested. I reply within 48 hours and I am booking January 2027 with 2 project slots left.',
    links: [
      { label: 'Start a project', href: '#contact' },
      { label: `Email ${EMAIL}`, href: `mailto:${EMAIL}` },
    ],
  },
  {
    id: 'discount',
    keywords: ['discount', 'discounts', 'coupon', 'promo', 'promotion', 'deal', 'deals', 'student', 'startup', 'startups', 'nonprofit', 'charity'],
    answer:
      'No coupon codes — the pricing is already fixed and transparent. Bundles bring the per-ad cost down, and Scale is the best rate for volume. If you are testing for the first time, Starter is the low-risk way in.',
    links: [{ label: 'See pricing', href: '#pricing' }],
  },
  {
    id: 'human',
    keywords: ['human', 'real person', 'real human', 'someone', 'founder', 'talk to', 'speak to', 'call'],
    answer: `Happy to hand you over. Email ${EMAIL} and the founder replies personally, usually within 48 hours. You can also use the brief form if you prefer.`,
    links: [
      { label: `Email ${EMAIL}`, href: `mailto:${EMAIL}` },
      { label: 'Open the brief', href: '#contact' },
    ],
  },
  {
    id: 'who',
    keywords: ['who are you', 'who is hookline', 'hookline', 'studio', 'about', 'experience', 'background', 'team'],
    answer:
      'Hookline is an independent AI UGC studio for DTC brands. One person directs the whole thing — strategy, casting, edit and testing — so the work stays consistent and fast.',
    links: [{ label: 'About the studio', href: '#studio' }],
  },
  {
    id: 'bot',
    keywords: ['bot', 'robot', 'automated', 'chatbot', 'gpt', 'ai assistant', 'are you real'],
    answer:
      "I'm an automated assistant, not a person. I'm trained on the studio's services, pricing and process, and I'm here around the clock. For anything specific to your account, email the studio and a human will reply.",
    links: [{ label: `Email ${EMAIL}`, href: `mailto:${EMAIL}` }],
  },
  {
    id: 'payment',
    keywords: ['pay', 'payment', 'invoice', 'deposit', 'card', 'transfer', 'billing', 'refund', 'cancel', 'pause'],
    answer:
      'Payment details are confirmed when we scope the project — card and bank transfer both work. Monthly retainers are billed at the start of each cycle, and Scale can be paused or cancelled anytime.',
    links: [{ label: 'Ask about billing', href: '#contact' }],
  },
  {
    id: 'languages',
    keywords: ['language', 'languages', 'voice', 'voiceover', 'accent', 'english', 'spanish', 'french', 'german', 'localization', 'localisation'],
    answer:
      'English-first, with other languages and accents available on request. Voice and captions can be localised for a market — just flag it in the brief.',
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank you', 'cheers', 'great', 'awesome', 'perfect', 'nice', 'helpful', 'ok', 'okay', 'cool', 'sounds good', 'got it'],
    answer: "Anytime. If you want to move forward, the brief takes about two minutes — I'll reply within 48 hours.",
    links: [{ label: 'Start a project', href: '#contact' }],
  },
  {
    id: 'bye',
    keywords: ['bye', 'goodbye', 'later', 'good night', 'see you'],
    answer: `Talk soon. You can reach the studio any time at ${EMAIL}.`,
  },
]

export const fallbackReply: ChatReply = {
  text: "I don't have a scripted answer for that one yet. The fastest route is a short brief — or email the studio directly and a human will pick it up.",
  links: [
    { label: 'Start a project', href: '#contact' },
    { label: `Email ${EMAIL}`, href: `mailto:${EMAIL}` },
  ],
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export function answerFor(input: string): ChatReply {
  const query = ` ${normalize(input)} `
  if (!query.trim()) return fallbackReply

  let best: { score: number; intent: Intent } | null = null

  for (const intent of intents) {
    let score = 0

    for (const keyword of intent.keywords) {
      const term = normalize(keyword)
      if (!term) continue

      if (term.includes(' ')) {
        if (query.includes(` ${term} `)) score += 4
        continue
      }

      if (query.includes(` ${term} `)) {
        score += 2 + Math.min(term.length, 8) * 0.12
      } else if (term.length >= 4 && query.includes(term)) {
        score += 1
      }
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { score, intent }
    }
  }

  if (!best || best.score < 1.4) return fallbackReply

  return { text: best.intent.answer, links: best.intent.links }
}
