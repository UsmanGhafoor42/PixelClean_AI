import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Practical guides on background removal, transparent PNGs, export formats, and product image optimization from PixelClean AI.",
  path: "/blog",
  keywords: ["background removal guides", "image editing blog", "png tips"],
});

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-foreground">Blog</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
        Original guides to help you remove backgrounds, create transparent
        PNGs, choose export formats, and prepare stronger product images.
      </p>

      <div className="mt-10 grid gap-5">
        {blogPosts.map((post) => (
          <Card key={post.slug}>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {post.date} · {post.readingTime}
              </p>
              <CardTitle>
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-primary"
                >
                  {post.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-muted-foreground">
                {post.description}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex text-sm font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Read article
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
