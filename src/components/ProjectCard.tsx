import type { Project } from "@/lib/site";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white/60 transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(27,25,21,0.35)]">
      <div className="flex h-36 items-end justify-between bg-parchment px-5 pb-4">
        <span className="font-serif text-6xl leading-none font-medium text-olive/85 italic">
          {num}
        </span>
        <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 py-5">
        <p className="font-mono text-[0.7rem] tracking-[0.18em] text-olive uppercase">
          {project.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink group-hover:text-olive-dark">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 leading-7 text-ink/75">{project.summary}</p>
        <p className="mt-4 border-l-2 border-olive pl-3 text-sm leading-6 text-olive-dark">
          {project.outcome}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[0.7rem] text-ink/75"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(project.liveUrl || project.codeUrl) && (
          <p className="mt-5 flex gap-4 text-sm">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-olive-dark underline underline-offset-4 hover:text-olive"
              >
                Live site ↗
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-olive-dark underline underline-offset-4 hover:text-olive"
              >
                Code ↗
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}
