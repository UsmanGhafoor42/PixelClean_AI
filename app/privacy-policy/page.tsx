import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for PixelClean AI covering browser image processing, temporary export optimization, cookies, analytics, and advertising.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "1. Overview",
    body: [
      `This Privacy Policy explains how ${siteConfig.name} (“we”, “us”) handles information when you use our website and free image tools.`,
      "We designed the product to keep background removal in your browser whenever possible and to avoid building a long-term image archive.",
    ],
  },
  {
    title: "2. Image processing",
    body: [
      "Background removal, previewing, and brush editing happen locally in your browser using client-side models and canvas APIs. Your original image is not uploaded to our servers for cutout generation.",
      "If you use optimized export, the already-processed cutout may be sent temporarily to our `/api/optimize` endpoint so the server can re-encode it with Sharp into PNG, WebP, or JPEG. The optimized file is returned in the response.",
      "We do not intentionally retain optimized exports as a stored library, do not offer account-based image history, and do not use uploaded or processed images to train machine-learning models.",
      "Like most web services, short-lived processing may exist in memory or logs during request handling. We configure the optimize endpoint with `Cache-Control: no-store` and rate limiting to reduce abuse.",
    ],
  },
  {
    title: "3. Contact form and communications",
    body: [
      "If you submit the contact form, we receive the name, email address, subject, and message you provide so we can respond. Contact submissions are rate-limited.",
      `You may also email us directly at ${siteConfig.contactEmail}.`,
    ],
  },
  {
    title: "4. Analytics",
    body: [
      "If Google Analytics 4 is enabled, we may collect aggregated usage data such as pages viewed, approximate location derived from IP, device/browser information, and referral sources. IP anonymization is requested when the analytics script is configured.",
      "Analytics helps us understand which tools and articles are useful. You can block analytics with browser settings or extensions.",
    ],
  },
  {
    title: "5. Advertising",
    body: [
      "We may display Google AdSense advertisements to support the free tools. Google and its partners may use cookies or similar technologies to serve ads based on your visits to this and other sites, subject to Google’s policies and any consent requirements in your region.",
      "AdSense is only loaded when a publisher ID is configured. We recommend reviewing Google’s advertising and privacy documentation for details on ad personalization controls.",
    ],
  },
  {
    title: "6. Cookies and local storage",
    body: [
      "Essential site operation may use local browser storage for editor state. Advertising and analytics providers may set their own cookies when enabled.",
      "If you are in a region that requires a consent management platform for advertising cookies, we will introduce a certified CMP before enabling personalized ads for those visitors.",
    ],
  },
  {
    title: "7. Rate limiting and security",
    body: [
      "API routes such as image optimization and contact submission are rate-limited. When Redis credentials are configured, limits are enforced with Upstash Redis. Otherwise a process-local limiter is used for development and single-instance deployments.",
      "Rate limiting uses coarse request metadata such as IP address to protect service availability.",
    ],
  },
  {
    title: "8. Data retention",
    body: [
      "We do not operate a user image gallery. Contact messages are retained only as needed to respond. Server logs may be retained for a limited period for security and reliability.",
    ],
  },
  {
    title: "9. Children’s privacy",
    body: [
      "The service is not directed to children under 13, and we do not knowingly collect personal information from children.",
    ],
  },
  {
    title: "10. Changes and contact",
    body: [
      "We may update this policy as the product evolves. The “Last updated” date below will change when we do.",
      `Privacy questions: ${siteConfig.contactEmail}`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-foreground">Privacy Policy</h1>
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
