# Shearer Don Records — Agent Reference

## Source Code Location
```
C:\Users\jader\.claude\worktrees\shearer-don-records-website-d2dc4d\shearer-don-records\
```

## GitHub
- Repo: https://github.com/Jordan-sketch-hue/JS-ACADEMY
- Branch: `claude/shearer-don-records-website-d2dc4d`

## Stack
- Next.js 16 App Router + TypeScript + Tailwind v4
- Database: Neon PostgreSQL (prefix `sdr_`) — env: `DATABASE_URL`
- Storage: Cloudflare R2 — env: `R2_*`
- Auth (admin CRM): Clerk — env: `NEXT_PUBLIC_CLERK_*` + `CLERK_SECRET_KEY`
- Email: Resend — env: `RESEND_API_KEY`
- Deploy: Vercel CLI (`vercel deploy --prod` from this directory)

## Key Files
```
src/
  app/
    page.tsx                    # Homepage
    layout.tsx                  # Root layout (fonts, nav, footer)
    globals.css                 # Tailwind v4 @theme brand tokens
    music/page.tsx              # Catalogue grid
    music/[slug]/page.tsx       # Release detail
    artists/page.tsx            # Artist directory
    artists/[slug]/page.tsx     # Artist profile
    productions/page.tsx        # Riddim archive
    videos/page.tsx             # Music videos
    label/page.tsx              # Label story / about
    contact/page.tsx            # Contact form
    work-with-us/page.tsx       # Guided enquiry builder
    submissions/page.tsx        # Artist submission form
    licensing/page.tsx          # Sync/broadcast licensing
    api/subscribe/route.ts      # Fan email subscribe
    api/enquiry/route.ts        # All enquiry forms
  components/
    nav/SiteNav.tsx             # Fixed top nav
    nav/SiteFooter.tsx          # Footer
    home/HeroSection.tsx        # Full-screen hero + spinning vinyl
    home/FeaturedRecord.tsx     # SDR-0001 feature
    home/VinylSection.tsx       # Release grid
    home/ArtistsTeaser.tsx      # Artist cards
    home/VideosTeaser.tsx       # Video section
    home/LabelStory.tsx         # Label story stats
    home/WorkWithUs.tsx         # Service cards
    home/FanConnect.tsx         # Email subscribe form
    home/FinalCTA.tsx           # Final CTA section
  lib/
    db.ts                       # Neon serverless client
    types.ts                    # All TypeScript types
    utils.ts                    # cn(), slugify(), formatCatalogueNumber()
```

## Brand Tokens (globals.css)
- `--color-vinyl-black: #090909`
- `--color-surface: #111111`
- `--color-roots-red: #C51B24`
- `--color-record-gold: #E2B92E`
- `--color-deep-green: #08783E`
- `--color-warm-ivory: #F1EDE2`
- Fonts: Bebas Neue (display) · Montserrat (body) · IBM Plex Mono (catalogue)

## Environment Variables
See `.env.local.example` for the full list. Required before deploy:
- `DATABASE_URL` — Neon connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` + `CLERK_SECRET_KEY`
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`
- `RESEND_API_KEY`
- `NEXT_PUBLIC_SITE_URL`

## Deploy
```powershell
cd "C:\Users\jader\.claude\worktrees\shearer-don-records-website-d2dc4d\shearer-don-records"
vercel deploy --prod
```
Check `.vercel/project.json` exists after first deploy. Alias after every deploy.

## CRM / Admin
Route: `/admin` — gated by Clerk auth (not yet built — Phase 2)
