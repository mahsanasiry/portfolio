"use client";

import { useState, type FormEvent } from "react";
import { profile, web3formsKey } from "@/content/profile";
import { mailtoLink, messageSchema, sendMessage, type Message } from "@/lib/contact";

type Errors = Partial<Record<keyof Message, string>>;
type Status = "idle" | "sending" | "sent" | "opened" | "failed";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
] as const;

const statusText: Record<Status, string> = {
  idle: "",
  sending: "Sending your message…",
  sent: "Thank you. Your message has been sent.",
  opened: "Your email app should open with the message ready. Press send there.",
  failed: `The message could not be sent. Please email ${profile.email} directly.`,
};

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = messageSchema.safeParse(Object.fromEntries(data));

    if (!parsed.success) {
      const found = parsed.error.flatten().fieldErrors;
      setErrors({ name: found.name?.[0], email: found.email?.[0], message: found.message?.[0] });
      setStatus("idle");
      const first = fields.find((field) => found[field.name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    setErrors({});
    // Hidden field that people never see; only automated spam fills it in.
    if (data.get("botcheck")) return;

    if (!web3formsKey) {
      window.location.href = mailtoLink(profile.email, parsed.data);
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      await sendMessage(web3formsKey, parsed.data);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-6 text-ink">
      {fields.map(({ name, label, type, autoComplete }) => {
        const props = {
          id: name,
          name,
          autoComplete,
          className: "field",
          required: true,
          "aria-invalid": Boolean(errors[name]),
          "aria-describedby": errors[name] ? `${name}-error` : undefined,
        };
        return (
          <div key={name}>
            <label htmlFor={name} className="text-sm text-muted">{label}</label>
            {type === "textarea" ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
            {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm font-semibold text-red-600 dark:text-red-300">{errors[name]}</p>}
          </div>
        );
      })}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
      <button type="submit" disabled={status === "sending"} className="button button-primary w-full">
        {status === "sending" ? "Sending…" : web3formsKey ? "Send message" : "Write in my email app"}
      </button>
      <p role="status" className="text-sm font-semibold">{statusText[status]}</p>
    </form>
  );
}
