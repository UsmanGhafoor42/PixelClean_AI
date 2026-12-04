import Link from "next/link";
import BgRemover from "@/components/BgRemover";
import { AdUnit } from "@/components/site/AdUnit";
import { FaqSection } from "@/components/site/FaqSection";
import { JsonLd } from "@/components/site/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { homeFaqs } from "@/lib/faq";
import { softwareApplicationJsonLd } from "@/lib/seo";
import { exportFormats, supportedFormats } from "@/lib/site";
import {
  BadgeCheck,
  Brush,
  Download,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const studioItems = [
  {
    icon: Sparkles,
    title: "AI Cutout",
    text: "Transparent results with export-ready PNG, WebP, or JPEG output.",
  },
  {
    icon: Brush,
    title: "Area Restore",
    text: "Brush original background details back into selected parts of the image.",
  },
  {
    icon: Layers3,
    title: "Preview Backdrops",
    text: "Inspect edges on checker, light, dark, and brand-color surfaces.",
  },
  {
    icon: Download,
    title: "Optimized Export",
    text: "Tune quality and compression before downloading the finished file.",
  },
];

const howItWorks = [
  {
    title: "Upload your image",
    text: "Add a JPEG, PNG, or WebP photo up to 25 MB. Processing starts in your browser.",
  },
  {
    title: "Remove the background",
    text: "The on-device AI model separates the subject and creates a transparent cutout.",
  },
  {
    title: "Restore and preview",
    text: "Brush back edges if needed, then check transparency on multiple preview surfaces.",
  },
  {
    title: "Export polished files",
    text: "Download PNG, WebP, or JPEG. Optional optimize export re-encodes the cutout temporarily on the server and returns the file without long-term storage.",
  },
];

export default function Home() {
  return (
    <main className="text-foreground">
      <JsonLd data={softwareApplicationJsonLd()} />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.44fr)_minmax(310px,0.56fr)] lg:px-8 lg:py-8">
        <div className="min-w-0">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <Badge variant="success" className="mb-3 gap-2">
                <BadgeCheck size={14} aria-hidden="true" />
                Free online studio
              </Badge>
              <h1 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                Free AI background remover for product photos, portraits, and
                transparent PNGs
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                PixelClean AI removes image backgrounds in your browser, lets
                you restore edges, preview cutouts, and export optimized PNG,
                WebP, or JPEG files for listings, design work, and social posts.
              </p>
            </div>

            <Badge variant="outline" className="w-fit gap-2 bg-card">
              <ShieldCheck size={14} aria-hidden="true" />
              Browser-first processing
            </Badge>
          </div>

          <AdUnit
            className="mb-6"
            slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP}
          />

          <BgRemover />

          <AdUnit
            className="mt-6"
            slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID}
          />
        </div>

        <aside className="space-y-4 lg:pt-[7.4rem]">
          <Card>
            <CardHeader>
              <CardTitle>Studio Controls</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              {studioItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="grid grid-cols-[2.5rem_1fr] gap-3"
                    key={item.title}
                  >
                    <div className="grid h-10 w-10 place-items-center rounded-md bg-secondary text-secondary-foreground">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-foreground">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-white">Export Notes</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm leading-6 text-white/90">
              {exportFormats.map((format) => (
                <p key={format.id}>
                  <strong className="text-sky-300">{format.label}</strong>{" "}
                  {format.detail}
                </p>
              ))}
            </CardContent>
          </Card>
        </aside>
      </section>

      <section className="border-y border-border bg-card/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-foreground">
            How AI background removal works
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
            Cutout generation runs locally with browser models. Optional export
            optimization may send the already-processed cutout to our API for
            re-encoding, then returns the file. We do not keep a long-term image
            archive or use uploads for model training.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {howItWorks.map((step, index) => (
              <div
                key={step.title}
                className="rounded-lg border border-border bg-background p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground">
          Supported formats and image quality
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Upload support</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-muted-foreground">
              <p>
                PixelClean AI accepts {supportedFormats.join(", ")} images up to
                25 MB. For best edge quality, start with a well-lit photo and
                avoid heavily compressed sources.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Explore more tools</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {[
                { href: "/remove-background", label: "Remove Background" },
                { href: "/transparent-background", label: "Transparent PNG" },
                { href: "/image-compressor", label: "Image Compressor" },
                { href: "/product-photo-editor", label: "Product Photo Editor" },
                { href: "/blog", label: "Guides & Blog" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  {item.label}
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <FaqSection items={homeFaqs} />
    </main>
  );
}
