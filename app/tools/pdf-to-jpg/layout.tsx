
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free PDF to JPG Converter – Convert PDF to PNG Online",
  description:
    "Convert PDF pages into high-quality JPG or PNG images online for free. Choose image format and quality, then download all converted pages in a ZIP file with Zero Plugger.",
  alternates: {
    canonical: "/tools/pdf-to-jpg",
  },
  openGraph: {
    title: "Free PDF to JPG & PNG Converter | Zero Plugger",
    description:
      "Convert every page of your PDF into high-quality JPG or PNG images. Download all images in one ZIP file.",
    url: "https://zero-plugger.vercel.app/tools/pdf-to-jpg",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function PDFToJPGLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
