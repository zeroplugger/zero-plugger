
"use client";

import { useState } from "react";

const caseOptions = [
  { name: "UPPERCASE", key: "upper" },
  { name: "lowercase", key: "lower" },
  { name: "Title Case", key: "title" },
  { name: "Sentence case", key: "sentence" },
  { name: "aLtErNaTiNg cAsE", key: "alternating" },
  { name: "InVeRsE CaSe", key: "inverse" },
];

function convertText(text: string, type: string) {
  switch (type) {
    case "upper":
      return text.toUpperCase();

    case "lower":
      return text.toLowerCase();

    case "title":
      return text.toLowerCase().replace(
        /\b([a-z])/g,
        (char) => char.toUpperCase()
      );

    case "sentence":
      return text.toLowerCase().replace(
        /(^\s*[a-z]|[.!?]\s+[a-z])/g,
        (char) => char.toUpperCase()
      );

    case "alternating":
      return Array.from(text)
        .map((char, index) =>
          index % 2 === 0 ? char.toLowerCase() : char.toUpperCase()
        )
        .join("");

    case "inverse":
      return Array.from(text)
        .map((char) => {
          if (char === char.toUpperCase()) return char.toLowerCase();
          return char.toUpperCase();
        })
        .join("");

    default:
      return text;
  }
}

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [converted, setConverted] = useState("");
  const [activeCase, setActiveCase] = useState("");
  const [message, setMessage] = useState("");

  function handleConvert(type: string, name: string) {
    setConverted(convertText(text, type));
    setActiveCase(name);
    setMessage("");
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(converted);
      setMessage("Text copied successfully!");
    } catch {
      setMessage("Unable to copy. Please try again.");
    }
  }

  function downloadText() {
    const blob = new Blob([converted], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "zero-plugger-converted.txt";
    link.click();

    URL.revokeObjectURL(url);
  }

  function clearAll() {
    setText("");
    setConverted("");
    setActiveCase("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          Free Online Case Converter
        </h1>

        <p className="mt-3 text-slate-400">
          Convert text between uppercase, lowercase, title case,
          sentence case and other letter formats instantly. Use this
          free online case converter to format text for documents,
          emails, articles and social media posts.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <label className="mb-3 block font-semibold">
            Enter Your Text
          </label>

          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setConverted("");
              setActiveCase("");
              setMessage("");
            }}
            placeholder="Type or paste your text here..."
            className="min-h-48 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 outline-none focus:border-blue-500"
          />

          <p className="mt-2 text-sm text-slate-400">
            Characters: {text.length} | Words: {text.trim() ? text.trim().split(/\s+/).length : 0}
          </p>

          <div className="mt-6">
            <h2 className="mb-3 font-semibold">
              Choose Conversion
            </h2>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {caseOptions.map((option) => (
                <button
                  key={option.key}
                  onClick={() => handleConvert(option.key, option.name)}
                  disabled={!text.trim()}
                  className={`rounded-xl border p-4 font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    activeCase === option.name
                      ? "border-blue-500 bg-blue-600"
                      : "border-slate-700 bg-slate-800 hover:border-blue-400"
                  }`}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>

          {converted !== "" && (
            <div className="mt-7">
              <h2 className="mb-3 font-semibold">
                Converted Text — {activeCase}
              </h2>

              <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
                <p className="break-words whitespace-pre-wrap">
                  {converted}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={copyText}
                  className="rounded-lg bg-blue-600 px-5 py-3 font-semibold"
                >
                  Copy Text
                </button>

                <button
                  onClick={downloadText}
                  className="rounded-lg bg-purple-600 px-5 py-3 font-semibold"
                >
                  Download TXT
                </button>
              </div>
            </div>
          )}

          <button
            onClick={clearAll}
            className="mt-6 rounded-lg bg-red-600 px-5 py-3 font-semibold"
          >
            Clear All
          </button>

          {message && (
            <p className="mt-4 text-sm text-green-400">
              {message}
            </p>
          )}
        </div>

        <section className="mt-14 space-y-5 text-slate-300">
          <h2 className="text-2xl font-bold text-white">
            What Is a Case Converter?
          </h2>

          <p>
            A case converter is an online text formatting tool that
            changes the capitalization of letters without requiring
            you to rewrite your content. It can convert text into
            uppercase, lowercase, title case, sentence case and other
            formats. It is useful for editing documents, writing
            professional emails and preparing social media content.
          </p>

          <h2 className="text-2xl font-bold text-white">
            How to Convert Text Online
          </h2>

          <ol className="list-inside list-decimal space-y-2">
            <li>Type or paste your text into the input box.</li>
            <li>Check the character and word counts.</li>
            <li>Choose one of the six available conversion styles.</li>
            <li>View your converted text in the result section.</li>
            <li>Copy the result or download it as a TXT file.</li>
          </ol>

          <h2 className="text-2xl font-bold text-white">
            Six Text Case Conversion Options
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-white">1. UPPERCASE</h3>
              <p>
                Converts every applicable letter into a capital letter.
                Example: hello world becomes HELLO WORLD.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">2. lowercase</h3>
              <p>
                Changes all applicable letters into lowercase.
                Example: HELLO WORLD becomes hello world.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">3. Title Case</h3>
              <p>
                Capitalizes the first letter of each word.
                Example: welcome to zero plugger becomes Welcome To Zero Plugger.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">4. Sentence Case</h3>
              <p>
                Converts text to lowercase and capitalizes the first
                letter at the beginning of a sentence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">5. Alternating Case</h3>
              <p>
                Alternates lowercase and uppercase letters throughout
                the text. Example: hello becomes hElLo.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">6. Inverse Case</h3>
              <p>
                Switches the case of each letter. Uppercase letters
                become lowercase, and lowercase letters become uppercase.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Benefits of Using an Online Case Converter
          </h2>

          <ul className="list-inside list-disc space-y-2">
            <li>Format large amounts of text quickly.</li>
            <li>Fix inconsistent capitalization.</li>
            <li>Prepare text for articles, reports and emails.</li>
            <li>Convert text without manually editing every letter.</li>
            <li>Copy converted content or save it as a text file.</li>
            <li>Use the tool directly in your browser.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-white">
                1. Is this online case converter free?
              </h3>
              <p className="mt-2">
                Yes. You can use Zero Plugger's case converter for free
                without creating an account.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                2. What is the difference between uppercase and lowercase?
              </h3>
              <p className="mt-2">
                Uppercase uses capital letters, such as HELLO, while
                lowercase uses small letters, such as hello.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                3. What is Title Case?
              </h3>
              <p className="mt-2">
                Title Case capitalizes the first letter of each word.
                It is commonly used for headings and titles.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                4. Can I convert a long paragraph?
              </h3>
              <p className="mt-2">
                Yes. Paste your paragraph into the input area and select
                your preferred conversion option.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                5. Can I download converted text?
              </h3>
              <p className="mt-2">
                Yes. Use the Download TXT button to save your converted
                text as a plain text file.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                6. Does the converter count words and characters?
              </h3>
              <p className="mt-2">
                Yes. The tool displays the character count and word
                count for the text you enter.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                7. Does this tool work on mobile?
              </h3>
              <p className="mt-2">
                Yes. You can use the case converter from a supported
                mobile browser or desktop browser.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Explore More Free Online Tools
          </h2>

          <p>
            Try these other free tools from Zero Plugger:
          </p>

          <ul className="list-inside list-disc space-y-2">
            <li>
              <a href="/tools/word-counter" className="text-blue-400 hover:underline">
                Word Counter
              </a>{" "}
              – Count words and characters in your content.
            </li>
            <li>
              <a href="/tools/fancy-text-generator" className="text-blue-400 hover:underline">
                Fancy Text Generator
              </a>{" "}
              – Create decorative Unicode text styles.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
