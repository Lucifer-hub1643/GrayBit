import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness, Mail } from "lucide-react";
import lattice from "@/assets/hero-lattice.jpg";
import { SectionReveal } from "@/components/SectionReveal";
import { SiteLayout } from "@/components/SiteLayout";
import { COMPANY, SITE_URL } from "@/lib/content";

const CAREERS_EMAIL = "career@graybitlabs.com";

const description =
  "Explore open roles at GrayBit Labs and get in touch with the team building production AI and software.";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: `Careers | ${COMPANY.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Careers | ${COMPANY.name}` },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/careers` }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <SiteLayout contactEmail={CAREERS_EMAIL}>
      <section className="relative isolate overflow-hidden border-b border-border grid-pattern">
        <img
          src={lattice}
          width={1920}
          height={1080}
          alt=""
          fetchPriority="high"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[62%_center] opacity-45 [mask-image:linear-gradient(100deg,transparent_8%,black_95%)] md:w-[68%] md:opacity-85 md:[mask-image:linear-gradient(90deg,transparent,black_45%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24 lg:py-28">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-accent">Careers</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-[4.5rem] font-medium tracking-tight leading-[1.05]">
            <span className="block text-silver">Build with</span>
            <span className="block text-electric">GrayBit Labs.</span>
          </h1>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-foreground/75 md:max-w-md md:text-lg">
            We’re ML engineers and software developers working on the models, tools, and
            applications people use every day.
          </p>
          <Link
            to="/work"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground/85 hover:text-accent transition-colors"
            data-cursor="grow"
          >
            Explore our work{" "}
            <ArrowRight
              aria-hidden
              className="size-4 text-accent transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="open-positions"
        className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="open-positions"
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-silver"
            >
              Open positions
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">Hiring enquiries</p>
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="mt-2 inline-flex items-center gap-2 text-base text-foreground/90 hover:text-accent transition-colors"
              data-cursor="grow"
            >
              <Mail aria-hidden className="size-4 text-accent" /> {CAREERS_EMAIL}
            </a>
          </div>
          <SectionReveal className="lg:col-span-8">
            <div className="flex flex-col items-start gap-5 rounded-2xl border border-border bg-card/50 p-7 sm:flex-row md:p-9">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <BriefcaseBusiness className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                  No current openings
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65 md:text-base">
                  When a role opens, you’ll find the details and how to apply here.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </SiteLayout>
  );
}
