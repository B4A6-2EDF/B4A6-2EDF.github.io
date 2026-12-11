export type WorkItem = {
  id: string
  brand: string
  category: string
  year: string
  handle: string
  initials: string
  caption: string
  art: string
  duration: string
  metric: string
  views: string
  blurb: string
  deliverables: string[]
  results: { label: string; value: string }[]
}

export const work: WorkItem[] = [
  {
    id: 'nura',
    brand: 'Nura',
    category: 'Supplements',
    year: '2025',
    handle: 'nura.health',
    initials: 'NH',
    caption: 'my 30-day reset (honest review)',
    art: 'art-nura',
    duration: '0:24',
    metric: '3.8× ROAS',
    views: '2.4M views',
    blurb:
      'A no-nonsense creator review built around one objection: "I already take too many pills." We tested six hooks against it, then scaled the two angles that held attention past three seconds.',
    deliverables: ['6 hook variants', '2 AI creators', '9:16 + 4:5 exports', 'Sound design'],
    results: [
      { label: 'ROAS', value: '3.8×' },
      { label: 'Hook rate', value: '41%' },
      { label: 'CPA', value: '−36%' },
    ],
  },
  {
    id: 'peak',
    brand: 'Peak',
    category: 'Fitness app',
    year: '2025',
    handle: 'peak.training',
    initials: 'PK',
    caption: 'the 12-minute workout that replaced my gym',
    art: 'art-peak',
    duration: '0:31',
    metric: '41% lower CPA',
    views: '1.8M views',
    blurb:
      'A founder-led UGC angle for a fitness app with high install intent but weak activation. The edit leads with the 12-minute promise, then earns it with a day-in-the-life cut.',
    deliverables: ['3 ads', '4 hooks', 'App store cut', 'Captions'],
    results: [
      { label: 'CPA', value: '−41%' },
      { label: 'CTR', value: '3.9%' },
      { label: 'Installs', value: '+6.2k' },
    ],
  },
  {
    id: 'glowdrop',
    brand: 'Glowdrop',
    category: 'Skincare',
    year: '2024',
    handle: 'glowdrop',
    initials: 'GD',
    caption: 'the $34 serum everyone keeps gatekeeping',
    art: 'art-glowdrop',
    duration: '0:27',
    metric: '5.2× ROAS',
    views: '4.1M views',
    blurb:
      'Skincare is a trust category, so the ad leans on texture, routine and a "before you buy" framing. The winner ran for eleven weeks without fatigue.',
    deliverables: ['5 ads', '3 creators', 'Bathroom + vanity set', 'UGC b-roll'],
    results: [
      { label: 'ROAS', value: '5.2×' },
      { label: 'Avg. watch', value: '71%' },
      { label: 'Spend', value: '$180k' },
    ],
  },
  {
    id: 'morrow',
    brand: 'Morrow',
    category: 'Specialty coffee',
    year: '2025',
    handle: 'morrow.coffee',
    initials: 'MC',
    caption: 'POV: your 6am finally makes sense',
    art: 'art-morrow',
    duration: '0:19',
    metric: '2.9× ROAS',
    views: '940k views',
    blurb:
      'A sensory-first spot for a coffee subscription. We built the ad around sound — the grind, the pour, the first sip — because muted autoplay still has to feel like something.',
    deliverables: ['4 ads', 'ASMR edit', '9:16 + 1:1', 'Licensed bed'],
    results: [
      { label: 'ROAS', value: '2.9×' },
      { label: 'Subscriptions', value: '+1.4k' },
      { label: 'CPM', value: '−22%' },
    ],
  },
  {
    id: 'atlas',
    brand: 'Atlas',
    category: 'Travel gear',
    year: '2024',
    handle: 'atlas.carry',
    initials: 'AT',
    caption: 'I packed for 3 weeks in a carry-on',
    art: 'art-atlas',
    duration: '0:34',
    metric: '1.2M organic',
    views: '1.2M views',
    blurb:
      'A packing-format ad with a real constraint: everything visible, nothing staged. It doubled as organic content and paid creative, which kept the cost per view unusually low.',
    deliverables: ['2 ads', 'Creator voiceover', 'Organic cut', '4:5 export'],
    results: [
      { label: 'Views', value: '1.2M' },
      { label: 'Saves', value: '18k' },
      { label: 'Revenue', value: '+$92k' },
    ],
  },
  {
    id: 'form',
    brand: 'Form',
    category: 'Wellness',
    year: '2025',
    handle: 'form.daily',
    initials: 'FM',
    caption: "don't buy a greens powder until you watch this",
    art: 'art-form',
    duration: '0:22',
    metric: '3.1× ROAS',
    views: '2.7M views',
    blurb:
      'A skeptical-creator angle for a crowded category. Instead of benefits, the script lists what the product does not do — then shows the one thing it does well.',
    deliverables: ['6 ads', '2 creators', 'Hook matrix', 'Platform exports'],
    results: [
      { label: 'ROAS', value: '3.1×' },
      { label: 'Hook rate', value: '38%' },
      { label: 'CPA', value: '−29%' },
    ],
  },
]

export const services = [
  {
    title: 'Concept & hooks',
    desc: 'Angle mining, competitor teardowns and 6–10 hook variations written for your offer — not recycled templates.',
    tags: ['Research', 'Scripts', 'Hook matrix'],
  },
  {
    title: 'AI creator casting',
    desc: 'A consistent cast of AI creators matched to your demographic, with wardrobe, setting and voice dialed to feel native to the feed.',
    tags: ['Casting', 'Likeness', 'Voice'],
  },
  {
    title: 'Edit & sound',
    desc: 'Native-feeling cuts with captions, b-roll, product inserts and sound design built for muted autoplay.',
    tags: ['9:16', '4:5', 'Captions'],
  },
  {
    title: 'Test & iterate',
    desc: 'Weekly variant drops, performance readouts and a clear next test — so creative gets better instead of just bigger.',
    tags: ['Variants', 'Reporting', 'Roadmap'],
  },
]

export const processSteps = [
  {
    title: 'Brief',
    desc: 'Send the product, the offer and the audience. I audit your current creative and pull the angles worth testing.',
    duration: '30 minutes',
  },
  {
    title: 'Concepts',
    desc: 'You get scripts, a hook matrix and casting direction. We agree the angle before a single frame is generated.',
    duration: '48 hours',
  },
  {
    title: 'Production',
    desc: 'AI creators, product shots, voice, captions, edit and sound — reviewed frame by frame before delivery.',
    duration: '3 days',
  },
  {
    title: 'Ship & test',
    desc: 'Platform-ready exports with clean naming, plus a short readout and the next test queued up.',
    duration: '72 hours',
  },
]

export const pricing = [
  {
    name: 'Starter',
    price: '$390',
    unit: '/ project',
    tagline: 'One ad, one angle.',
    features: [
      '1 AI UGC ad (15–30s)',
      '1 AI creator, 2 hooks',
      '9:16 + 4:5 exports',
      'Captions & sound design',
      '2 revision rounds',
      '5-day delivery',
    ],
    featured: false,
  },
  {
    name: 'Growth',
    price: '$1,190',
    unit: '/ project',
    tagline: 'A test-ready bundle.',
    features: [
      '3 AI UGC ads',
      '2 AI creators, 6 hooks',
      '9:16, 4:5 + 1:1 exports',
      'Captions & sound design',
      '3 revision rounds',
      '10-day delivery',
      'Performance notes',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    price: '$2,900',
    unit: '/ month',
    tagline: 'A creative engine.',
    features: [
      '8 ads per month',
      '4 AI creators, weekly tests',
      'Priority 72h turnarounds',
      'Monthly performance review',
      'Slack access',
      'Pause or cancel anytime',
    ],
    featured: false,
  },
]

export const testimonials = [
  {
    quote:
      'We’d spent six figures with agencies and never got volume like this. Hookline gave us 12 ads in two weeks — three are now our top spenders.',
    name: 'Maya Chen',
    role: 'Founder, Nura',
    initials: 'MC',
  },
  {
    quote:
      'The hooks are the difference. Our CPA dropped 41% in the first month and, for once, we have enough creative to actually test with.',
    name: 'Daniel Ross',
    role: 'Head of Growth, Peak',
    initials: 'DR',
  },
  {
    quote:
      'It looks like a creator filmed it in her bathroom. That’s the whole point — and it converts better than our studio shoots.',
    name: 'Sofia Marques',
    role: 'CMO, Glowdrop',
    initials: 'SM',
  },
]

export const faqs = [
  {
    q: 'What exactly is AI UGC?',
    a: 'AI UGC uses generative video and voice to create creator-style ads without booking real creators. The result looks native to TikTok and Reels, but costs less and ships faster. Every script, performance and edit is still directed and reviewed by a human.',
  },
  {
    q: 'Will it look fake?',
    a: 'Not if it’s done properly. I control casting, lighting, framing, pacing and sound, and I review every frame. If a take feels uncanny, it doesn’t ship. My only goal is an ad that feels like a recommendation, not a render.',
  },
  {
    q: 'How fast is turnaround?',
    a: 'First cut in 72 hours on retainers and five working days on one-off projects. Rush delivery is available for a 30% fee, subject to capacity.',
  },
  {
    q: 'Do I need to send a product?',
    a: 'A product photo and a few details about the offer are enough to start. For physical products, having one on hand lets me match the product more accurately, but it isn’t required.',
  },
  {
    q: 'Who owns the ads?',
    a: 'You do. Full paid and organic usage rights are included with no extra licensing fees. AI creator likenesses used in your ads are cleared for commercial use.',
  },
  {
    q: 'Which platforms do you make ads for?',
    a: 'TikTok, Instagram Reels, Facebook, YouTube Shorts and app campaigns. Exports come in 9:16, 4:5, 1:1 and 16:9 on request.',
  },
]
