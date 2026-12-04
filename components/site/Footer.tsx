import Link from "next/link";
import { BrandLogo } from "@/components/site/BrandLogo";
import { footerNav, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            Free browser-based background removal and image export tools for
            creators, sellers, and marketers.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>

        {(
          [
            ["Product", footerNav.product],
            ["Company", footerNav.company],
            ["Legal", footerNav.legal],
          ] as const
        ).map(([title, links]) => (
          <div key={title}>
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <ul className="mt-4 grid gap-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Browser-first cutouts. Temporary export optimization only.</p>
        </div>
      </div>
    </footer>
  );
}
