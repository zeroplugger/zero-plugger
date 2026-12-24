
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
          Free Fancy Text Generator
        </h1>

        <p className="mt-3 text-slate-400">
          Generate stylish fancy text online for Instagram bios, Facebook
          posts, WhatsApp messages, gaming usernames and social media
          profiles. Choose from 9 different Unicode text styles and copy
          your favorite result instantly.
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

        <section className="mt-14 space-y-5 text-slate-300">
          <h2 className="text-2xl font-bold text-white">
            What Is a Fancy Text Generator?
          </h2>

          <p>
            A fancy text generator is a free online tool that transforms
            ordinary text into decorative Unicode characters. Instead of
            using regular letters, it creates different visual styles such
            as bold, italic, monospace, circled letters and small caps.
            You can copy the generated text and use it in supported apps
            and websites.
          </p>

          <h2 className="text-2xl font-bold text-white">
            How to Generate Fancy Text Online
          </h2>

          <ol className="list-inside list-decimal space-y-2">
            <li>Enter your words or message in the text box.</li>
            <li>View the generated styles automatically.</li>
            <li>Find the text style you like.</li>
            <li>Click its Copy button.</li>
            <li>Paste your copied text wherever Unicode characters are supported.</li>
          </ol>

          <h2 className="text-2xl font-bold text-white">
            Fancy Text Generator Features
          </h2>

          <ul className="list-inside list-disc space-y-2">
            <li>9 different fancy text styles.</li>
            <li>Instant text conversion while typing.</li>
            <li>One-click copy for each generated style.</li>
            <li>Reverse and upside-down text effects.</li>
            <li>Bold, italic, monospace and decorative Unicode text.</li>
            <li>Free to use without creating an account.</li>
            <li>Works directly in your web browser.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white">
            Where Can You Use Fancy Text?
          </h2>

          <p>
            Fancy Unicode text can make your social media content and
            online profiles look more distinctive. You can use it for
            Instagram bios, Facebook posts, WhatsApp messages, YouTube
            descriptions, gaming usernames and creative captions.
            However, some platforms or devices may not display every
            Unicode character correctly.
          </p>

          <h2 className="text-2xl font-bold text-white">
            What Is Unicode Text?
          </h2>

          <p>
            Unicode is a standard that assigns unique codes to characters
            used across different writing systems. Fancy text generators
            use special Unicode characters that resemble styled letters.
            This is why generated text can often be copied and pasted
            without installing a separate font.
          </p>

          <h2 className="text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-white">
                1. Is this fancy text generator free?
              </h3>
              <p className="mt-2">
                Yes. Zero Plugger's fancy text generator is free to use.
                You can generate and copy different text styles without
                creating an account.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                2. Can I use fancy text on Instagram?
              </h3>
              <p className="mt-2">
                Yes. You can copy generated Unicode text and paste it into
                supported Instagram fields, such as bios, captions and
                comments. Display may vary depending on the device.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                3. How many text styles are available?
              </h3>
              <p className="mt-2">
                This tool currently provides 9 styles, including Bold,
                Italic, Bold Italic, Monospace, Circled, Full Width,
                Small Caps, Reverse and Upside Down.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                4. Do I need to install a font?
              </h3>
              <p className="mt-2">
                No. The generator uses Unicode characters, so you can
                copy and paste the results without installing a special
                font. The receiving platform still needs to support
                those characters.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                5. Why do some fancy characters appear as boxes?
              </h3>
              <p className="mt-2">
                Some devices, browsers and applications do not support
                every Unicode character. Try another text style if
                certain characters are not displayed correctly.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                6. Can I copy fancy text to WhatsApp?
              </h3>
              <p className="mt-2">
                Yes. Copy a generated style and paste it into a WhatsApp
                message or another supported text field.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                7. Does this tool work on mobile devices?
              </h3>
              <p className="mt-2">
                Yes. You can use the fancy text generator in a supported
                mobile browser as well as on a desktop computer.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Explore More Free Online Tools
          </h2>

          <p>
            Try more free tools from Zero Plugger:
          </p>

          <ul className="list-inside list-disc space-y-2">
            <li>
              <a href="/tools/case-converter" className="text-blue-400 hover:underline">
                Case Converter
              </a>{" "}
              – Change text between uppercase, lowercase and other formats.
            </li>
            <li>
              <a href="/tools/word-counter" className="text-blue-400 hover:underline">
                Word Counter
              </a>{" "}
              – Count words and characters in your text.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
