import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdUnit } from "@/components/site/AdUnit";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return buildMetadata({
      title: "Article not found",
      description: "The requested PixelClean AI article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-muted-foreground">
        <Link href="/blog" className="hover:text-foreground">
          Blog
        </Link>{" "}
        · {post.date} · {post.readingTime}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight text-foreground">
        {post.title}
      </h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        {post.description}
      </p>

      <AdUnit
        className="my-8"
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE}
      />

      <article className="space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold text-foreground">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {section.bullets ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>

      <div className="mt-12 rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">
          Try the free studio
        </h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Remove a background, restore edges, and export a transparent PNG in
          your browser.
        </p>
        <Link
          href="/remove-background"
          className="mt-4 inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
        >
          Open background remover
        </Link>
      </div>
    </main>
  );
}
