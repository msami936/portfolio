"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { profile } from "@/content/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Serverless contact form: validates input, then opens the visitor's email
 * client with a pre-filled message. Nothing is stored or sent to a third party.
 * To use a hosted service instead (e.g. Formspree, Resend), replace `onSubmit`.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please add a valid email address.";
    if (message.length < 10) next.message = "A few more words, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address is visible anyway */
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-ink-950/60 px-4 py-3 text-[0.95rem] text-paper placeholder:text-paper-mute/70 transition-colors focus:border-ember/60 focus:outline-none aria-[invalid=true]:border-ember";

  return (
    <div className="surface rounded-[28px] p-6 sm:p-8">
      <form noValidate onSubmit={onSubmit} className="space-y-4" aria-describedby="form-note">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-paper-dim">Name</label>
            <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
            {errors.name && <p id="name-err" className="mt-1.5 text-xs text-ember-soft">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-paper-dim">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
            {errors.email && <p id="email-err" className="mt-1.5 text-xs text-ember-soft">{errors.email}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm text-paper-dim">What are you working on?</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={`${field} resize-y`}
            placeholder="A role, a research collaboration, or a hard problem…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-err" : undefined}
          />
          {errors.message && <p id="message-err" className="mt-1.5 text-xs text-ember-soft">{errors.message}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p id="form-note" className="max-w-xs text-xs leading-relaxed text-paper-mute">
            Opens your email app with the message ready to send. Nothing is stored on this site.
          </p>
          <button
            type="submit"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-paper-hover"
          >
            Compose email
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
          </button>
        </div>
        <p role="status" aria-live="polite" className="text-sm text-mint empty:hidden">
          {sent ? "Your email app should now be open. If it isn't, write to me directly at the address below." : ""}
        </p>
      </form>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
        <a href={`mailto:${profile.email}`} className="truncate font-mono text-sm text-paper hover:text-ember">
          {profile.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-paper-dim transition-colors hover:border-line-strong hover:text-paper"
        >
          {copied ? <Check className="size-3.5 text-mint" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
