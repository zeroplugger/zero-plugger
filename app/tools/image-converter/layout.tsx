
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Image Converter – Convert JPG, PNG & WebP Online",
  description:
    "Convert images between JPG, PNG and WebP formats online for free with Zero Plugger. Adjust image quality, preview converted images and download them instantly. No software installation required.",
  alternates: {
    canonical: "/tools/image-converter",
  },
  openGraph: {
    title: "Free Image Converter Online | Zero Plugger",
    description:
      "Convert JPG, PNG and WebP images online. Choose your output format, adjust quality and download your converted image for free.",
    url: "https://zero-plugger.vercel.app/tools/image-converter",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function ImageConverterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
