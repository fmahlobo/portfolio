import type { Metadata } from "next";
import Link from "next/link";
import { experience, principles, services, site, skillGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${site.title} building practical AI systems (private LLMs, data analytics, web/desktop) in ${site.location}, remote worldwide.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-olive uppercase">About</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight font-medium tracking-tight text-balance text-ink sm:text-5xl">
        {site.name}
      </h1>
      <p className="mt-2 font-serif text-xl text-olive-dark italic">
        {site.title} · {site.location} · {site.remote}
      </p>

      <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-prose space-y-5 leading-8 text-ink/85">
          <p>
            I&apos;m <strong className="font-semibold text-ink">{site.name}</strong> — a{" "}
            {site.title.toLowerCase()} in {site.location}, working remotely worldwide. I build
            practical intelligent systems: privately-run language models, the data tools
            behind them, and the web and desktop products people actually use.
          </p>
          <p>
            My path runs from Python to applied AI to products. I started by mentoring
            aspiring developers at WeThinkCode, then set up and integrated LLMs on private
            servers for e-commerce at GrowX. Today I build for clients and teams —
            fine-tuning models, data analytics (like my Football Analytics app), API
            integrations, and the occasional piece of hardware, from an Arduino infrared
            alarm to local AI setups.
          </p>
          <p>
            I&apos;m currently <strong className="font-semibold text-ink">{site.availability.toLowerCase()}</strong>{" "}
            — for full-time roles and for client projects in AI, data and web development.
            If you&apos;re hiring, my{" "}
            <Link href="/resume" className="text-olive-dark underline underline-offset-4 hover:text-olive">
              resume
            </Link>{" "}
            has the headline version. If you&apos;re a client, the{" "}
            <Link href="/contact" className="text-olive-dark underline underline-offset-4 hover:text-olive">
              contact page
            </Link>{" "}
            is the fastest way to reach me — I reply within 1–2 business days.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-medium tracking-tight text-ink">
            How I work
          </h2>
          <ul className="space-y-6">
            {principles.map((p) => (
              <li key={p.title} className="border-t border-line pt-4">
                <h3 className="font-serif text-xl font-medium text-ink">{p.title}</h3>
                <p className="mt-1">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-8">
          <section aria-labelledby="skills-heading" className="rounded-xl border border-line bg-parchment/60 p-6">
            <h2 id="skills-heading" className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
              Skills
            </h2>
            {skillGroups.map((group) => (
              <div key={group.label} className="mt-4">
                <h3 className="text-sm font-medium text-ink">{group.label}</h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[0.7rem] text-ink/75"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="services-heading" className="rounded-xl border border-line bg-parchment/60 p-6">
            <h2 id="services-heading" className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-4">
              {services.map((s) => (
                <li key={s.title}>
                  <h3 className="font-serif text-lg font-medium text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/75">{s.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contact-heading" className="rounded-xl bg-ink p-6 text-paper">
            <h2 id="contact-heading" className="font-serif text-xl font-medium">
              Say hello
            </h2>
            <p className="mt-2 text-sm leading-6 text-paper/80">
              {site.email}
              <br />
              {site.location} · {site.remote}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-olive-tint"
            >
              Get in touch
            </Link>
          </section>
        </aside>
      </div>

      <section aria-labelledby="experience-heading" className="mt-16 border-t border-line pt-10">
        <h2 id="experience-heading" className="font-serif text-3xl font-medium tracking-tight text-ink">
          Experience
        </h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {experience.map((entry) => (
            <li key={`${entry.role}-${entry.period}`} className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <p className="font-mono text-xs tracking-wide text-muted uppercase">{entry.period}</p>
              <div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  {entry.role}
                  <span className="text-muted"> — {entry.org}</span>
                </h3>
                <p className="mt-1 max-w-2xl leading-7 text-ink/75">{entry.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/resume" className="font-medium text-olive-dark underline decoration-olive/40 underline-offset-4 hover:text-olive">
            Full resume ↓
          </Link>
        </p>
      </section>
    </div>
  );
}
