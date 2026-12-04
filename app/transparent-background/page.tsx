import type { Metadata } from "next";
import { ToolPageShell } from "@/components/site/ToolPageShell";
import { toolFaqs } from "@/lib/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Transparent Background Maker",
  description:
    "Create transparent PNG backgrounds online. Cut out subjects, preview alpha edges on a checkerboard, and download clean transparent images.",
  path: "/transparent-background",
  keywords: [
    "transparent background",
    "transparent png",
    "make background transparent",
    "png cutout",
  ],
});

export default function TransparentBackgroundPage() {
  return (
    <ToolPageShell
      eyebrow="Transparent PNG"
      title="Make a transparent background PNG in minutes"
      description="Turn product shots, portraits, and graphics into transparent cutouts. Preview alpha edges clearly, restore detail if needed, and export a PNG or transparent-friendly WebP."
      highlights={[
        "Checkerboard alpha preview",
        "Hair and edge restore",
        "PNG transparency export",
        "Free browser workflow",
      ]}
      steps={[
        {
          title: "Upload the photo",
          text: "Start with a clear subject and a contrasting backdrop when possible.",
        },
        {
          title: "Generate the cutout",
          text: "Run AI background removal to create an alpha mask around the subject.",
        },
        {
          title: "Inspect transparency",
          text: "Use the checkerboard preview to spot fringe, holes, or missing edges.",
        },
        {
          title: "Download PNG",
          text: "Export a transparent PNG for design tools, or WebP for modern websites.",
        },
      ]}
      faqs={[...toolFaqs.transparentBackground]}
      related={[
        { href: "/remove-background", label: "Background Remover" },
        { href: "/blog/how-to-create-transparent-png", label: "Transparent PNG guide" },
        { href: "/image-compressor", label: "Image Compressor" },
      ]}
    />
  );
}
