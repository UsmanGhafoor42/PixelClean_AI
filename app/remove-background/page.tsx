import type { Metadata } from "next";
import { ToolPageShell } from "@/components/site/ToolPageShell";
import { toolFaqs } from "@/lib/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Free AI Background Remover",
  description:
    "Remove image backgrounds online for free. Create transparent cutouts in your browser, restore edges, and export PNG, WebP, or JPEG.",
  path: "/remove-background",
  keywords: [
    "background remover",
    "remove background free",
    "ai background removal",
    "transparent cutout",
  ],
});

export default function RemoveBackgroundPage() {
  return (
    <ToolPageShell
      eyebrow="Background remover"
      title="Remove image backgrounds online with free AI cutouts"
      description="Upload a photo, generate a transparent subject in your browser, refine edges with Area Restore, and download a polished PNG, WebP, or JPEG."
      highlights={[
        "Browser-first AI cutouts",
        "Edge restore brush",
        "Transparent PNG export",
        "No account required",
      ]}
      steps={[
        {
          title: "Upload",
          text: "Add a JPEG, PNG, or WebP image up to 25 MB.",
        },
        {
          title: "Remove background",
          text: "Run the on-device model to separate the subject from the backdrop.",
        },
        {
          title: "Refine",
          text: "Restore missing edges and preview transparency before download.",
        },
        {
          title: "Export",
          text: "Choose PNG, WebP, or JPEG and download the finished asset.",
        },
      ]}
      faqs={[...toolFaqs.removeBackground]}
      related={[
        { href: "/transparent-background", label: "Transparent Background" },
        { href: "/image-compressor", label: "Image Compressor" },
        { href: "/product-photo-editor", label: "Product Photo Editor" },
        { href: "/blog/how-to-remove-image-background", label: "How-to guide" },
      ]}
    />
  );
}
