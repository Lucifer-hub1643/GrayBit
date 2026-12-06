import { afterEach, describe, expect, mock, test } from "bun:test";
import { COMPANY } from "../src/lib/content";
import {
  buildContactEmail,
  buildContactGmailUrl,
  buildContactMailto,
  buildWhatsAppUrl,
  contactSchema,
  type ContactInput,
} from "../src/lib/contact";
import { sendContactEmail } from "../src/lib/contact-email.server";

const inquiry: ContactInput = {
  name: "Asha & Ravi",
  email: "asha+project@example.com",
  company: "R&D India",
  budget: "₹2,00,000",
  services: "AI Agents, Voice AI",
  message: "We need Hindi & English support.\nCan you help with sales + scheduling?",
};

describe("contact links and validation", () => {
  test("email draft preserves all fields, line breaks, Unicode, and reserved URL characters", () => {
    const url = new URL(buildContactMailto(inquiry));
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(COMPANY.email);
    expect(url.searchParams.get("subject")).toBe("Project inquiry from Asha & Ravi (R&D India)");
    const body = url.searchParams.get("body")!;
    for (const value of Object.values(inquiry)) expect(body).toContain(value);
    expect(body).toContain("\r\n");
  });

  test("Gmail receives the same recipient, subject, and complete brief", () => {
    const url = new URL(buildContactGmailUrl(inquiry));
    const email = buildContactEmail(inquiry);
    expect(url.origin).toBe("https://mail.google.com");
    expect(url.searchParams.get("to")).toBe(COMPANY.email);
    expect(url.searchParams.get("su")).toBe(email.subject);
    expect(url.searchParams.get("body")).toBe(email.body);
  });

  test("both published numbers have valid dial and WhatsApp destinations", () => {
    for (const phone of COMPANY.phones) {
      expect(phone.href).toMatch(/^tel:\+91\d{10}$/);
      const whatsapp = new URL(buildWhatsAppUrl(phone.href));
      expect(whatsapp.origin).toBe("https://wa.me");
      expect(whatsapp.pathname).toBe(`/${phone.href.replace(/\D/g, "")}`);
      expect(whatsapp.searchParams.get("text")).toContain(COMPANY.name);
    }
  });

  test("rejects empty and whitespace-only fields, invalid emails, and header injection", () => {
    for (const change of [
      { name: "  " },
      { email: "not-an-email" },
      { message: "          " },
      { name: "Alice\r\nBcc: victim@example.com" },
      { message: "x".repeat(5001) },
    ]) {
      expect(contactSchema.safeParse({ ...inquiry, ...change }).success).toBe(false);
    }
    expect(contactSchema.parse({ ...inquiry, name: "  Asha  " }).name).toBe("Asha");
  });

  test("optional fields are omitted from the draft when blank", () => {
    const email = buildContactEmail({ ...inquiry, company: "", budget: "", services: "" });
    expect(email.subject).toBe("Project inquiry from Asha & Ravi");
    expect(email.body).not.toContain("Company:");
    expect(email.body).not.toContain("Budget:");
    expect(email.body).toContain("Services: Not specified");
  });
});

describe("contact email delivery", () => {
  const originalFetch = globalThis.fetch;
  const originalEnvironment = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_EMAIL: process.env.CONTACT_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  };

  afterEach(() => {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(originalEnvironment)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  test("missing credentials prepares an email draft without claiming success or sending a request", async () => {
    delete process.env.RESEND_API_KEY;
    const fetchMock = mock(() => Promise.reject(new Error("Must not send")));
    globalThis.fetch = fetchMock as typeof fetch;
    expect(await sendContactEmail(inquiry)).toEqual({ status: "email-client" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("successful delivery uses the published inbox, visitor reply-to, text and escaped HTML", async () => {
    process.env.RESEND_API_KEY = "test-only-key";
    delete process.env.CONTACT_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;
    const fetchMock = mock(async () => Response.json({ id: "test-message-id" }));
    globalThis.fetch = fetchMock as typeof fetch;
    expect(
      await sendContactEmail({
        ...inquiry,
        message: '<img src=x onerror="alert(1)"> & project brief',
      }),
    ).toEqual({ status: "sent" });
    const [url, options] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const payload = JSON.parse(options.body as string);
    expect(url).toBe("https://api.resend.com/emails");
    expect(payload.to).toEqual([COMPANY.email]);
    expect(payload.reply_to).toBe(inquiry.email);
    expect(payload.text).toContain('<img src=x onerror="alert(1)">');
    expect(payload.html).toContain("&lt;img");
    expect(payload.html).not.toContain("<img");
  });

  test("configured recipient and verified sender are respected", async () => {
    process.env.RESEND_API_KEY = "test-only-key";
    process.env.CONTACT_EMAIL = "inquiries@example.com";
    process.env.CONTACT_FROM_EMAIL = "GrayBit Labs <website@example.com>";
    const fetchMock = mock(async () => Response.json({ id: "test-message-id" }));
    globalThis.fetch = fetchMock as typeof fetch;
    await sendContactEmail(inquiry);
    const [, options] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const payload = JSON.parse(options.body as string);
    expect(payload.to).toEqual(["inquiries@example.com"]);
    expect(payload.from).toBe("GrayBit Labs <website@example.com>");
  });

  test("provider rejection never reports a sent message", async () => {
    process.env.RESEND_API_KEY = "test-only-key";
    globalThis.fetch = mock(async () =>
      Response.json({ message: "Forbidden" }, { status: 403 }),
    ) as typeof fetch;
    expect((await sendContactEmail(inquiry)).status).toBe("error");
  });

  test("an unconfirmed provider response never reports a sent message", async () => {
    process.env.RESEND_API_KEY = "test-only-key";
    globalThis.fetch = mock(async () => Response.json({})) as typeof fetch;
    expect((await sendContactEmail(inquiry)).status).toBe("error");
  });

  test("network failures and timeouts return a recoverable error", async () => {
    process.env.RESEND_API_KEY = "test-only-key";
    globalThis.fetch = mock(async () => {
      throw new DOMException("Timed out", "TimeoutError");
    }) as typeof fetch;
    expect((await sendContactEmail(inquiry)).status).toBe("error");
  });
});
