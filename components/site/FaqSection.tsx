import { faqJsonLd } from "@/lib/seo";

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqSection({
  title = "Frequently asked questions",
  items,
}: {
  title?: string;
  items: FaqItem[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }}
      />
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <details
            key={item.question}
            className="rounded-lg border border-border bg-card p-5 open:shadow-sm"
          >
            <summary className="cursor-pointer list-none text-base font-semibold text-foreground">
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
