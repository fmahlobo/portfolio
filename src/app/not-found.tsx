import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-24 text-center sm:px-8">
      <p className="font-mono text-xs tracking-[0.2em] text-olive uppercase">404</p>
      <h1 className="mt-4 font-serif text-5xl font-medium tracking-tight text-ink">
        This page wandered off.
      </h1>
      <p className="mx-auto mt-4 max-w-md leading-7 text-ink/75">
        The page you&apos;re looking for doesn&apos;t exist — but the rest of the site does.
      </p>
      <p className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-olive-dark"
        >
          Back home
        </Link>
        <Link
          href="/work"
          className="rounded-full border border-ink/25 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-olive hover:text-olive-dark"
        >
          View work
        </Link>
      </p>
    </div>
  );
}
