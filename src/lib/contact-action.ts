import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { sendContactEmail } = await import("./contact-email.server");
    return sendContactEmail(data);
  });
