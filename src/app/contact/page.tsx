import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} — AI developer in South Africa, ${site.availability.toLowerCase()} for roles and client projects in ${site.location} and remote worldwide.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-olive uppercase">Contact</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-medium tracking-tight text-balance text-ink sm:text-5xl">
            Let&apos;s talk about your project — or your role.
          </h1>
          <p className="mt-4 leading-7 text-ink/75">
            {site.availability} for full-time roles and freelance work, from{" "}
            {site.location} to anywhere. {site.responseNote}
          </p>

          <dl className="mt-8 space-y-5 border-t border-line pt-6 text-sm">
            <div>
              <dt className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                Email (public)
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="text-base font-medium text-olive-dark underline underline-offset-4 hover:text-olive"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                WhatsApp
              </dt>
              <dd className="mt-1">
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-base font-medium text-olive-dark underline underline-offset-4 hover:text-olive"
                >
                  {site.phoneDisplay}
                </a>
                <span className="block text-xs text-muted">Opens WhatsApp with a message ready.</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                Location
              </dt>
              <dd className="mt-1 text-base text-ink">
                {site.location} · {site.remote}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                Resume
              </dt>
              <dd className="mt-1">
                <a href="/resume.pdf" download="Fortunate-T-Mahlobo-Resume.pdf" className="text-olive-dark underline underline-offset-4 hover:text-olive">
                  Download PDF ↓
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-line bg-white/60 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
            Send a message
          </h2>
          <p className="mt-1 mb-6 text-sm leading-6 text-muted">
            A few sentences is plenty — what you&apos;re building, hiring for, and any timeline.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
