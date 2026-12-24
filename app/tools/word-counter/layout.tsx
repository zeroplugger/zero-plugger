
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Word Counter – Count Words & Characters Online",
  description:
    "Use Zero Plugger's free online word counter to count words, characters, sentences, paragraphs and reading time instantly.",
  alternates: {
    canonical: "/tools/word-counter",
  },
  openGraph: {
    title: "Free Word Counter Online | Zero Plugger",
    description:
      "Count words, characters, sentences and paragraphs instantly with Zero Plugger's free word counter.",
    url: "https://zero-plugger.vercel.app/tools/word-counter",
    siteName: "Zero Plugger",
    type: "website",
  },
};
 
export default function WordCounterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
