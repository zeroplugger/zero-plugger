
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Image Resizer – Resize Images Online",
  description:
    "Resize JPG, PNG and WebP images online for free with Zero Plugger. Set custom width and height, maintain aspect ratio, resize by percentage, adjust image quality and download your resized image.",
  alternates: {
    canonical: "/tools/image-resizer",
  },
  openGraph: {
    title: "Free Image Resizer Online | Zero Plugger",
    description:
      "Resize images to custom dimensions. Maintain aspect ratio, choose JPG, PNG or WebP format and download your resized image for free.",
    url: "https://zero-plugger.vercel.app/tools/image-resizer",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function ImageResizerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
