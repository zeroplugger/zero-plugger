
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Image Compressor – Reduce Image Size Online",
  description:
    "Compress JPG, PNG and WebP images online for free with Zero Plugger. Adjust image quality, reduce file size, compare original and compressed images, and download the optimized result instantly.",
  alternates: {
    canonical: "/tools/image-compressor",
  },
  openGraph: {
    title: "Free Image Compressor Online | Zero Plugger",
    description:
      "Reduce image file sizes with adjustable quality settings. Compress JPG, PNG and WebP images and download your optimized images for free.",
    url: "https://zero-plugger.vercel.app/tools/image-compressor",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function ImageCompressorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
