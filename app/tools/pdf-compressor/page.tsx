
"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import * as pdfjsLib from "pdfjs-dist";

type CompressionLevel = "low" | "medium" | "high";

export default function PDFCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [level, setLevel] = useState<CompressionLevel>("medium");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState("");

  function selectFile(selectedFile: File | undefined) {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setMessage("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size > 100 * 1024 * 1024) {
      setMessage("Maximum supported file size is 100 MB.");
      return;
    }

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setFile(selectedFile);
    setOriginalSize(selectedFile.size);
    setCompressedSize(0);
    setDownloadUrl("");
    setProgress(0);
    setMessage("PDF selected successfully.");
  }

  function getSettings() {
    switch (level) {
      case "low":
        return { scale: 1.5, quality: 0.85 };

      case "high":
        return { scale: 0.8, quality: 0.45 };

      default:
        return { scale: 1.1, quality: 0.65 };
    }
  }

  async function compressPDF() {
    if (!file) {
      setMessage("Please upload a PDF first.");
      return;
    }

    let newUrl = "";

    try {
      setLoading(true);
      setProgress(0);
      setMessage("Preparing PDF...");

      const settings = getSettings();
      const fileBytes = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(fileBytes),
      }).promise;

      const outputPDF = await PDFDocument.create();

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);

        const viewport = page.getViewport({
          scale: settings.scale,
        });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Canvas is not supported by your browser.");
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({
          canvas,
          canvasContext: context,
          viewport,
        }).promise;

        const imageBlob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (blob) => {
              if (blob) resolve(blob);
              else reject(new Error("Unable to create page image."));
            },
            "image/jpeg",
            settings.quality
          );
        });

        const imageBytes = await imageBlob.arrayBuffer();

        const embeddedImage = await outputPDF.embedJpg(imageBytes);

        const outputPage = outputPDF.addPage([
          viewport.width / settings.scale,
          viewport.height / settings.scale,
        ]);

        outputPage.drawImage(embeddedImage, {
          x: 0,
          y: 0,
          width: viewport.width / settings.scale,
          height: viewport.height / settings.scale,
        });

        setProgress(Math.round((pageNumber / pdf.numPages) * 100));

        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
      }

      const outputBytes = await outputPDF.save();

      // TypeScript-compatible Blob conversion
      const outputBuffer = new ArrayBuffer(outputBytes.byteLength);
      new Uint8Array(outputBuffer).set(outputBytes);

      const blob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      newUrl = URL.createObjectURL(blob);

      setCompressedSize(blob.size);
      setDownloadUrl(newUrl);
      setMessage("PDF compression completed!");
    } catch (error) {
      console.error(error);

      if (newUrl) {
        URL.revokeObjectURL(newUrl);
      }

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while compressing the PDF."
      );
    } finally {
      setLoading(false);
    }
  }

  function downloadPDF() {
    if (!downloadUrl) return;

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "zero-plugger-compressed.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  const savedBytes = originalSize - compressedSize;

  const savedPercent =
    originalSize > 0 && compressedSize > 0
      ? Math.round((savedBytes / originalSize) * 100)
      : 0;

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          PDF Compressor
        </h1>

        <p className="mt-3 text-slate-400">
          Reduce your PDF file size with adjustable image quality.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <label className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-600 p-10 text-center hover:border-blue-500">
            <span className="text-lg font-semibold">
              Upload PDF File
            </span>

            <p className="mt-2 text-sm text-slate-400">
              Maximum file size: 100 MB
            </p>

            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(event) => {
                selectFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
          </label>

          {file && (
            <div className="mt-6 rounded-xl bg-slate-800 p-4">
              <p className="break-all font-medium">{file.name}</p>

              <p className="mt-2 text-sm text-slate-400">
                Original size: {(originalSize / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          <div className="mt-7">
            <label className="mb-3 block font-semibold">
              Compression Level
            </label>

            <div className="grid grid-cols-3 gap-3">
              {(["low", "medium", "high"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setLevel(item)}
                  className={`rounded-xl border p-4 capitalize transition ${
                    level === item
                      ? "border-blue-500 bg-blue-600"
                      : "border-slate-700 bg-slate-800 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="mt-3 text-sm text-slate-400">
              Low = better quality. High = smaller output, lower image quality.
            </p>
          </div>

          <button
            onClick={compressPDF}
            disabled={!file || loading}
            className="mt-7 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Compressing PDF..." : "Compress PDF"}
          </button>

          {loading && (
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm">
                <span>Processing pages</span>
                <span>{progress}%</span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {message && (
            <p className="mt-5 text-center text-sm text-blue-300">
              {message}
            </p>
          )}

          {compressedSize > 0 && (
            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800 p-5">
              <h2 className="text-xl font-bold">
                Compression Results
              </h2>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-400">Original Size</span>
                  <span>{(originalSize / 1024 / 1024).toFixed(2)} MB</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-400">New Size</span>
                  <span>{(compressedSize / 1024 / 1024).toFixed(2)} MB</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-400">
                    {savedBytes >= 0 ? "Size Saved" : "Size Increased"}
                  </span>

                  <span>
                    {(Math.abs(savedBytes) / 1024 / 1024).toFixed(2)} MB
                    {" "}({Math.abs(savedPercent)}%)
                  </span>
                </div>
              </div>

              <button
                onClick={downloadPDF}
                className="mt-6 w-full rounded-xl bg-green-600 px-6 py-4 font-bold hover:bg-green-500"
              >
                Download Compressed PDF
              </button>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Files are processed locally in your browser. Text, links and forms
          may not remain editable after compression.
        </p>
      </div>
    </main>
  );
}
