"use client";

import { useState } from "react";
import { contactFormEndpoint, site } from "@/lib/site";

const interests = [
  "Joining TCCA",
  "Volunteering",
  "Cultural events",
  "Leadership roles",
  "Something else",
];

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const emptyForm = { name: "", email: "", interest: interests[0], message: "" };

async function sendMessage(form: typeof emptyForm, honeypot: string) {
  const response = await fetch(contactFormEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...form,
      _subject: `TCCA website: message from ${form.name}`,
      _template: "table",
      _honey: honeypot,
    }),
  });

  const data = await response.json().catch(() => null);
  // FormSubmit returns success as the string "true" or "false".
  const succeeded = response.ok && String(data?.success) === "true";
  if (!succeeded) {
    throw new Error(
      data?.message ?? `Form service responded with status ${response.status}`,
    );
  }
}

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ kind: "sending" });
    try {
      await sendMessage(
        { ...form, name: form.name.trim(), email: form.email.trim(), message: form.message.trim() },
        honeypot,
      );
      setForm(emptyForm);
      setStatus({ kind: "sent" });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({ kind: "error", message: (error as Error).message });
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
        <h2 className="font-serif text-2xl font-semibold text-emerald-900">Message sent</h2>
        <p className="mt-2 text-stone-700">
          Thanks for reaching out. An officer will reply to your email soon. In
          the meantime, come say hi on Discord.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={site.links.discord} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Join our Discord
          </a>
          <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn-secondary">
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const fieldClass =
    "mt-2 block w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30";
  const sending = status.kind === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium text-stone-800">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} value={form.name} onChange={update} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="font-medium text-stone-800">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} value={form.email} onChange={update} className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="font-medium text-stone-800">What are you interested in?</label>
        <select id="interest" name="interest" value={form.interest} onChange={update} className={fieldClass}>
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="font-medium text-stone-800">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          value={form.message}
          onChange={update}
          placeholder="Tell us a bit about yourself and what you'd like to know."
          className={fieldClass}
        />
      </div>

      {/* Spam trap: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="_honey">Leave this empty</label>
        <input id="_honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div aria-live="polite">
        {status.kind === "error" && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800">
            Your message wasn&apos;t sent. {status.message} Try again, or email
            us at{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>

      <button type="submit" disabled={sending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
