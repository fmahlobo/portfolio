import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type Props = {
  number: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
};

/** Editorial section heading: numbered eyebrow, serif title, hairline rule. */
export default function SectionHeading({ number, eyebrow, title, intro }: Props) {
  const id = `section-${number}`;
  return (
    <Reveal className="mb-10">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs tracking-[0.2em] text-olive uppercase">
          {number} — {eyebrow}
        </span>
        <span aria-hidden="true" className="section-rule h-px flex-1 bg-line" />
      </div>
      <h2
        id={id}
        className="mt-4 max-w-2xl font-serif text-3xl leading-tight font-medium tracking-tight text-balance text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-3 max-w-2xl leading-7 text-ink/75">{intro}</p>
      )}
    </Reveal>
  );
}
