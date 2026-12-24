
import type { MetadataRoute } from "next";

const BASE_URL = "https://zero-plugger.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = [
    "word-counter",
    "qr-code-generator",
    "pdf-to-jpg",
    "pdf-splitter",
    "pdf-compressor",
    "image-to-text",
    "image-resizer",
    "image-converter",
    "image-compressor",
    "fancy-text-generator",
    "case-converter",
    "audio-converter",
  ];

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...tools.map((tool) => ({
      url: `${BASE_URL}/tools/${tool}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
