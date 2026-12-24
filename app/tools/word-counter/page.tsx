
"use client";

import { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;

  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter((s) => s.trim()).length
    : 0;

  const paragraphs = text.trim()
    ? text.split(/\n+/).filter((p) => p.trim()).length
    : 0;

  const readingTime = Math.ceil(words / 200);

  function copyText() {
    navigator.clipboard.writeText(text);
  }

  function downloadText() {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zero-plugger-text.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-blue-400">← Back to Home</a>

        <h1 className="mt-8 text-4xl font-bold">Word Counter</h1>
        <p className="mt-3 text-slate-400">
          Count words, characters, sentences and paragraphs instantly.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing or paste your text here..."
            className="min-h-64 w-full resize-y rounded-xl border border-slate-700 bg-slate-800 p-5 text-white outline-none focus:border-blue-500"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={copyText}
              disabled={!text}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold disabled:opacity-40"
            >
              Copy Text
            </button>

            <button
              onClick={downloadText}
              disabled={!text}
              className="rounded-lg bg-purple-600 px-5 py-3 font-semibold disabled:opacity-40"
            >
              Download TXT
            </button>

            <button
              onClick={() => setText("")}
              disabled={!text}
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold disabled:opacity-40"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            ["Words", words],
            ["Characters", characters],
            ["Without Spaces", charactersNoSpaces],
            ["Sentences", sentences],
            ["Paragraphs", paragraphs],
            ["Reading Time", `${readingTime} min`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-6"
            >
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-3 text-3xl font-bold text-blue-400">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
