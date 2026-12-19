# Fortunate T Mahlobo — Portfolio

Personal portfolio website for **Fortunate T Mahlobo**, AI Developer & Creator —
Johannesburg, ZA · Remote worldwide · Open to work.

Elegant editorial design (serif display type, warm paper + ink, deep olive accent),
built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**.

Email: [fmahlobo91@gmail.com](mailto:fmahlobo91@gmail.com) (published publicly on the site)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home — hero, selected work, services/hiring, about, testimonials, latest writing, contact CTA |
| `/work` | Selected work grid |
| `/about` | Bio, skills, services, experience |
| `/blog` + `/blog/[slug]` | MDX articles |
| `/resume` | Web resume + downloadable PDF (`/resume.pdf`) |
| `/contact` | Contact form + public email |
| `/sitemap.xml`, `/robots.txt` | Generated SEO files |

## Make it yours (content)

Everything lives in a few obvious places — **no design/code changes needed for content:**

- **`src/lib/site.ts`** — name, title, email, location, socials, projects, services,
  skills, testimonials, experience. ⚠️ Projects & testimonials ship as **sample
  placeholders**; replace them with real work/quotes (and add `liveUrl`/`codeUrl`
  and GitHub/LinkedIn URLs in `socials`) before promoting the site.
- **`src/lib/posts.ts` + `src/content/blog/*.mdx`** — blog. To publish: add an
  `.mdx` file in `src/content/blog/`, then add a matching entry in `posts.ts`.
- **`public/resume.pdf`** — generated placeholder resume. Drop in a real PDF at
  the same path to replace it (or edit `scripts/generate-resume-pdf.mjs` and re-run
  `node scripts/generate-resume-pdf.mjs`).

## Contact form email delivery (optional)

The form works out of the box via a `mailto:` fallback. For real in-site delivery,
create a free [Resend](https://resend.com) account, verify a sending domain, and set
these in `.env.local` (see `.env.example`):

```
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL=Portfolio <hello@yourdomain.co.za>
CONTACT_TO_EMAIL=fmahlobo91@gmail.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.co.za
```

## Deploy (Vercel)

1. Push this folder to GitHub.
2. Import the repo in [Vercel](https://vercel.com) — framework preset **Next.js**, no tweaks needed.
3. Set `NEXT_PUBLIC_SITE_URL` to your production URL (and the Resend vars above if used).
4. Attach a custom domain in Vercel when ready; update `NEXT_PUBLIC_SITE_URL` to match.

## Notes

- Next.js **16** (App Router). Route `params` are Promises; MDX posts are loaded
  via dynamic import per the bundled Next docs in `node_modules/next/dist/docs/`.
- Fonts are self-hosted via `next/font` (Fraunces serif + Inter + IBM Plex Mono).
- No photo by design — typography-led editorial layout.

## Launch checklist

- [ ] Replace sample content using **`CONTENT.md`** (projects, testimonials, socials,
      experience, resume) and remove the `⚠ SAMPLE` comments in `src/lib/site.ts`.
- [ ] Push this folder to GitHub.
- [ ] Import in [Vercel](https://vercel.com) — framework preset **Next.js**, no tweaks needed.
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://<your-domain>` (drives sitemap, robots, OG URLs).
- [ ] (Optional) Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` for
      real in-site contact delivery; otherwise the form falls back to `mailto:`.
- [ ] Attach the custom domain in Vercel and point `NEXT_PUBLIC_SITE_URL` at it.
- [ ] Smoke-test the production URL: `/`, `/work`, `/about`, `/blog`, `/resume`,
      `/resume.pdf`, `/contact`, `/sitemap.xml`.
