import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/blog",
    "/remove-background",
    "/image-compressor",
    "/transparent-background",
    "/product-photo-editor",
  ];

  const lastModified = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified,
      changeFrequency: route === "" || route.startsWith("/blog") ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : route.startsWith("/remove") || route.startsWith("/transparent") || route.startsWith("/image") || route.startsWith("/product") ? 0.9 : 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
