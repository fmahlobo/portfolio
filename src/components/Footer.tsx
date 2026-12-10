import Link from "next/link";
import Year from "@/components/Year";
import { site } from "@/lib/site";

export default function Footer() {
  const socialEntries = (Object.entries(site.socials) as [string, string][]).filter(
    ([, url]) => url.trim().length > 0,
  );

  return (
    <footer className="border-t border-line bg-parchment/60 print:hidden">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl font-medium tracking-tight text-ink">
            {site.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            {site.title} · {site.location} · {site.remote}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-ink/75">
            {site.availability} — for roles and client projects.{" "}
            <Link href="/contact" className="text-olive-dark underline underline-offset-4 hover:text-olive">
              Get in touch
            </Link>
            .
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { href: "/work", label: "Work" },
              { href: "/about", label: "About" },
              { href: "/blog", label: "Blog" },
              { href: "/resume", label: "Resume" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ink/80 hover:text-olive-dark hover:underline hover:underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-ink/80 break-all hover:text-olive-dark hover:underline hover:underline-offset-4"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-ink/80 hover:text-olive-dark hover:underline hover:underline-offset-4"
              >
                WhatsApp — {site.phoneDisplay}
              </a>
            </li>
            {socialEntries.map(([name, url]) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink/80 capitalize hover:text-olive-dark hover:underline hover:underline-offset-4"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-muted sm:px-8">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <p>Built with Next.js · Johannesburg, ZA</p>
        </div>
      </div>
    </footer>
  );
}
