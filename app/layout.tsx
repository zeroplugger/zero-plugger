
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zero-plugger.vercel.app"),

  title: {
    default: "Zero Plugger – Free Online Tools",
    template: "%s | Zero Plugger",
  },

  description:
    "Explore free online tools at Zero Plugger. Convert PDFs, compress images, generate QR codes, edit text and convert audio with easy-to-use tools.",

  applicationName: "Zero Plugger",

  keywords: [
    "free online tools",
    "PDF tools",
    "PDF converter",
    "image compressor",
    "image resizer",
    "QR code generator",
    "audio converter",
    "word counter",
    "text tools",
    "Zero Plugger",
  ],

  verification: {
    google: "nLTzpsyOMwQ3rgeZQ2t2ezszXjXXu2DzGblzorO_2H8",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Zero Plugger – Free Online Tools",
    description:
      "Free online tools for PDF, images, text, QR codes and audio.",
    url: "https://zero-plugger.vercel.app",
    siteName: "Zero Plugger",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Zero Plugger – Free Online Tools",
    description:
      "Free online tools for PDF, images, text, QR codes and audio.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
