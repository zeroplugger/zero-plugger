
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Image to Text Converter – Extract Text from Images Online",
  description:
    "Extract text from images online for free with Zero Plugger's OCR tool. Upload JPG, PNG and other image formats, recognize English text, copy the extracted content or download it as a TXT file.",
  alternates: {
    canonical: "/tools/image-to-text",
  },
  openGraph: {
    title: "Free Image to Text OCR Online | Zero Plugger",
    description:
      "Convert images into editable text using free OCR technology. Upload an image, extract English text and download the result.",
    url: "https://zero-plugger.vercel.app/tools/image-to-text",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function ImageToTextLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

