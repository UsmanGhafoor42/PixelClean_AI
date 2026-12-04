import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "Terms of Use for PixelClean AI covering acceptable use, service limitations, and intellectual property.",
  path: "/terms",
});

const sections = [
  {
    title: "1. Acceptance",
    body: [
      `By using ${siteConfig.name}, you agree to these Terms of Use and our Privacy Policy. If you do not agree, do not use the service.`,
    ],
  },
  {
    title: "2. Service description",
    body: [
      "PixelClean AI provides free browser-based tools for background removal, cutout editing, and image export. Features may change as we improve the product.",
      "The service is provided on an “as is” and “as available” basis without warranties of uninterrupted availability or perfect segmentation quality.",
    ],
  },
  {
    title: "3. Acceptable use",
    body: [
      "You may only upload images you have the right to process. Do not use the service for unlawful content, malware distribution, abusive automated traffic, or attempts to disrupt rate limits and infrastructure.",
      "We may throttle or block abusive traffic to protect the platform.",
    ],
  },
  {
    title: "4. Intellectual property",
    body: [
      "You retain rights to images you upload and exports you create, subject to the rights of any third parties depicted or owning those images.",
      "The PixelClean AI name, branding, site design, and software remain our property or that of our licensors.",
    ],
  },
  {
    title: "5. Advertising and third-party services",
    body: [
      "The site may display advertisements and load analytics or advertising scripts from third parties such as Google. Those providers have their own terms and privacy practices.",
    ],
  },
  {
    title: "6. Limitation of liability",
    body: [
      "To the fullest extent permitted by law, PixelClean AI is not liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, data, or business opportunities arising from your use of the service.",
    ],
  },
  {
    title: "7. Changes",
    body: [
      "We may update these terms. Continued use after changes means you accept the revised terms.",
    ],
  },
  {
    title: "8. Contact",
    body: [`Questions about these terms: ${siteConfig.contactEmail}`],
  },
];

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-foreground">Terms of Use</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: April 30, 2026</p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold text-foreground">{section.title}</h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
