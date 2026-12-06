import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function SiteLayout({
  children,
  contactEmail,
}: {
  children: React.ReactNode;
  contactEmail?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 pt-24 md:pt-32">{children}</main>
      <SiteFooter contactEmail={contactEmail} />
    </div>
  );
}
