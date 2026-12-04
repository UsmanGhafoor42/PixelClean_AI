import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About PixelClean AI",
  description:
    "Learn about PixelClean AI, our browser-first background removal mission, and how we handle image processing.",
  path: "/about",
  keywords: ["about pixelclean ai", "background remover", "image editing tools"],
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-foreground">About PixelClean AI</h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        {siteConfig.name} is a free online studio for removing image
        backgrounds, restoring edges, previewing transparent cutouts, and
        exporting polished PNG, WebP, or JPEG files.
      </p>

      <div className="mt-10 grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Our mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              We want creators, sellers, and marketers to prepare clean images
              quickly without installing desktop software or creating an account.
            </p>
            <p>
              The product focuses on one clear job: turn ordinary photos into
              export-ready cutouts with enough control to fix edges before
              download.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How processing works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Background removal and brush editing run in your browser. Optional
              export optimization can temporarily send the processed cutout to
              our optimize API for re-encoding. That request is rate-limited,
              returned to your device, and not kept as a long-term stored asset.
            </p>
            <p>
              Read the full details in our{" "}
              <Link href="/privacy-policy" className="font-semibold text-foreground underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            <p>
              Questions, feedback, or partnership notes are welcome at{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {siteConfig.contactEmail}
              </a>{" "}
              or through our{" "}
              <Link href="/contact" className="font-semibold text-foreground underline-offset-4 hover:underline">
                contact page
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
