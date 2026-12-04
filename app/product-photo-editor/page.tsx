import type { Metadata } from "next";
import { ToolPageShell } from "@/components/site/ToolPageShell";
import { toolFaqs } from "@/lib/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Product Photo Editor",
  description:
    "Edit product photos online: remove busy backgrounds, restore packaging edges, preview on white or brand colors, and export listing-ready images.",
  path: "/product-photo-editor",
  keywords: [
    "product photo editor",
    "ecommerce background remover",
    "marketplace product images",
    "listing photo editor",
  ],
});

export default function ProductPhotoEditorPage() {
  return (
    <ToolPageShell
      eyebrow="Product photos"
      title="Product photo editor for clean ecommerce cutouts"
      description="Prepare marketplace-ready images by removing cluttered backgrounds, restoring packaging detail, previewing on white or brand surfaces, and exporting optimized files."
      highlights={[
        "Catalog-ready cutouts",
        "Packaging edge restore",
        "White and brand previews",
        "Listing export formats",
      ]}
      steps={[
        {
          title: "Upload the listing photo",
          text: "Use a sharp product image with readable labels and packaging.",
        },
        {
          title: "Remove distractions",
          text: "Generate a clean subject cutout with the browser-based AI model.",
        },
        {
          title: "Check commercial detail",
          text: "Restore edges around bottles, boxes, and small accessories before export.",
        },
        {
          title: "Export for the channel",
          text: "Keep a PNG master, then download JPEG or WebP for marketplace size limits.",
        },
      ]}
      faqs={[...toolFaqs.productPhotoEditor]}
      related={[
        { href: "/remove-background", label: "Background Remover" },
        { href: "/image-compressor", label: "Image Compressor" },
        {
          href: "/blog/how-to-optimize-product-images",
          label: "Product image guide",
        },
      ]}
    />
  );
}
