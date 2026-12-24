
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free PDF Splitter – Extract PDF Pages Online",
  description:
    "Split PDF files online for free with Zero Plugger. Extract specific pages or page ranges from your PDF and download a new PDF containing only the pages you need.",
  alternates: {
    canonical: "/tools/pdf-splitter",
  },
  openGraph: {
    title: "Free PDF Splitter Online | Zero Plugger",
    description:
      "Easily extract selected pages from PDF documents. Choose page numbers or ranges and create a new PDF for free.",
    url: "https://zero-plugger.vercel.app/tools/pdf-splitter",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function PDFSplitterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
