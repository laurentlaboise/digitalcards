import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export async function MarketingShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
    </>
  );
}
