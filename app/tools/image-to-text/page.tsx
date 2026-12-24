
"use client";

import { useState } from "react";
import { createWorker } from "tesseract.js";

export default function ImageToTextPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFile(selectedFile?: File) {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult("");
    setError("");
    setProgress(0);
  }

  async function extractText() {
    if (!file) return;

    setLoading(true);
    setError("");
    setResult("");
    setProgress(0);

    let worker;

    try {
      worker = await createWorker("eng", 1, {
        logger: (message) => {
          if (message.status === "recognizing text") {
            setProgress(Math.round(message.progress * 100));
          }
        },
      });

      const { data } = await worker.recognize(file);
      setResult(data.text);
      setProgress(100);
    } catch (err) {
      console.error(err);
      setError("Text extraction failed. Please try another image.");
    } finally {
      if (worker) await worker.terminate();
      setLoading(false);
    }
  }

  function copyText() {
    navigator.clipboard.writeText(result);
  }

  function downloadText() {
    const blob = new Blob([result], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zero-plugger-extracted-text.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#070b18] px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-sm text-blue-400 hover:text-blue-300">
          ← Back to Zero Plugger
        </a>

        <div className="mt-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            ZERO PLUGGER TOOLS
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Image to Text OCR
          </h1>

          <p className="mt-4 text-gray-400">
            Upload an image and extract its text instantly.
          </p>
        </div>

        <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
          <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-500/40 bg-blue-500/5 p-6 text-center hover:bg-blue-500/10">
            <span className="text-4xl">📁</span>
            <span className="mt-4 font-semibold">
              Click to upload an image
            </span>
            <span className="mt-2 text-sm text-gray-400">
              PNG, JPG, JPEG and other browser-supported image formats
            </span>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>

          {preview && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold">Image Preview</h2>
              <img
                src={preview}
                alt="Uploaded image preview"
                className="max-h-80 w-full rounded-xl border border-white/10 object-contain"
              />
            </div>
          )}

          <button
            onClick={extractText}
            disabled={!file || loading}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 font-bold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? `Extracting Text... ${progress}%` : "Extract Text"}
          </button>

          {loading && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-blue-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {error && (
            <p className="mt-4 text-sm text-red-400">{error}</p>
          )}
        </section>

        {result !== "" && (
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-xl font-bold">Extracted Text</h2>

            <textarea
              value={result}
              onChange={(e) => setResult(e.target.value)}
              className="mt-4 min-h-52 w-full rounded-xl border border-white/10 bg-[#0b1224] p-4 text-sm text-gray-200 outline-none focus:border-blue-500"
              placeholder="Extracted text will appear here..."
            />

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={copyText}
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
              >
                Copy Text
              </button>

              <button
                onClick={downloadText}
                className="rounded-lg border border-white/20 px-5 py-3 font-semibold hover:bg-white/10"
              >
                Download TXT
              </button>
            </div>
          </section>
        )}

        <p className="mt-10 text-center text-xs text-gray-500">
          Powered by Tesseract.js · English OCR
        </p>
      </div>
    </main>
  );
}
