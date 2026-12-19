"use client";

import { useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

/**
 * With an endpoint (profile.contactFormEndpoint) the form posts JSON to it.
 * Without one, it opens the visitor's email app with the message filled in,
 * and says so on the button, so nobody thinks a message was sent when it wasn't.
 */
export function ContactForm({ email, endpoint }: { email: string; endpoint: string | null }) {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot: bots fill it, people never see it

    if (!endpoint) {
      const subject = `${data.subject || "Hello"} (from ${data.name})`;
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setState("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, subject: data.subject, message: data.message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setError(`The message didn't go through. Please email ${email} directly.`);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className="border-l-2 border-signal pl-4 text-lg text-ink">
        Message sent. I&rsquo;ll reply to the address you gave.
      </p>
    );
  }

  const field =
    "mt-1.5 block w-full rounded-[3px] border border-line-strong bg-raised px-3 py-2.5 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[0.95rem] font-medium text-ink">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-[0.95rem] font-medium text-ink">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-[0.95rem] font-medium text-ink">
        Subject
        <input name="subject" placeholder="e.g. A question about one of the case studies" className={field} />
      </label>
      <label className="block text-[0.95rem] font-medium text-ink">
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      <label className="hidden" aria-hidden="true">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {state === "error" && (
        <p role="alert" className="text-[0.95rem] text-red-700">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex items-center rounded-[3px] border border-ink bg-ink px-5 py-2.5 font-medium text-paper transition-colors hover:border-accent hover:bg-accent disabled:opacity-60"
        >
          {endpoint ? (state === "sending" ? "Sending…" : "Send message") : "Open in your email app"}
        </button>
        {!endpoint && <span className="text-sm text-muted">Your message is filled in. You send it from your own email.</span>}
      </div>
    </form>
  );
}
