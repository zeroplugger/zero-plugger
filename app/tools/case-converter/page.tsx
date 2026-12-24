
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
          Case Converter
        </h1>

        <p className="mt-3 text-slate-400">
          Change your text into different letter cases instantly.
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
      </div>
    </main>
  );
}
