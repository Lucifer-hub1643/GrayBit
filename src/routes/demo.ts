import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

function redirectToBooking() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: "https://calendar.app.google/y1zqzUfCK3SFiPm38",
      "Cache-Control": "no-store",
    },
  });
}

export const Route = createFileRoute("/demo")({
  server: {
    handlers: { GET: redirectToBooking, HEAD: redirectToBooking },
  },
});
