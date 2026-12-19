import type { Project } from "@/lib/site";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article
      tabIndex={0}
      className="expandable-card motion-card group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white/60 hover:shadow-[0_22px_48px_-24px_rgba(27,25,21,0.38)]"
    >
      <div className="flex h-28 shrink-0 items-end justify-between bg-parchment px-5 pb-4">
        <span className="card-number font-serif text-6xl leading-none font-medium text-olive/85 italic">
          {num}
        </span>
        <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 py-4">
        <p className="font-mono text-[0.7rem] tracking-[0.18em] text-olive uppercase">
          {project.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink group-hover:text-olive-dark">
          {project.title}
        </h3>
        <p className="mt-2 leading-7 text-ink/75">{project.summary}</p>

        <div className="expandable-card-details">
          <div className="expandable-card-details-inner">
            <ul className="expandable-card-list" aria-label={`${project.title} highlights`}>
              <li>{project.outcome}</li>
              <li>
                Stack: {project.stack.join(" · ")}
              </li>
            </ul>

            {(project.liveUrl || project.codeUrl) && (
              <p className="mt-4 flex gap-4 text-sm">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-medium text-olive-dark hover:text-olive"
                  >
                    Live site ↗
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-medium text-olive-dark hover:text-olive"
                  >
                    Code ↗
                  </a>
                )}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
