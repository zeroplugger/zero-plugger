
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Fancy Text Generator – Stylish Fonts for Social Media",
  description:
    "Create fancy and stylish Unicode text online for free with Zero Plugger. Generate bold, italic, circled, monospace, small caps, reversed and upside-down text. Copy stylish text for Instagram bios, social media and messages.",
  alternates: {
    canonical: "/tools/fancy-text-generator",
  },
  openGraph: {
    title: "Free Fancy Text Generator Online | Zero Plugger",
    description:
      "Transform normal text into stylish Unicode fonts. Generate 9 different text styles and copy them instantly for social media, bios and messages.",
    url: "https://zero-plugger.vercel.app/tools/fancy-text-generator",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function FancyTextGeneratorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
