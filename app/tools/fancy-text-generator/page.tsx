
"use client";

import { useState } from "react";

const styles = [
  {
    name: "Bold",
    convert: (text: string) =>
      text.replace(/[A-Za-z]/g, (char) =>
        String.fromCodePoint(
          (char >= "a" ? 0x1D41A : 0x1D400) +
          char.toLowerCase().charCodeAt(0) - 97
        )
      ),
  },
  {
    name: "Italic",
    convert: (text: string) =>
      text.replace(/[A-Za-z]/g, (char) =>
        String.fromCodePoint(
          (char >= "a" ? 0x1D44E : 0x1D434) +
          char.toLowerCase().charCodeAt(0) - 97
        )
      ),
  },
  {
    name: "Bold Italic",
    convert: (text: string) =>
      text.replace(/[A-Za-z]/g, (char) =>
        String.fromCodePoint(
          (char >= "a" ? 0x1D482 : 0x1D468) +
          char.toLowerCase().charCodeAt(0) - 97
        )
      ),
  },
  {
    name: "Monospace",
    convert: (text: string) =>
      text.replace(/[A-Za-z0-9]/g, (char) =>
        String.fromCodePoint(
          char >= "a"
            ? 0x1D68A + char.charCodeAt(0) - 97
            : char >= "A"
            ? 0x1D670 + char.charCodeAt(0) - 65
            : 0x1D7F6 + char.charCodeAt(0) - 48
        )
      ),
  },
  {
    name: "Circled",
    convert: (text: string) =>
      text.replace(/[A-Za-z]/g, (char) => {
        const code = char.toLowerCase().charCodeAt(0);
        return String.fromCodePoint(
          (char >= "a" ? 0x24D0 : 0x24B6) + code - 97
        );
      }),
  },
  {
    name: "Full Width",
    convert: (text: string) =>
      text.replace(/[!-~]/g, (char) =>
        String.fromCodePoint(char.charCodeAt(0) + 0xFEE0)
      ),
  },
  {
    name: "Small Caps",
    convert: (text: string) => {
      const map: Record<string, string> = {
        a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ",
        f: "ꜰ", g: "ɢ", h: "ʜ", i: "ɪ", j: "ᴊ",
        k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ",
        p: "ᴘ", q: "ǫ", r: "ʀ", s: "ꜱ", t: "ᴛ",
        u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ",
      };
      return text.replace(/[a-z]/gi, (char) => map[char.toLowerCase()]);
    },
  },
  {
    name: "Reverse",
    convert: (text: string) => Array.from(text).reverse().join(""),
  },
  {
    name: "Upside Down",
    convert: (text: string) => {
      const map: Record<string, string> = {
        a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ",
        f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ",
        k: "ʞ", l: "ן", m: "ɯ", n: "u", o: "o",
        p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ",
        u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
      };
      return Array.from(text)
        .reverse()
        .map((char) => map[char.toLowerCase()] || char)
        .join("");
    },
  },
];

export default function FancyTextGenerator() {
  const [text, setText] = useState("Zero Plugger");
  const [copied, setCopied] = useState("");

  async function copyText(value: string, name: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(name);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setCopied("Copy failed");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          Fancy Text Generator
        </h1>

        <p className="mt-3 text-slate-400">
          Create stylish Unicode text for social media, bios and messages.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <label className="mb-3 block font-semibold">
            Enter Your Text
          </label>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
            className="min-h-32 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 outline-none focus:border-blue-500"
          />

          <button
            onClick={() => setText("")}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold"
          >
            Clear Text
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {styles.map((style) => {
            const result = style.convert(text);

            return (
              <div
                key={style.name}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-semibold text-blue-400">
                    {style.name}
                  </h2>

                  <button
                    onClick={() => copyText(result, style.name)}
                    disabled={!text}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold disabled:opacity-40"
                  >
                    {copied === style.name ? "Copied!" : "Copy"}
                  </button>
                </div>

                <p className="mt-4 break-words text-xl">
                  {result || "Your styled text will appear here."}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
