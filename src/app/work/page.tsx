import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected work by ${site.name}, AI developer in South Africa — AI systems, data analytics, API integrations and embedded builds.`,
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected work",
    itemListElement: projects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        applicationCategory: project.category,
        description: project.summary,
        url: project.liveUrl ?? `${site.url}/work`,
        author: { "@type": "Person", name: site.name, url: site.url },
      },
    })),
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <p className="font-mono text-xs tracking-[0.2em] text-olive uppercase">Work</p>
      <h1 className="mt-3 max-w-2xl font-serif text-4xl leading-tight font-medium tracking-tight text-balance text-ink sm:text-5xl">
        Things I&apos;ve built &amp; shipped
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-ink/75">
        Selected work across AI systems, data and hardware — privately-run language models,
        football analytics, API integrations, computer automation, and an Arduino security
        build. Different domains, one thread: collect data, model it, integrate it, present
        it clearly.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      <div className="mt-14 rounded-xl border border-line bg-parchment/70 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
          Want something like this?
        </h2>
        <p className="mt-2 max-w-xl leading-7 text-ink/75">
          I&apos;m {site.availability.toLowerCase()} for roles and client projects. Tell me
          what you&apos;re building — {site.responseNote.toLowerCase()}
        </p>
        <p className="mt-4">
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-olive-dark"
          >
            Start a conversation
          </Link>
        </p>
      </div>
    </div>
  );
}
