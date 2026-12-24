
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Case Converter – Change Text Case Online",
  description:
    "Convert text to uppercase, lowercase, title case, sentence case, alternating case and inverse case online for free with Zero Plugger. Copy your converted text or download it as a TXT file instantly.",
  alternates: {
    canonical: "/tools/case-converter",
  },
  openGraph: {
    title: "Free Text Case Converter Online | Zero Plugger",
    description:
      "Change text between 6 different letter cases, including uppercase, lowercase, title case and sentence case. Copy or download converted text for free.",
    url: "https://zero-plugger.vercel.app/tools/case-converter",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function CaseConverterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
