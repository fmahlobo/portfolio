import { posts } from "@/lib/posts";
import { projects, services, site } from "@/lib/site";

/**
 * /llms.txt — a plain-text site map for AI assistants and crawlers.
 * Generated from the same content files as the rest of the site,
 * so it stays in sync automatically.
 */
export async function GET() {
  const projectLines = projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}, ${p.year}): ${p.summary}${
          p.liveUrl ? ` Live: ${p.liveUrl}` : ""
        }`,
    )
    .join("\n");

  const serviceLines = services
    .map((s) => `- ${s.title}: ${s.description}`)
    .join("\n");

  const postLines = posts
    .map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`)
    .join("\n");

  const text = `# ${site.name}

> ${site.description}

## About
- Name: ${site.name}
- Title: ${site.title}
- Location: ${site.location} — ${site.remote}
- Availability: ${site.availability}
- Email: ${site.email}
- WhatsApp: ${site.phoneDisplay} (${site.whatsappUrl.split("?")[0]})

## Services
${serviceLines}

## Selected work
${projectLines}

## Pages
- [Home](${site.url}/): overview, selected work, services and latest writing
- [Work](${site.url}/work): selected projects
- [About](${site.url}/about): bio, skills and experience
- [Blog](${site.url}/blog): writing and AI research notes
- [Resume](${site.url}/resume): resume page and downloadable PDF (${site.url}/resume.pdf)
- [Contact](${site.url}/contact): contact form, email and WhatsApp

## Writing
${postLines}

## Profiles
${Object.entries(site.socials)
  .filter(([, url]) => url.length > 0)
  .map(([name, url]) => `- ${name}: ${url}`)
  .join("\n")}
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
