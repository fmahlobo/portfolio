import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="font-serif text-4xl leading-tight font-medium tracking-tight text-ink mt-10 mb-4 text-balance">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-serif text-3xl leading-snug font-medium tracking-tight text-ink mt-10 mb-3 text-balance">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-serif text-2xl leading-snug font-medium text-ink mt-8 mb-2">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-[1.05rem] leading-8 text-ink/85 my-4">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-olive-dark underline decoration-olive/40 underline-offset-4 hover:decoration-olive"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="my-4 space-y-2 pl-5 list-disc marker:text-olive">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 space-y-2 pl-5 list-decimal marker:text-olive">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-8 text-ink/85">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-olive pl-5 font-serif text-xl italic leading-relaxed text-ink/90">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-olive-tint px-1.5 py-0.5 font-mono text-[0.9em] text-olive-dark">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-lg bg-ink p-4 text-sm leading-6 text-paper">
      {children}
    </pre>
  ),
  hr: () => <hr className="my-10 border-line" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
