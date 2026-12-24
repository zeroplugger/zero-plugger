
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const tools = [
  {
    name: "Word Counter",
    description: "Count words, characters, sentences and paragraphs in your text instantly.",
    category: "Text",
    icon: "📝",
    href: "/tools/word-counter",
  },
  {
    name: "QR Code Generator",
    description: "Generate custom QR codes for URLs, text and other information.",
    category: "Developer",
    icon: "📱",
    href: "/tools/qr-code-generator",
  },
  {
    name: "PDF to JPG",
    description: "Convert your PDF pages into high-quality JPG images.",
    category: "PDF",
    icon: "📄",
    href: "/tools/pdf-to-jpg",
  },
  {
    name: "PDF Splitter",
    description: "Split large PDF documents into smaller individual PDF files.",
    category: "PDF",
    icon: "✂️",
    href: "/tools/pdf-splitter",
  },
  {
    name: "PDF Compressor",
    description: "Reduce PDF file size to make documents easier to share.",
    category: "PDF",
    icon: "🗜️",
    href: "/tools/pdf-compressor",
  },
  {
    name: "Image to Text",
    description: "Extract readable text from images using OCR technology.",
    category: "Image",
    icon: "🔍",
    href: "/tools/image-to-text",
  },
  {
    name: "Image Resizer",
    description: "Resize images to your desired width and height.",
    category: "Image",
    icon: "📐",
    href: "/tools/image-resizer",
  },
  {
    name: "Image Converter",
    description: "Convert images between popular image formats.",
    category: "Image",
    icon: "🖼️",
    href: "/tools/image-converter",
  },
  {
    name: "Image Compressor",
    description: "Compress images while maintaining good visual quality.",
    category: "Image",
    icon: "📦",
    href: "/tools/image-compressor",
  },
  {
    name: "Fancy Text Generator",
    description: "Create stylish and decorative text for social media.",
    category: "Text",
    icon: "✨",
    href: "/tools/fancy-text-generator",
  },
  {
    name: "Case Converter",
    description: "Convert text into uppercase, lowercase, title case and more.",
    category: "Text",
    icon: "🔠",
    href: "/tools/case-converter",
  },
  {
    name: "Audio Converter",
    description: "Convert audio files into MP3, WAV and OGG formats easily.",
    category: "Audio",
    icon: "🎵",
    href: "/tools/audio-converter",
    featured: true,
  },
];

const categories = [
  "All Tools",
  "Image",
  "PDF",
  "Text",
  "Audio",
  "Developer",
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Tools");

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === "All Tools" ||
        tool.category === activeCategory;

      const matchesSearch =
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080d18] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            Zero <span className="text-blue-500">Plugger</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="transition hover:text-blue-400">
              Home
            </a>
            <a href="#tools" className="transition hover:text-blue-400">
              Tools
            </a>
            <a href="#about" className="transition hover:text-blue-400">
              About
            </a>
          </nav>

          <a
            href="#tools"
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
          >
            Explore Tools →
          </a>

        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative px-5 pb-20 pt-28 text-center"
      >

        <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Your All-in-One Online Toolkit
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight sm:text-7xl">
            Everything You Need.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              One Powerful Platform.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Welcome to Zero Plugger. Explore powerful free online tools
            for images, PDFs, text, audio and development. Simple,
            fast and easy to use.
          </p>

          <a
            href="#tools"
            className="mt-9 inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-4 font-bold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Explore All Tools →
          </a>

        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-5 pb-20 md:grid-cols-4">

        {[
          ["12+", "Online Tools"],
          ["5", "Categories"],
          ["100%", "Easy to Use"],
          ["24/7", "Available"],
        ].map(([number, label]) => (
          <div
            key={label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
          >
            <h3 className="text-3xl font-extrabold text-blue-400">
              {number}
            </h3>
            <p className="mt-2 text-sm text-gray-400">{label}</p>
          </div>
        ))}

      </section>

      {/* TOOLS SECTION */}
      <section id="tools" className="mx-auto max-w-7xl px-5 pb-24">

        <div className="mb-10 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            Explore Our Collection
          </span>

          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            All Online Tools
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Choose the right tool for your task and get things done
            quickly without unnecessary complications.
          </p>

        </div>

        {/* SEARCH */}
        <div className="mx-auto mb-8 max-w-2xl">

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#101a2c] px-5 py-4 transition focus-within:border-blue-500">

            <span className="text-xl">🔎</span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your favorite tool..."
              className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-sm text-gray-400 hover:text-white"
              >
                Clear
              </button>
            )}

          </div>

        </div>

        {/* CATEGORY FILTER */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-blue-500 bg-blue-600 text-white"
                  : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* TOOL COUNT */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-gray-400">
            Showing{" "}
            <span className="font-bold text-white">
              {filteredTools.length}
            </span>{" "}
            tools
          </p>

          <p className="text-xs text-gray-500">
            Zero Plugger Collection
          </p>
        </div>

        {/* TOOL CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {filteredTools.map((tool) => (
            <div
              key={tool.name}
              className={`group relative flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-950/30 ${
                "featured" in tool && tool.featured
                  ? "border-blue-500/50 bg-gradient-to-br from-blue-950/60 to-[#101a2c]"
                  : "border-white/10 bg-[#101a2c] hover:border-blue-500/50"
              }`}
            >

              {"featured" in tool && tool.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-blue-600/20 px-3 py-1 text-xs font-bold text-blue-400">
                  FEATURED
                </span>
              )}

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-3xl transition group-hover:scale-110">
                {tool.icon}
              </div>

              <span className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-400">
                {tool.category} Tool
              </span>

              <h3 className="text-2xl font-bold transition group-hover:text-blue-400">
                {tool.name}
              </h3>

              <p className="mt-4 flex-grow text-sm leading-7 text-gray-400">
                {tool.description}
              </p>

              <Link
                href={tool.href}
                className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-blue-600/10 px-5 py-4 font-semibold text-blue-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                Open Tool <span>→</span>
              </Link>

            </div>
          ))}

        </div>

        {/* NO RESULTS */}
        {filteredTools.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#101a2c] py-16 text-center">
            <div className="text-5xl">🔍</div>
            <h3 className="mt-5 text-2xl font-bold">
              No Tools Found
            </h3>
            <p className="mt-3 text-gray-400">
              Try another search or select a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Tools");
              }}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="border-y border-white/10 bg-[#0c1423] px-5 py-20"
      >

        <div className="mx-auto max-w-4xl text-center">

          <span className="text-sm font-bold uppercase tracking-widest text-blue-400">
            About Zero Plugger
          </span>

          <h2 className="mt-5 text-4xl font-extrabold">
            Tools That Make Life Easier.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Zero Plugger brings useful online utilities together in one
            place. Whether you want to edit images, manage PDF documents,
            work with text, convert audio or generate QR codes,
            our goal is to make your everyday tasks easier.
          </p>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="px-5 py-10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

          <Link href="/" className="text-2xl font-extrabold">
            Zero <span className="text-blue-500">Plugger</span>
          </Link>

          <p className="text-center text-sm text-gray-500">
            © 2026 Zero Plugger. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            Back to Top ↑
          </a>

        </div>

      </footer>

    </main>
  );
}
