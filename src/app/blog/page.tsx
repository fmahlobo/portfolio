import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing by ${site.name}, AI developer in South Africa — AI research notes, data analytics and building useful systems.`,
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-olive uppercase">Blog</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight font-medium tracking-tight text-balance text-ink sm:text-5xl">
        Notes &amp; writing
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-ink/75">
        Occasional writing on building for the web — what works, what doesn&apos;t, and what
        I&apos;m learning along the way.
      </p>

      <ul className="mt-12 divide-y divide-line border-y border-line">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block py-7">
              <p className="font-mono text-xs tracking-wide text-muted uppercase">
                {formatDate(post.date)} · {post.readingTime}
                {post.tags.length > 0 && (
                  <span className="text-olive-dark"> · {post.tags.join(" · ")}</span>
                )}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-balance text-ink group-hover:text-olive-dark sm:text-3xl">
                {post.title}
              </h2>
              <p className="mt-2 max-w-2xl leading-7 text-ink/75">{post.description}</p>
              <span className="mt-3 inline-block text-sm font-medium text-olive-dark underline decoration-olive/40 underline-offset-4">
                Read →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {posts.length === 0 && (
        <p className="mt-10 text-ink/75">New writing is on the way — check back soon.</p>
      )}
    </div>
  );
}
