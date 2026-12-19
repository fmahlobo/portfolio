const skills = [
  "Large Language Models",
  "LLM Fine-Tuning",
  "AI Agents",
  "Model Context Protocol",
  "Retrieval-Augmented Generation",
  "Prompt Engineering",
  "Private LLM Deployment",
  "Data Analytics",
  "Python",
  "API Integration",
  "TypeScript",
  "Next.js",
];

/** A slow, editorial ticker of core capabilities. Duplicated copy is decorative. */
export default function SkillMarquee() {
  return (
    <section
      aria-label="Selected skills"
      className="skill-marquee overflow-hidden border-b border-line bg-parchment/50 print:hidden"
    >
      <div className="skill-marquee-track py-2.5">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
            {skills.map((skill) => (
              <li
                key={`${copy}-${skill}`}
                className="flex items-center gap-8 pr-8 font-mono text-[0.7rem] tracking-[0.18em] whitespace-nowrap text-muted uppercase"
              >
                {skill}
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-olive/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
