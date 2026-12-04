import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact PixelClean AI for product support, feedback, privacy questions, or partnership inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <h1 className="text-4xl font-semibold text-foreground">Contact</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Reach the PixelClean AI team for support, feedback, advertising, or
          privacy questions. We aim to reply within a few business days.
        </p>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Direct email</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
            <p>
              For urgent privacy requests, include “Privacy” in the subject line.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Send a message</CardTitle>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </main>
  );
}
