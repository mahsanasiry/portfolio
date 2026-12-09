import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(3000, "Please keep it under 3000 characters."),
});

export type Message = z.infer<typeof messageSchema>;

export async function sendMessage(accessKey: string, message: Message) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: accessKey, subject: `Portfolio message from ${message.name}`, ...message }),
    signal: AbortSignal.timeout(15000),
  });
  const result: { success?: boolean } = await response.json();
  if (!response.ok || !result.success) throw new Error("The message was not accepted.");
}

export function mailtoLink(to: string, { name, email, message }: Message) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
