
"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function PDFSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [ranges, setRanges] = useState("1-3");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleFile(selectedFile: File | undefined) {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setMessage("Please select a valid PDF file.");
      return;
    }

    try {
      setMessage("Reading PDF...");

      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      setFile(selectedFile);
      setPageCount(pdf.getPageCount());
      setRanges(`1-${pdf.getPageCount()}`);
      setMessage("PDF loaded successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Unable to read this PDF file.");
    }
  }

  function parseRanges(input: string, totalPages: number): number[] {
    const selectedPages = new Set<number>();

    const parts = input.split(",");

    for (const part of parts) {
      const trimmed = part.trim();

      if (!trimmed) continue;

      if (/^\d+$/.test(trimmed)) {
        const page = Number(trimmed);

        if (page < 1 || page > totalPages) {
          throw new Error(`Page ${page} does not exist.`);
        }

        selectedPages.add(page - 1);
        continue;
      }

      const match = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);

      if (!match) {
        throw new Error("Invalid page range format.");
      }

      const start = Number(match[1]);
      const end = Number(match[2]);

      if (
        start < 1 ||
        end > totalPages ||
        start > end
      ) {
        throw new Error("Please enter valid page ranges.");
      }

      for (let page = start; page <= end; page++) {
        selectedPages.add(page - 1);
      }
    }

    return Array.from(selectedPages).sort((a, b) => a - b);
  }

  async function splitPDF() {
    if (!file) {
      setMessage("Please upload a PDF first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const selectedPages = parseRanges(ranges, pageCount);

      if (selectedPages.length === 0) {
        throw new Error("Please enter pages to extract.");
      }

      const sourceBytes = await file.arrayBuffer();
      const sourcePDF = await PDFDocument.load(sourceBytes);

      const outputPDF = await PDFDocument.create();

      const copiedPages = await outputPDF.copyPages(
        sourcePDF,
        selectedPages
      );

      copiedPages.forEach((page) => outputPDF.addPage(page));

      const outputBytes = await outputPDF.save();

      // TypeScript-compatible Blob conversion
      const outputBuffer = new ArrayBuffer(outputBytes.byteLength);
      new Uint8Array(outputBuffer).set(outputBytes);

      const blob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "zero-plugger-split.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setMessage(
        `Successfully extracted ${selectedPages.length} page(s)!`
      );
    } catch (error) {
      console.error(error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to split this PDF."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          PDF Splitter
        </h1>

        <p className="mt-3 text-slate-400">
          Extract selected pages from your PDF document.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <label className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-600 p-10 text-center hover:border-blue-500">
            <span className="text-lg font-semibold">
              Upload PDF File
            </span>

            <p className="mt-2 text-sm text-slate-400">
              Select one PDF document
            </p>

            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(event) => {
                handleFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
          </label>

          {file && (
            <div className="mt-6 rounded-xl bg-slate-800 p-4">
              <p className="break-all font-medium">{file.name}</p>
              <p className="mt-1 text-sm text-slate-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <p className="mt-1 text-sm text-blue-300">
                Total Pages: {pageCount}
              </p>
            </div>
          )}

          <div className="mt-6">
            <label className="mb-2 block font-medium">
              Pages to Extract
            </label>

            <input
              type="text"
              value={ranges}
              onChange={(event) => setRanges(event.target.value)}
              placeholder="Example: 1-3, 5, 8-10"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-4 text-white outline-none focus:border-blue-500"
            />

            <p className="mt-2 text-sm text-slate-400">
              Example: 1-3, 5, 8-10
            </p>
          </div>

          <button
            onClick={splitPDF}
            disabled={loading || !file}
            className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Splitting PDF..." : "Extract Pages"}
          </button>

          {message && (
            <p className="mt-4 text-center text-sm text-blue-300">
              {message}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your PDF is processed locally in your browser.
        </p>
      </div>
    </main>
  );
}
