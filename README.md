# Portfolio — Nur Toha Mubarak (Bara)

**AI Builder · Vibe Coder · Eksperimen AI dari Poco F4**

Personal portfolio website. Bot, agent, image, video, musik & web — semua di-rakit dari HP pakai AI co-pilot. Modal gratisan, ship yang nyata.

🔗 **Live:** [bara-c53.pages.dev](https://bara-c53.pages.dev)

## Tech

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + custom theme tokens
- **Animation:** Motion (Framer Motion v12)
- **Icons:** Lucide + react-icons (FontAwesome 6)
- **Output:** Static export (`out/`) → deploys to Cloudflare Pages
- **Fonts:** Inter, Space Grotesk, JetBrains Mono (next/font)

## Local dev

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to out/
```

## Update content

All content lives in `src/lib/data.ts`:

- `profile` — bio, email, social links
- `services` — 3 service tiers (AI Visual Pack, Personal AI Bot, Mobile-First Vibe Web)
- `projects` — project list
- `experience` — work history
- `education` — schooling
- `certifications` — certs (Claude 101 Anthropic etc.)
- `skills` — grouped skills (primary, ai, media, hse)
- `stats` — homepage stat counters

Edit, run `pnpm build`, then redeploy.

## Deploy (Cloudflare Pages)

```bash
pnpm build
CLOUDFLARE_API_TOKEN=$CF_APIKEY \
  npx wrangler pages deploy out --project-name=bara --branch=main --commit-dirty=true
```

URL stays the same: `bara-c53.pages.dev` always points to latest main branch deploy.

## Contact

- **Instagram:** [@al_baraaa02](https://www.instagram.com/al_baraaa02)
- **LinkedIn:** [Nur Toha Mubarak](https://www.linkedin.com/in/nur-toha-mubarak)
- **Email:** tohamubarak110@gmail.com

---

Built with AI co-pilot (Devin AI · Manus AI · Claude). Dari Poco F4, modal gratisan.
