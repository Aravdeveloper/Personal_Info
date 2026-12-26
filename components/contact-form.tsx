"use client";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";

/* Optional: any endpoint accepting a JSON POST (Formspree, an Azure Function, ...).
   Without one, the form opens the visitor's email app with the message filled in. */
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mail" | "error">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!endpoint) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const message = {
    idle: endpoint ? "" : "This opens your email app with the message ready to send.",
    sending: "Sending your message.",
    sent: "Message sent. Thank you, I will reply by email.",
    mail: `Your email app should now be open. If not, write to ${profile.email}.`,
    error: `The message could not be sent. Please email ${profile.email} instead.`,
  }[status];

  return (
    <form onSubmit={submit} className="panel grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
      <label className="grid gap-1.5 font-medium">Name<input className="field font-normal" id="contact-name" name="name" autoComplete="name" required /></label>
      <label className="grid gap-1.5 font-medium">Email<input className="field font-normal" id="contact-email" name="email" type="email" autoComplete="email" required /></label>
      <label className="grid gap-1.5 font-medium sm:col-span-2">Subject<input className="field font-normal" id="contact-subject" name="subject" required /></label>
      <label className="grid gap-1.5 font-medium sm:col-span-2">Message<textarea className="field font-normal" id="contact-message" name="message" rows={5} required /></label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn btn-main" disabled={status === "sending"}><Send size={17} aria-hidden />{endpoint ? "Send message" : "Write email"}</button>
        <p role="status" className={`min-w-0 flex-1 basis-60 text-[.95rem] ${status === "error" ? "text-bad" : "text-muted"}`}>{message}</p>
      </div>
    </form>
  );
}
