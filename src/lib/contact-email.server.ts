import { COMPANY } from "./content";
import { buildContactEmail, type ContactInput, type ContactResult } from "./contact";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function sendContactEmail(data: ContactInput): Promise<ContactResult> {
  const apiKey = process.env.RESEND_API_KEY;

  // An email draft is an honest, usable fallback when automatic sending is unavailable.
  if (!apiKey) return { status: "email-client" };

  const { subject, body } = buildContactEmail(data);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "GrayBit Labs <noreply@graybitlabs.com>",
        to: [process.env.CONTACT_EMAIL || COMPANY.email],
        reply_to: data.email,
        subject,
        text: body,
        html: `<div style="font-family: sans-serif; line-height: 1.7"><h1>New project inquiry</h1><p style="white-space: pre-wrap">${escapeHtml(body)}</p></div>`,
      }),
    });

    if (!response.ok) {
      console.error("[contact] Email provider rejected the inquiry", { status: response.status });
      return {
        status: "error",
        message: "We couldn't send your message. Please try again or send it by email below.",
      };
    }

    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== "object" ||
      !("id" in result) ||
      typeof result.id !== "string" ||
      !result.id
    ) {
      console.error("[contact] Email provider did not confirm acceptance");
      return {
        status: "error",
        message: "We couldn't confirm your message was sent. Please contact us by email below.",
      };
    }

    return { status: "sent" };
  } catch {
    console.error("[contact] Email delivery request failed");
    return {
      status: "error",
      message:
        "We couldn't confirm your message was sent. Your brief is still here; you can send it by email below.",
    };
  }
}
