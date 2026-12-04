import Link from "next/link";
import BgRemover from "@/components/BgRemover";
import { AdUnit } from "@/components/site/AdUnit";
import { FaqSection } from "@/components/site/FaqSection";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { exportFormats, supportedFormats } from "@/lib/site";

type ToolPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  steps: Array<{ title: string; text: string }>;
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ href: string; label: string }>;
};

export function ToolPageShell({
  eyebrow,
  title,
  description,
  highlights,
  steps,
  faqs,
  related,
}: ToolPageShellProps) {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Badge variant="outline" className="mb-4 bg-card">
          {eyebrow}
        </Badge>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
          {description}
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <AdUnit
        className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8"
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP}
      />

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <BgRemover />
      </section>

      <AdUnit
        className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID}
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>How it works</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="grid grid-cols-[2rem_1fr] gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-md bg-secondary text-sm font-semibold">
                  {index + 1}
                </div>
                <div>
                  <h2 className="font-semibold text-foreground">{step.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Formats and export</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm leading-6 text-muted-foreground">
            <p>
              Supported uploads: {supportedFormats.join(", ")}. Maximum upload
              size is 25 MB.
            </p>
            {exportFormats.map((format) => (
              <p key={format.id}>
                <span className="font-semibold text-foreground">
                  {format.label}:
                </span>{" "}
                {format.detail}
              </p>
            ))}
          </CardContent>
        </Card>
      </section>

      <FaqSection items={faqs} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground">Related tools</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {related.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
