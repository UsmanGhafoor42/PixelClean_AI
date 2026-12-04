export const homeFaqs = [
  {
    question: "Is PixelClean AI free to use?",
    answer:
      "Yes. The background remover and export tools are free to use in your browser. The site may show advertisements to support hosting and development.",
  },
  {
    question: "Does background removal happen on my device?",
    answer:
      "Yes. AI background removal and brush editing run locally in your browser using on-device models. Your original upload is not sent to our servers for cutout processing.",
  },
  {
    question: "Are my images stored on your servers?",
    answer:
      "We do not keep a long-term image library. Background removal stays in the browser. If you use optimized export, the processed cutout is sent temporarily to our optimize API, converted with Sharp, returned to you, and not retained as a stored asset for later access or training.",
  },
  {
    question: "Which image formats are supported?",
    answer:
      "You can upload JPEG, JPG, PNG, and WebP files up to 25 MB. Exports are available as PNG, WebP, or JPEG.",
  },
  {
    question: "Can I restore parts of the original background?",
    answer:
      "Yes. After the AI cutout finishes, use Area Restore to brush original detail back into edges, hair, packaging, or any region the model removed too aggressively.",
  },
];

export const toolFaqs = {
  removeBackground: [
    {
      question: "How does the AI background remover work?",
      answer:
        "PixelClean AI loads a browser-based segmentation model, separates the subject from the backdrop, and produces a transparent cutout you can refine before download.",
    },
    {
      question: "Do I need an account?",
      answer:
        "No account is required. Open the tool, upload an image, remove the background, and export the result.",
    },
    ...homeFaqs.slice(1, 4),
  ],
  imageCompressor: [
    {
      question: "How does image compression work here?",
      answer:
        "After you create or refine a cutout, PixelClean AI can optimize the export through a rate-limited API that re-encodes the image as PNG, WebP, or JPEG with adjustable quality.",
    },
    {
      question: "Will compression reduce image quality?",
      answer:
        "Higher compression reduces file size and may soften fine detail. Start around the default quality, then lower it only as far as your use case allows.",
    },
    {
      question: "Is compression free?",
      answer:
        "Yes. Export optimization is included with the free tools and protected by API rate limits to keep the service stable.",
    },
  ],
  transparentBackground: [
    {
      question: "What is a transparent background image?",
      answer:
        "It is an image with an alpha channel, usually PNG or WebP, so the subject can sit on any backdrop without a solid rectangle behind it.",
    },
    {
      question: "How do I check transparency before downloading?",
      answer:
        "Use the checkerboard preview. Transparent pixels reveal the pattern, which makes leftover fringe and soft edges easier to spot.",
    },
    {
      question: "Which format should I download?",
      answer:
        "Choose PNG when you need maximum compatibility for transparent cutouts. Choose WebP when you want a smaller transparent file for modern sites.",
    },
  ],
  productPhotoEditor: [
    {
      question: "Can I prepare marketplace product photos with this tool?",
      answer:
        "Yes. Remove cluttered backgrounds, restore packaging edges, preview on white or brand colors, and export a clean subject for listings.",
    },
    {
      question: "Should product photos be PNG or JPEG?",
      answer:
        "Keep a transparent PNG master when you need flexibility. Export JPEG or WebP when a marketplace prefers flattened photos or smaller uploads.",
    },
    {
      question: "Does the tool support bulk catalog editing?",
      answer:
        "The current studio is optimized for focused single-image editing. Process one listing asset at a time for the most reliable edge quality.",
    },
  ],
} as const;
