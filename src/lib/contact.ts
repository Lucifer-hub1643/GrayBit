import { z } from "zod";
import { COMPANY } from "./content";

const singleLine = z
  .string()
  .trim()
  .regex(/^[^\r\n]*$/, "Please use a single line");

export const contactSchema = z.object({
  name: singleLine.min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  company: singleLine.max(200).optional(),
  budget: singleLine.max(100).optional(),
  services: z.string().trim().max(500),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult =
  | { status: "sent" }
  | { status: "email-client" }
  | { status: "error"; message: string };

export function buildContactEmail(data: ContactInput) {
  return {
    subject: `Project inquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`,
    body: [
      `Hello ${COMPANY.name},`,
      "",
      data.message,
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      ...(data.company ? [`Company: ${data.company}`] : []),
      ...(data.budget ? [`Budget: ${data.budget}`] : []),
      `Services: ${data.services || "Not specified"}`,
    ].join("\r\n"),
  };
}

export function buildContactMailto(data?: ContactInput) {
  if (!data) return `mailto:${COMPANY.email}`;
  const { subject, body } = buildContactEmail(data);
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildContactGmailUrl(data?: ContactInput) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: COMPANY.email });
  if (data) {
    const { subject, body } = buildContactEmail(data);
    params.set("su", subject);
    params.set("body", body);
  }
  return `https://mail.google.com/mail/?${params}`;
}

export function buildWhatsAppUrl(phone: string) {
  const message = `Hi ${COMPANY.name}, I'd like to discuss a project.`;
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
