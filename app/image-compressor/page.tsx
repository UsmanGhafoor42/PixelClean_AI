import type { Metadata } from "next";
import { ToolPageShell } from "@/components/site/ToolPageShell";
import { toolFaqs } from "@/lib/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Image Compressor & Optimizer",
  description:
    "Compress and optimize cutouts as PNG, WebP, or JPEG. Reduce file size after background removal while keeping export quality under control.",
  path: "/image-compressor",
  keywords: [
    "image compressor",
    "optimize images",
    "webp converter",
    "compress png",
  ],
});

export default function ImageCompressorPage() {
  return (
    <ToolPageShell
      eyebrow="Image compressor"
      title="Compress and optimize images after background removal"
      description="Create a clean cutout, then export a smaller PNG, WebP, or JPEG with adjustable quality. Optimization is rate-limited to keep the free API reliable."
      highlights={[
        "PNG, WebP, and JPEG export",
        "Quality controls",
        "Rate-limited optimize API",
        "No long-term image storage",
      ]}
      steps={[
        {
          title: "Prepare the image",
          text: "Remove the background or open an existing cutout in the studio.",
        },
        {
          title: "Choose a format",
          text: "Pick PNG for transparency, WebP for lean delivery, or JPEG for broad compatibility.",
        },
        {
          title: "Set quality",
          text: "Lower quality for smaller files, or keep higher quality for print-adjacent detail.",
        },
        {
          title: "Download",
          text: "Export the optimized file. Temporary server re-encoding returns the result without keeping a gallery copy.",
        },
      ]}
      faqs={[...toolFaqs.imageCompressor]}
      related={[
        { href: "/remove-background", label: "Background Remover" },
        { href: "/transparent-background", label: "Transparent Background" },
        { href: "/blog/png-vs-webp-vs-jpg", label: "PNG vs WebP vs JPG" },
      ]}
    />
  );
}
