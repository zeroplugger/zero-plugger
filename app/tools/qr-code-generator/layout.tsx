
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free QR Code Generator – Create Custom QR Codes Online",
  description:
    "Create free custom QR codes for websites, text and Wi-Fi. Customize QR size and colors, preview instantly and download your QR code as a PNG with Zero Plugger.",
  alternates: {
    canonical: "/tools/qr-code-generator",
  },
  openGraph: {
    title: "Free QR Code Generator Online | Zero Plugger",
    description:
      "Generate custom QR codes for URLs, text and Wi-Fi. Customize and download PNG QR codes for free.",
    url: "https://zero-plugger.vercel.app/tools/qr-code-generator",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function QRCodeGeneratorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
