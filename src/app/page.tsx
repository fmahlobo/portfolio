import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SkillMarquee from "@/components/SkillMarquee";
import SystemsFlow from "@/components/SystemsFlow";
import { posts, formatDate } from "@/lib/posts";
import { principles, projects, services, site, skillGroups, testimonials } from "@/lib/site";

export default function Home() {
  const latestPosts = posts.slice(0, 3);
  const featured = projects.slice(0, 4);
  // Sample testimonials stay hidden until real quotes replace them in site.ts.
  const visibleTestimonials = testimonials.filter((t) => !t.quote.startsWith("Sample quote"));
  const writingNumber = visibleTestimonials.length > 0 ? "05" : "04";

  return (
    <>
      {/* ——— Hero ——— */}
      <section aria-labelledby="hero-heading" className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
          <p className="fade-up flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            <span className="inline-flex items-center gap-2 rounded-full border border-olive/30 bg-olive-tint px-3 py-1 text-olive-dark">
              <span className="relative flex h-2 w-2">
                <span className="availability-ping absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" />
                <span className="availability-dot relative inline-flex h-2 w-2 rounded-full" />
              </span>
              {site.availability}
            </span>
            <span>
              {site.title} · {site.location} · {site.remote}
            </span>
          </p>

          <h1
            id="hero-heading"
            className="fade-up-delay mt-8 max-w-4xl font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight text-balance text-ink sm:text-6xl lg:text-7xl"
          >
            {site.name.split(" ")[0]}{" "}
            <span className="italic text-olive-dark">{site.heroLine}</span>
          </h1>

          <p className="fade-up-delay-2 mt-6 max-w-2xl text-lg leading-8 text-ink/80">
            {site.heroSub}
          </p>

          <div className="fade-up-delay-2 mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="button-motion rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-olive-dark"
            >
              View selected work
            </Link>
            <Link
              href="/contact"
              className="button-motion rounded-full border border-ink/25 px-6 py-3 text-sm font-medium text-ink hover:border-olive hover:text-olive-dark"
            >
              Hire me / Start a project
            </Link>
            <Link
              href="/resume"
              className="editorial-link px-2 py-3 text-sm font-medium text-olive-dark hover:text-olive"
            >
              Download resume ↓
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-3">
            {[
              { term: "Based in", value: `${site.location} — remote worldwide` },
              { term: "Focus", value: "AI systems, data analytics & web/desktop products" },
              { term: "Get in touch", value: site.responseNote },
            ].map((item) => (
              <div key={item.term}>
                <dt className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                  {item.term}
                </dt>
                <dd className="mt-1.5 text-sm leading-6 font-medium text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>

          <Reveal delay={180}>
            <SystemsFlow />
          </Reveal>
        </div>
      </section>

      <SkillMarquee />

      {/* ——— Selected work ——— */}
      <section aria-labelledby="section-01" className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading
          number="01"
          eyebrow="Selected work"
          title="Things I've built & shipped"
          intro="Selected work across AI systems, data and hardware — privately-run language models, football analytics, API integrations, computer automation, and an Arduino security build. Different domains, one thread: collect data, model it, integrate it, present it clearly."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} variant="pop" delay={i * 90} className="h-full">
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-6">
            <Link href="/work" className="editorial-link font-medium text-olive-dark hover:text-olive">
              See all work →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* ——— Services / hire ——— */}
      <section aria-labelledby="section-02" className="border-y border-line bg-parchment/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            number="02"
            eyebrow="What I can do for you"
            title="For clients & for teams hiring"
            intro="Two ways to work together — a project for your business, or a role on your team. Either way, you get clear communication and code that lasts."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 110} className="h-full">
                <article
                  tabIndex={0}
                  className="service-card motion-card flex h-full flex-col rounded-xl border border-line bg-paper p-5"
                >
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {service.teaser ?? service.description}
                  </p>
                  <div className="service-card-details" aria-hidden="false">
                    <ul className="service-card-list mt-4">
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="mt-8 grid gap-6 rounded-xl border border-line bg-paper p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
                Hiring? Let&apos;s talk.
              </h3>
              <p className="mt-2 max-w-xl leading-7 text-ink/75">
                I&apos;m open to full-time roles and freelance projects. My stack and experience
                are on the resume — the short version is below.
              </p>
              <p className="mt-4 flex flex-wrap gap-1.5" aria-label="Core skills">
                {skillGroups.flatMap((g) => g.items).slice(0, 10).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[0.7rem] text-ink/75"
                  >
                    {skill}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <Link
                href="/resume"
                className="button-motion rounded-full bg-ink px-5 py-2.5 text-center text-sm font-medium text-paper hover:bg-olive-dark"
              >
                View resume
              </Link>
              <Link
                href="/about"
                className="editorial-link px-2 py-1 text-sm font-medium text-olive-dark hover:text-olive"
              >
                More about me →
              </Link>
            </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— About snapshot ——— */}
      <section aria-labelledby="section-03" className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading number="03" eyebrow="About" title="Building intelligent systems, end to end" />
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="max-w-prose space-y-4 leading-8 text-ink/80">
            <Reveal>
              <p>
                I&apos;m <strong className="font-semibold text-ink">{site.name}</strong>, an AI
                developer &amp; creator in {site.location}, working remotely worldwide. I build
                practical AI systems — privately-run language models, API integrations, data
                tools like Football Analytics, and the web and desktop products around them.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p>
                From mentoring Python students at WeThinkCode to integrating LLMs into
                e-commerce at GrowX, my work follows one thread: collect data, model it,
                integrate it, and present it clearly — simple, robust solutions, finished
                properly.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p>
                <Link href="/about" className="editorial-link font-medium text-olive-dark hover:text-olive">
                  Read more about me →
                </Link>
              </p>
            </Reveal>
          </div>
          <div>
            <ul className="space-y-5">
              {principles.map((principle, i) => (
                <Reveal key={principle.title} delay={i * 90}>
                  <li className="border-t border-line pt-4">
                    <h3 className="font-serif text-xl font-medium text-ink">{principle.title}</h3>
                    <p className="mt-1 leading-7 text-ink/75">{principle.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ——— Testimonials (hidden until real quotes are added) ——— */}
      {visibleTestimonials.length > 0 && (
        <section aria-labelledby="section-04" className="border-y border-line bg-parchment/60">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <SectionHeading number="04" eyebrow="Kind words" title="What people say" />
            <div className="grid gap-5 md:grid-cols-3">
              {visibleTestimonials.map((t, i) => (
                <Reveal key={t.quote} delay={i * 110} className="h-full">
                  <figure className="motion-card flex h-full flex-col rounded-xl border border-line bg-paper p-6">
                    <blockquote className="flex-1 font-serif text-lg leading-relaxed text-ink/90 italic">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-5 text-sm">
                      <span className="font-medium text-ink">{t.attribution}</span>
                      <span className="block text-muted">{t.role}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Latest writing ——— */}
      <section aria-labelledby={`section-${writingNumber}`} className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading number={writingNumber} eyebrow="Writing" title="Latest notes" />
        <ul className="divide-y divide-line border-y border-line">
          {latestPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 90}>
              <li>
                <Link
                  href={`/blog/${post.slug}`}
                  className="project-row group grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-xs tracking-wide text-muted uppercase">
                    {formatDate(post.date)}
                    <span className="block sm:mt-1">{post.readingTime}</span>
                  </span>
                  <span>
                    <span className="font-serif text-2xl font-medium tracking-tight text-ink group-hover:text-olive-dark">
                      {post.title}
                    </span>
                    <span className="mt-1 block leading-7 text-ink/75">{post.description}</span>
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={140}>
          <p className="mt-6">
            <Link href="/blog" className="editorial-link font-medium text-olive-dark hover:text-olive">
              All writing →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* ——— CTA ——— */}
      <section aria-labelledby="cta-heading" className="border-t border-line bg-ink text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="font-mono text-xs tracking-[0.2em] text-paper/60 uppercase">
            {site.availability} · {site.location} · {site.remote}
          </p>
          <h2
            id="cta-heading"
            className="mt-4 max-w-2xl font-serif text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl"
          >
            Have a project or a role in mind?
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-paper/80">
            Tell me what you&apos;re building or hiring for. {site.responseNote}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="button-motion rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink hover:bg-olive-tint"
            >
              Get in touch
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="button-motion rounded-full border border-paper/40 px-6 py-3 text-sm font-medium text-paper hover:border-paper"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
