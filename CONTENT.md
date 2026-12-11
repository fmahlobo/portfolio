# Content intake — fill this in, then hand it to the agent

Everything below maps 1:1 onto fields in **`src/lib/site.ts`** (the single source of
truth every page reads from). Paste filled values in chat in Build mode, or edit the
file directly — no other files need touching for content.

**Already real (leave as-is unless you want a change):**
name *Fortunate T Mahlobo*, title *AI Developer & Creator*, email *fmahlobo91@gmail.com*
(public), cell *071 170 2239, location *Johannesburg, ZA · Remote worldwide*, availability *Open to work*,
plus the three `principles` (maxims) and default `services`/`skillGroups` copy.

**Still sample placeholders (marked `⚠` in `site.ts`):** projects, testimonials,
experience (generic), socials (empty = hidden), and the generated `public/resume.pdf`.

---

1. Projects — send 4–6 (home shows the first 4; `/work` shows all, in order)


Title:
Live link (optional):
Code link (optional):
Category:            e.g. Full-stack web application / Marketing website / API integration
Year:                e.g. 2025
Summary:             1–2 sentences — what it is, who it's for
Outcome/metric:      ONE honest result line, e.g. "Cut load time from 4s to 900ms"
                     (real numbers only — no invented metrics)
Stack:               comma list, e.g. Next.js, TypeScript, PostgreSQL




## 1. Projects — send 4–6 (home shows the first 4; `/work` shows all, in order)

For each project:

```
Title:
Live link (optional):
Code link (optional):
Category:            e.g. Full-stack web application / Marketing website / API integration
Year:                e.g. 2025
Summary:             1–2 sentences — what it is, who it's for
Outcome/metric:      ONE honest result line, e.g. "Cut load time from 4s to 900ms"
                     (real numbers only — no invented metrics)
Stack:               comma list, e.g. Next.js, TypeScript, PostgreSQL
```

→ Goes in `projects[]` fields: `title`, `liveUrl`, `codeUrl`, `category`, `year`,
`summary`, `outcome`, `stack` (the `slug` is derived from the title).


## 2. Socials — full URLs

```
GitHub:     https://github.com/fmahlobo
LinkedIn:   https://www.linkedin.com/in/fortunate-mahlobo-877a27214/
X/Twitter:  https://x.com/fortunatemahlo2
```

→ Goes in `site.socials`. Empty strings hide the link automatically.

## 3. Testimonials — quote + who said it (only with their permission)

```
Quote:        "…"
Name/role:    e.g. Jane Smith, Business owner
```

→ Goes in `testimonials[]` fields: `quote`, `attribution`, `role`. Delete the
`⚠ SAMPLE TESTIMONIALS` marker once real quotes replace the samples.

## 4. Services — up to 3 you want to sell

```
Title:        e.g. Web applications
Description:  1–2 sentences
Points:       3 short bullets — what's included
```

→ Goes in `services[]` fields: `title`, `description`, `points`. Shown on home,
about and resume pages.

## 5. Experience — roles, newest first

```
Period:       e.g. 2023 — Present
Role:         e.g. Frontend Developer
Organisation: e.g. Company name / Self-employed
Description:  1–2 sentences — what you did, tools used
```

→ Goes in `experience[]` fields: `period`, `role`, `org`, `description`.
Shown on about + resume. Until supplied it stays deliberately generic.

## 6. Skills — tweak the groups if needed

`skillGroups[]` (`label` + `items`) drives the tag chips on home (first 10 shown)
and the grouped lists on about/resume. Edit freely; keep each group short.

## 7. Resume — pick one

- **Drop-in PDF (recommended):** put your real CV at `public/resume.pdf` — same
  filename replaces the placeholder; no code change needed. (If you re-run
  `node scripts/generate-resume-pdf.mjs` it will overwrite it — the script holds
  the placeholder text, keep its lines in sync with `site.ts` if you edit that way.)
- **From text:** paste your current CV text in chat and it gets rebuilt to match.

## 8. Blog (optional, anytime)

Add `src/content/blog/<slug>.mdx`, then one entry in `src/lib/posts.ts`
(`slug`, `title`, `description`, `date` as `yyyy-mm-dd`, `tags`, `readingTime`).
Index, post page, home "Latest writing", sitemap and RSS all pick it up.

---

## Filled content (Dec 2026, interactive session)

```
PROJECTS
1. Football Analytics — Web app / Data analytics, 2026. Stack: Next.js, TypeScript, Data Visualization. (Live/code links: to add)
2. LLM Fine Tuning — AI / ML tooling, 2026. Stack: Python, LLM Fine-Tuning, Model Evaluation.
3. API Integration — Backend & integrations, 2026. Stack: REST APIs, Node.js, JavaScript.
4. Arduino-Based Infrared Alarm — Hardware / Embedded Systems, 2026 (year assumed — confirm). Stack: Arduino, C/C++, Infrared Sensors.

SOCIALS
GitHub: https://github.com/fmahlobo  LinkedIn: https://www.linkedin.com/in/fortunate-mahlobo-877a27214/  X: https://x.com/fortunatemahlo2

TESTIMONIALS (with permission)
- Skipped Dec 2026 — samples still in place; add real quotes here when ready.

SERVICES (up to 3)
1. AI & Automation — LLM fine-tuning, API integrations and workflow automation. Points: LLM fine-tuning & prompt engineering / API integrations / Workflow automation
2. Desktop & Web Development — Desktop and web software with modern stacks. Points: Web applications / Desktop applications / APIs & integrations
3. Data Analytics — Dashboards and analysis that turn raw data into decisions. Points: Data dashboards / Reporting & visualisation / Performance insights

EXPERIENCE (newest first)
- 2025 — Present / Web Developer / Self-employed — Remote worldwide / Websites, web apps and integrations for clients.
- Apr — Oct 2025 / AI Developer (Internship) / GrowX / LLMs on private servers; LLM features in e-commerce products.
- Aug — Nov 2024 / BootCamp Assistant / WeThinkCode / Onboarding support; Python questions.

RESUME
[x] Skipped Dec 2026 — placeholder PDF in place; drop real CV at public/resume.pdf anytime.
```

## After content is in

1. Delete the `⚠ SAMPLE …` comments in `src/lib/site.ts` (projects/testimonials).
2. `npm run lint && npm run build`, then smoke-test `/`, `/work`, `/about`, `/resume`.
3. Follow the **Launch checklist** in `README.md` (Vercel, domain, env vars).
