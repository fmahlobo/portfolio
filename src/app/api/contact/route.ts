import { site } from "@/lib/site";

/**
 * Contact form endpoint.
 *
 * If RESEND_API_KEY + CONTACT_FROM_EMAIL are set, messages are delivered
 * via Resend to CONTACT_TO_EMAIL (default: fmahlobo91@gmail.com).
 * If email is not configured, returns 503 so the client form can fall back
 * to opening the visitor's mail app (mailto:) — nothing is silently lost.
 */

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: {
    name?: unknown;
    email?: unknown;
    type?: unknown;
    subject?: unknown;
    message?: unknown;
    website?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const type = typeof body.type === "string" ? body.type.trim() : "Project enquiry";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  // Honeypot: bots filled the hidden field — pretend success, send nothing.
  if (website) {
    return Response.json({ ok: true });
  }

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: "Please fill in your name, email and message." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (name.length > 200 || email.length > 254 || message.length > 10000 || subject.length > 200) {
    return Response.json({ ok: false, error: "That message is a bit long — please trim it down." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? site.email;

  if (!apiKey || !fromEmail) {
    return Response.json(
      { ok: false, code: "email_not_configured", error: "Email delivery is not configured yet." },
      { status: 503 },
    );
  }

  const finalSubject = subject || `[Portfolio] ${type} from ${name}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: finalSubject,
        text: `${message}\n\n— ${name} (${email})\nVia ${site.name} portfolio contact form (${type})`,
      }),
    });

    if (!res.ok) {
      return Response.json(
        { ok: false, error: "Could not send that just now. Please email me directly." },
        { status: 502 },
      );
    }
  } catch {
    return Response.json(
      { ok: false, error: "Could not send that just now. Please email me directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
