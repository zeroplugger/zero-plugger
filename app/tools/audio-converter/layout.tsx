
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Audio Converter – Convert MP3, WAV & OGG Online",
  description:
    "Convert audio files online for free with Zero Plugger. Convert between MP3, WAV and OGG formats, choose MP3 bitrate settings, preview converted audio and download your files instantly.",
  alternates: {
    canonical: "/tools/audio-converter",
  },
  openGraph: {
    title: "Free Audio Converter Online | Zero Plugger",
    description:
      "Convert audio between MP3, WAV and OGG formats. Choose your output format, adjust MP3 bitrate, preview and download converted audio for free.",
    url: "https://zero-plugger.vercel.app/tools/audio-converter",
    siteName: "Zero Plugger",
    type: "website",
  },
};

export default function AudioConverterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
