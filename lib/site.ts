export const siteConfig = {
  name: "PixelClean AI",
  shortName: "PixelClean",
  tagline: "Background Remover & Image Optimizer",
  description:
    "Remove image backgrounds in your browser, restore edges, preview cutouts, and export optimized PNG, WebP, or JPEG files.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pixel-clean-ai.vercel.app",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pixelcleanai.com",
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "",
} as const;

export const mainNav = [
  { href: "/remove-background", label: "Remove Background" },
  { href: "/image-compressor", label: "Compressor" },
  { href: "/transparent-background", label: "Transparent PNG" },
  { href: "/product-photo-editor", label: "Product Photos" },
  { href: "/blog", label: "Blog" },
] as const;

export const footerNav = {
  product: [
    { href: "/remove-background", label: "Background Remover" },
    { href: "/image-compressor", label: "Image Compressor" },
    { href: "/transparent-background", label: "Transparent Background" },
    { href: "/product-photo-editor", label: "Product Photo Editor" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Use" },
  ],
} as const;

export const supportedFormats = ["JPEG", "JPG", "PNG", "WebP"] as const;

export const exportFormats = [
  {
    id: "png",
    label: "PNG",
    detail: "Keeps transparent pixels for overlays and product shots.",
  },
  {
    id: "webp",
    label: "WebP",
    detail: "Compact files for modern websites and faster loads.",
  },
  {
    id: "jpeg",
    label: "JPEG",
    detail: "Flattens transparency to white for stricter upload portals.",
  },
] as const;
