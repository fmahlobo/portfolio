import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPostMeta, posts } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.tags,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
      publishedTime: meta.date,
      authors: [site.name],
      url: `${site.url}/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) notFound();

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    inLanguage: "en-ZA",
    author: {
      "@type": "Person",
      name: site.name,
      url: site.url,
      jobTitle: site.title,
    },
    publisher: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: `${site.url}/blog/${slug}`,
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Link
        href="/blog"
        className="font-mono text-xs tracking-[0.18em] text-muted uppercase hover:text-olive-dark"
      >
        ← All writing
      </Link>

      <p className="mt-8 font-mono text-xs tracking-wide text-muted uppercase">
        {formatDate(meta.date)} · {meta.readingTime}
        {meta.tags.length > 0 && (
          <>
            {" · "}
            <span className="text-olive-dark">{meta.tags.join(" · ")}</span>
          </>
        )}
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight font-medium tracking-tight text-balance text-ink sm:text-5xl">
        {meta.title}
      </h1>
      <p className="mt-4 font-serif text-xl leading-relaxed text-ink/70 italic">
        {meta.description}
      </p>
      <p className="mt-6 border-t border-line pt-4 text-sm text-muted">
        By {site.name} · {site.title}
      </p>

      <div className="mt-4">
        <Post />
      </div>

      <footer className="mt-14 rounded-xl border border-line bg-parchment/70 p-6">
        <h2 className="font-serif text-xl font-medium text-ink">Enjoyed this?</h2>
        <p className="mt-1 leading-7 text-ink/75">
          I&apos;m {site.availability.toLowerCase()} for roles and projects. Say hello —{" "}
          {site.responseNote.toLowerCase()}
        </p>
        <p className="mt-3 flex flex-wrap gap-4 text-sm">
          <Link href="/contact" className="font-medium text-olive-dark underline underline-offset-4 hover:text-olive">
            Get in touch →
          </Link>
          <a href={`mailto:${site.email}`} className="text-olive-dark underline underline-offset-4 hover:text-olive">
            {site.email}
          </a>
        </p>
      </footer>
    </article>
  );
}
