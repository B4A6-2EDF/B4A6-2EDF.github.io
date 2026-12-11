# Hookline — AI UGC studio site

A premium, 3D portfolio site for a freelance AI UGC ad creator. Built with React, Vite, TypeScript, Three.js (React Three Fiber) and Framer Motion.

**Live:** <https://b4a6-2edf.github.io/> — hosted free on GitHub Pages.
**Repo:** <https://github.com/B4A6-2EDF/B4A6-2EDF.github.io>

## Publish updates

```bash
npm run deploy          # builds and pushes the site to GitHub Pages
git push                # pushes the source changes to the repo
```

The live site updates about 30–60 seconds after `npm run deploy`.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # type-check + production build into /dist
npm run preview   # preview the production build locally
```

> On Windows, if PowerShell blocks `npm`, use `npm.cmd run dev` (or run the commands from Command Prompt).

## What's inside

- **Sticky 3D showreel** — a 420vh scroll section with a sticky canvas. The phone, rings, chrome props and screen shader react to scroll and mouse position. Three chapters of copy crossfade in and out.
- **Custom shader screen** — animated fluid gradient that shifts palette as you scroll. No video assets required.
- **Editorial sections** — manifesto + animated stats, services, case-study grid with modal details, process, pricing, testimonials, FAQ accordion, contact form, footer.
- **24/7 chat assistant** — a floating concierge that answers questions about pricing, timelines, process, formats and rights from a local knowledge base. No API key or backend required; the conversation lasts for the browser session.
- **Motion system** — Framer Motion scroll reveals, Lenis smooth scrolling, animated counters, page loader.
- **Responsive + accessible** — mobile menu, keyboard support, focus styles, reduced-motion handling.

## Structure

```
src/
  App.tsx               page composition, Lenis, loader state
  data.ts               all copy: work, services, process, pricing, testimonials, FAQs
  index.css             full design system and layout
  three/Scene.tsx       R3F canvas, phone, shader, lighting, rings, particles
  sections/             ReelHero, Manifesto, Services, Work, Process, Pricing,
                        Testimonials, Faq, Contact, Footer
  chat.ts               chat knowledge base + local answer matching
  components/           Nav, Loader, Marquee, Brand, Reveal, Counter, ChatWidget
```

## Make it yours

### 1. Brand + contact details

Search for these strings and replace them:

- `HOOKLINE` / `Hookline` — brand name (also in `index.html` title + meta)
- `hello@hookline.studio` — email (Nav, Contact, Footer)
- `https://instagram.com`, `https://tiktok.com`, `https://linkedin.com` — social links
- `Booking January 2027` — availability line in `src/sections/Contact.tsx`
- `© 2026` — footer year

The brand mark is the `H` tile in `src/components/Brand.tsx` and `public/favicon.svg`.

### 2. Replace the work

`src/data.ts` holds six placeholder campaigns. Each item has a brand, category, caption, metric, description, deliverables and results. Replace them with your real campaigns and metrics, then delete this line from `src/sections/Work.tsx`:

```tsx
<p className="modal-fine">Demo case study — replace with your own campaign data.</p>
```

You can also swap the CSS-art thumbnails for real video stills: put images in `public/work/` and add an `<img>` inside `.work-art` (the caption overlay can stay on top).

### 3. Testimonials + pricing

Also in `src/data.ts`. Keep the quotes honest and specific — real numbers and named roles convert better than generic praise.

### 4. Contact form

The form currently opens the visitor's email app via `mailto:` with the brief pre-filled. That works with no backend, but for a more professional flow:

- **Formspree / Basin / Getform** — replace `onSubmit` in `src/sections/Contact.tsx` with a `fetch` POST to your form endpoint.
- **Resend / your own API** — add a small serverless function and post to it.

Update the fine print under the button to match.

### 5. Chat assistant

The floating chat is a local assistant — no key, no server, no per-message cost, so it keeps answering 24/7 even if you are asleep.

- **Edit answers** in `src/chat.ts`. Each item has `keywords` (what triggers it), `answer` and optional `links` to a section or your email. Add, remove or reword freely.
- **Suggested questions** are the `quickReplies` array in the same file.
- **Quotes and availability** appear in several answers; keep them in sync with `src/data.ts` and the Contact section.

**Upgrading to a real LLM:** create a serverless endpoint (e.g. Vercel/Netlify function) that holds your API key and forwards the conversation, then replace the `answerFor(text)` call in `src/components/ChatWidget.tsx` with a `fetch` to that endpoint. Never put an API key in front-end code. Keep the local knowledge base as the fallback for network errors.

### 6. Publish it (hosting)

**This site is already live on GitHub Pages:** <https://b4a6-2edf.github.io/>

- The HTML/JS is published from the `gh-pages` branch.
- `npm run deploy` rebuilds and republishes it.
- To move to a custom domain: add it in **GitHub → Settings → Pages → Custom domain**, then create a `public/CNAME` file containing your domain and run `npm run deploy`.

The alternatives below are still useful if you outgrow GitHub Pages.

**Fastest: Netlify Drop (no GitHub needed)**

1. Run `npm run build`.
2. Open <https://app.netlify.com/drop>.
3. Drag the `dist` folder onto the page. You get a live URL in seconds (e.g. `https://hookline-abc123.netlify.app`).
4. Add your domain under **Site settings → Domain management → Add a domain**. Netlify issues a free HTTPS certificate automatically.

`netlify.toml` is already included, so a Git-connected site builds with the right settings.

**Vercel (Git-connected or CLI)**

- Import the project at <https://vercel.com/new> (Vite is auto-detected), or run `npx vercel` and log in.
- `vercel.json` is included with build settings, caching and security headers.

**Firebase Hosting (Google)**

```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # choose your project, public directory: dist, single-page: yes
npm run build
firebase deploy --only hosting
```

`firebase.json` is included and points at `dist`.

**Cloudflare Pages / GitHub Pages** — same idea: build command `npm run build`, output directory `dist`.

### 7. Get it on Google

Hosting makes the site live. Getting listed in Google search is a separate step:

1. **Use your own domain (optional).** The site currently lives at `b4a6-2edf.github.io`, which is fine for a portfolio. A custom domain (`hookline.studio` or similar) looks more credible and is worth it if you are pitching brands.
2. **If you connect a domain, update the URLs.** Replace `https://b4a6-2edf.github.io` with your domain in:
   - `index.html` (canonical, `og:url`, `og:image`, JSON-LD)
   - `public/robots.txt` (Sitemap line)
   - `public/sitemap.xml` (`<loc>`)
   Then run `npm run deploy`.
3. **Verify the site in Google Search Console** — <https://search.google.com/search-console>:
   - Choose **URL-prefix** and enter `https://b4a6-2edf.github.io/`.
   - Pick **HTML tag** verification. Paste the meta tag Google gives you into `index.html` where the comment is, then run `npm run deploy`. (The HTML file upload method works too: put Google's file in `public/`.)
   - A **Domain** property needs DNS access, so it only applies once you own a domain.
4. **Submit the sitemap**: in Search Console → **Sitemaps**, enter `https://b4a6-2edf.github.io/sitemap.xml` and submit.
5. **Request indexing**: use **URL Inspection** on the homepage → **Request indexing**. This puts it in the queue; it is not instant.
6. **Help it get found**:
   - Create a [Google Business Profile](https://business.google.com) if you offer services locally.
   - Add the site link to Instagram, TikTok, LinkedIn, Dribbble/Behance and your email signature.
   - Publish a couple of concrete case studies — pages with specific work and results attract links, which is what actually moves rankings.
7. **Wait.** A new site typically takes a few days to a few weeks to appear in Google. Check **Pages → Indexed** in Search Console. Google renders JavaScript, so this React site can be indexed as-is.

> If search traffic matters a lot, the next upgrade is prerendering the page to static HTML (e.g. `vite-plugin-prerender` or `react-snap`) so crawlers get the full copy without running JS. Not required for a portfolio, but it helps.

## Performance notes

- The 3D canvas is capped at 1.75 DPR and renders one scene; geometry and lights are deliberately light.
- `Environment` uses local Lightformers (no HDR download), so there is no network dependency for the 3D scene.
- Reduce the `.reel` height (420vh desktop / 360vh tablet / 340vh mobile) if you want a faster scroll through the showreel.
- For even lower-end devices, you can lazy-mount the canvas only while the reel is in view.

## Things to review before launch

- [ ] Replace placeholder case studies, metrics and testimonials
- [ ] Remove the demo-case-study note
- [ ] Wire the contact form to a real endpoint or confirm `mailto:` is fine
- [ ] Update the chat answers in `src/chat.ts` (pricing, availability) to match your offer
- [ ] Update email, socials, availability and footer year
- [ ] If you add a custom domain, replace `b4a6-2edf.github.io` in `index.html`, `robots.txt` and `sitemap.xml`
- [ ] Replace `public/og.jpg` if the brand or headline changes
- [ ] Deploy, verify in Google Search Console, submit the sitemap
- [ ] Run Lighthouse on mobile; test on a mid-range Android
