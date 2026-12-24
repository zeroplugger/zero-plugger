
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free PDF Compressor – Reduce PDF File Size Online",
  description:
    "Compress PDF files online for free with Zero Plugger. Reduce PDF file size using low, medium or high compression levels and download your compressed PDF.",
  alternates: {
    canonical: "/tools/pdf-compressor",
  },
  openGraph: {
    title: "Free PDF Compressor Online | Zero Plugger",
    description:
      "Reduce PDF file size with adjustable compression levels. Compress and download PDF documents online for free.",
    url: "https://zero-plugger.vercel.app/tools/pdf-compressor",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function PDFCompressorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
