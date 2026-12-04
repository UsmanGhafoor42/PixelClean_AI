export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-remove-image-background",
    title: "How to Remove an Image Background Free Online",
    description:
      "A practical guide to removing photo backgrounds for product listings, portraits, and social graphics without desktop software.",
    date: "2026-04-15",
    readingTime: "6 min",
    keywords: [
      "remove background",
      "background remover",
      "transparent png",
      "free background removal",
    ],
    sections: [
      {
        heading: "Why background removal matters",
        paragraphs: [
          "Clean cutouts make product photos look consistent, help portraits sit on new backdrops, and keep marketing creatives flexible across channels. A free browser tool is often enough when you need a fast result without installing editing software.",
          "PixelClean AI runs the cutout model in your browser, then lets you restore edges, preview transparency, and export PNG, WebP, or JPEG.",
        ],
      },
      {
        heading: "Step-by-step workflow",
        paragraphs: [
          "Upload a JPEG, PNG, or WebP image up to 25 MB. Start background removal, inspect the edges on checkerboard or solid preview surfaces, then brush original detail back if hair, packaging edges, or shadows need recovery.",
        ],
        bullets: [
          "Use PNG when you need a transparent subject.",
          "Use WebP when you want a smaller file for websites.",
          "Use JPEG when a marketplace rejects transparent uploads.",
        ],
      },
      {
        heading: "Tips for cleaner results",
        paragraphs: [
          "Start with a well-lit source image and avoid heavy compression before upload. If fine details disappear, increase brush size carefully and restore only the missing edge instead of painting large areas back in.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-transparent-png",
    title: "How to Create a Transparent PNG from Any Photo",
    description:
      "Learn when to use transparent PNGs, how to generate them online, and how to check edges before downloading.",
    date: "2026-04-18",
    readingTime: "5 min",
    keywords: [
      "transparent png",
      "png with transparency",
      "cut out image",
      "remove white background",
    ],
    sections: [
      {
        heading: "When a transparent PNG is the right export",
        paragraphs: [
          "Transparent PNGs are ideal for logos, product cutouts, stickers, and overlays that must sit on many backgrounds. Unlike JPEG, PNG can keep alpha pixels so the subject floats cleanly over a page or design canvas.",
        ],
      },
      {
        heading: "Create the cutout",
        paragraphs: [
          "Open the PixelClean AI background remover, upload your photo, and run the AI cutout. Preview the result on a checkerboard surface so soft edges and leftover fringe are easier to spot.",
          "If part of the subject was removed by mistake, use Area Restore to brush original pixels back into the mask before export.",
        ],
      },
      {
        heading: "Export checklist",
        paragraphs: [
          "Choose PNG for transparency, confirm the edges look clean at 100% zoom, then download. If the destination requires a smaller asset, export WebP instead or compress after confirming the cutout quality.",
        ],
      },
    ],
  },
  {
    slug: "png-vs-webp-vs-jpg",
    title: "PNG vs WebP vs JPG: Which Export Should You Use?",
    description:
      "Compare PNG, WebP, and JPEG for transparent cutouts, website delivery, and marketplace uploads.",
    date: "2026-04-22",
    readingTime: "7 min",
    keywords: [
      "png vs webp",
      "webp vs jpg",
      "image export formats",
      "transparent image format",
    ],
    sections: [
      {
        heading: "Quick comparison",
        paragraphs: [
          "Each format solves a different delivery problem. Pick based on transparency needs, file size limits, and where the image will be uploaded.",
        ],
        bullets: [
          "PNG: best for transparent cutouts and design overlays.",
          "WebP: strong quality-to-size balance for modern websites.",
          "JPEG: widely accepted, but cannot keep transparency.",
        ],
      },
      {
        heading: "Practical recommendations",
        paragraphs: [
          "Export PNG while editing and reviewing edges. Switch to WebP for web pages that support it. Flatten to JPEG only when a portal rejects alpha channels or demands a classic photo format.",
          "PixelClean AI can optimize the finished cutout server-side during export, then returns the file without keeping a long-term copy for storage or training.",
        ],
      },
    ],
  },
  {
    slug: "how-to-optimize-product-images",
    title: "How to Optimize Product Images for Faster Listings",
    description:
      "Improve product photo clarity, cut out distractions, and export lean files that still look sharp on marketplace pages.",
    date: "2026-04-28",
    readingTime: "6 min",
    keywords: [
      "product photo editor",
      "optimize product images",
      "ecommerce image tips",
      "marketplace photos",
    ],
    sections: [
      {
        heading: "Start with a consistent subject",
        paragraphs: [
          "Shoppers compare products quickly. Removing busy backgrounds and exporting a clean subject helps listings look more professional across a catalog.",
        ],
      },
      {
        heading: "Edit and export workflow",
        paragraphs: [
          "Use PixelClean AI to remove the background, restore packaging edges if needed, and preview the subject on white or brand-color surfaces before download.",
          "Keep a master PNG for design reuse, then export a compressed WebP or JPEG version sized for the listing platform.",
        ],
      },
      {
        heading: "Quality checklist",
        paragraphs: [
          "Confirm the product is fully visible, shadows are intentional, text on packaging remains readable, and the final file stays within marketplace size limits.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs() {
  return blogPosts.map((post) => post.slug);
}
