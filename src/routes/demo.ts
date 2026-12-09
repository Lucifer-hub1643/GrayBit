import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

function redirectToBooking() {
  return new Response(null, {
    status: 302,
    headers: {
      Location:
        "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0XtiCEfRi9BDcx_bkXhYphHerx1eq_F6PUo3YpYfWbBTsqCQt32-qa0nnh0KxSSG-itsbPgsh8",
      "Cache-Control": "no-store",
    },
  });
}

export const Route = createFileRoute("/demo")({
  server: {
    handlers: { GET: redirectToBooking, HEAD: redirectToBooking },
  },
});
