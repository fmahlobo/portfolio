"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "mailto" }
  | { kind: "error"; message: string };

const inputClass =
  "w-full rounded-lg border border-line bg-white/70 px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus:border-olive focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      type: String(data.get("type") ?? "Project enquiry"),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      // Honeypot — must stay empty. Bots fill it, the API silently drops those.
      website: String(data.get("website") ?? ""),
    };

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));

      if (res.ok && body.ok) {
        setStatus({ kind: "sent" });
        form.reset();
        return;
      }

      if (res.status === 503) {
        // No email backend configured yet — hand off to the visitor's mail app.
        const subject = encodeURIComponent(
          payload.subject || `[Portfolio] ${payload.type} from ${payload.name}`,
        );
        const text = encodeURIComponent(
          `${payload.message}\n\n— ${payload.name} (${payload.email})`,
        );
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${text}`;
        setStatus({ kind: "mailto" });
        return;
      }

      setStatus({
        kind: "error",
        message:
          body?.error ??
          "Something went wrong sending that. Please email me directly instead.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error — please email me directly instead.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {/* Honeypot field (hidden from people) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website{" "}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" placeholder="Jane Smith" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@example.com" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="type" className="mb-1.5 block text-sm font-medium text-ink">
            I&apos;m here about
          </label>
          <select id="type" name="type" className={inputClass} defaultValue="A project">
            <option>A project</option>
            <option>A role / hiring</option>
            <option>Freelance work</option>
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-ink">
            Subject
          </label>
          <input id="subject" name="subject" placeholder="Website for my business" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Tell me a bit about your project, role, or timeline…"
          className={inputClass}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-olive-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-muted">
          Prefer email?{" "}
          <a href={`mailto:${site.email}`} className="text-olive-dark underline underline-offset-4 hover:text-olive">
            {site.email}
          </a>
        </p>
      </div>

      {status.kind === "sent" && (
        <p role="status" className="rounded-lg border border-olive/30 bg-olive-tint px-4 py-3 text-sm text-olive-dark">
          Thank you — your message is on its way. I&apos;ll reply within 1–2 business days.
        </p>
      )}
      {status.kind === "mailto" && (
        <p role="status" className="rounded-lg border border-line bg-parchment px-4 py-3 text-sm text-ink/85">
          Your email app should have opened with the message ready to send. If it didn&apos;t, email me at{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-olive-dark underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      )}
      {status.kind === "error" && (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {status.message}
        </p>
      )}
    </form>
  );
}
