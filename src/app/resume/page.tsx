import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { experience, services, site, skillGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name} — AI developer & creator in ${site.location}, remote worldwide. Private LLMs, fine-tuning, data analytics, web/desktop.`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-start justify-between gap-4 print:hidden">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-olive uppercase">Resume</p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {site.name}
          </h1>
          <p className="mt-2 font-serif text-xl text-olive-dark italic">
            {site.title} · {site.location} · {site.remote}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/resume.pdf"
            download="Fortunate-T-Mahlobo-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-olive-dark"
          >
            Download PDF ↓
          </a>
          <PrintButton>Print / Save as PDF</PrintButton>
        </div>
      </div>

      <div className="mt-8 space-y-10 print:mt-0">
        <p className="text-sm text-ink/75 print:hidden">
          {site.availability} ·{" "}
          <a href={`mailto:${site.email}`} className="text-olive-dark underline underline-offset-4">
            {site.email}
          </a>
        </p>

        <section aria-labelledby="resume-summary">
          <h2 id="resume-summary" className="border-b border-line pb-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Summary
          </h2>
          <p className="mt-4 leading-8 text-ink/85">
            {site.title} based in {site.location}, working remotely worldwide, building
            practical AI systems — privately-run LLM deployment and fine-tuning, data
            analytics, API integration, and web/desktop development. Previously set up and
            integrated LLMs into e-commerce products at GrowX; available for full-time roles
            and client projects.
          </p>
        </section>

        <section aria-labelledby="resume-skills">
          <h2 id="resume-skills" className="border-b border-line pb-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Skills
          </h2>
          <dl className="mt-4 space-y-3">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="font-medium text-ink">{group.label}</dt>
                <dd className="text-ink/80">{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience" className="border-b border-line pb-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Experience
          </h2>
          <ul className="mt-4 space-y-6">
            {experience.map((entry) => (
              <li key={`${entry.role}-${entry.period}`}>
                <p className="font-mono text-xs tracking-wide text-muted uppercase">{entry.period}</p>
                <h3 className="mt-1 font-serif text-xl font-medium text-ink">
                  {entry.role} <span className="text-muted">— {entry.org}</span>
                </h3>
                <p className="mt-1 leading-7 text-ink/80">{entry.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resume-services">
          <h2 id="resume-services" className="border-b border-line pb-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Services
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {services.map((s) => (
              <li key={s.title}>
                <h3 className="font-serif text-lg font-medium text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink/75">{s.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resume-contact" className="border-t border-line pt-6">
          <h2 id="resume-contact" className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Contact
          </h2>
          <p className="mt-3 text-ink/85">
            <a href={`mailto:${site.email}`} className="text-olive-dark underline underline-offset-4">
              {site.email}
            </a>{" "}
            · {site.location} · {site.remote} · {site.availability}
          </p>
          <p className="mt-4 print:hidden">
            <Link href="/contact" className="font-medium text-olive-dark underline decoration-olive/40 underline-offset-4 hover:text-olive">
              Send me a message →
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
