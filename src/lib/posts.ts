/**
 * Blog manifest. To publish a post:
 * 1. Add the MDX file at src/content/blog/<slug>.mdx
 * 2. Add an entry below with the same slug.
 * The blog index, post pages, sitemap and home "Latest writing" all read this list.
 */
export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date yyyy-mm-dd
  tags: string[];
  readingTime: string;
};

export const posts: PostMeta[] = [
  {
    slug: "top-5-ai-news-december-2026",
    title: "Top 5 AI news this week — and the papers behind them",
    description:
      "Five AI stories from 7–14 December 2026 — a randomized trial for rare-disease diagnosis, agents trying to train their successors, exploration orchestration, a PDE world model, and a 2.74T open-weight MoE — each with its paper linked.",
    date: "2026-12-15",
    tags: ["AI News", "Research"],
    readingTime: "6 min read",
  },
  {
    slug: "notes-on-building-for-the-web",
    title: "Notes on building for the web: clarity over cleverness",
    description:
      "A few working principles I keep coming back to — readable code, honest performance, and accessibility as part of done.",
    date: "2026-12-09",
    tags: ["Craft", "Frontend"],
    readingTime: "3 min read",
  },
  {
    slug: "hello-im-fortunate",
    title: "Hello — I'm Fortunate",
    description:
      "AI developer & creator based in Johannesburg, working remotely worldwide. This site is my home base — here's what I'm building and how to reach me.",
    date: "2026-12-09",
    tags: ["About", "Meta"],
    readingTime: "2 min read",
  },
];

export function getPostMeta(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
