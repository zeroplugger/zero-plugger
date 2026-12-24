
"use client";

import { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import JSZip from "jszip";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type ImageFormat = "image/jpeg" | "image/png";

export default function PDFToJPG() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<ImageFormat>("image/jpeg");
  const [quality, setQuality] = useState(85);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");

  function handleFile(selectedFile: File | undefined) {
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
    setDownloadUrl("");
    setProgress(0);
    setMessage("PDF uploaded successfully.");
  }

  async function convertPDF() {
    if (!file) {
      setMessage("Please upload a PDF first.");
      return;
    }

    let newUrl = "";

    try {
      setLoading(true);
      setProgress(0);
      setMessage("Preparing conversion...");

      const bytes = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(bytes),
      }).promise;

      const zip = new JSZip();

      const extension = format === "image/jpeg" ? "jpg" : "png";

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);

        const viewport = page.getViewport({ scale: 1.5 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Your browser does not support Canvas.");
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
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error("Could not convert PDF page to image."));
              }
            },
            format,
            format === "image/jpeg" ? quality / 100 : undefined
          );
        });

        zip.file(
          `page-${pageNumber}.${extension}`,
          imageBlob
        );

        setProgress(Math.round((pageNumber / pdf.numPages) * 100));

        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
      }

      setMessage("Creating ZIP file...");

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: {
          level: 5,
        },
      });

      newUrl = URL.createObjectURL(zipBlob);

      setDownloadUrl(newUrl);
      setMessage("Conversion completed successfully!");
    } catch (error) {
      console.error(error);

      if (newUrl) {
        URL.revokeObjectURL(newUrl);
      }

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong during conversion."
      );
    } finally {
      setLoading(false);
    }
  }

  function downloadImages() {
    if (!downloadUrl) return;

    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "zero-plugger-pdf-images.zip";

    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          PDF to JPG / PNG
        </h1>

        <p className="mt-3 text-slate-400">
          Convert every page of your PDF into high-quality images.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <label className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-600 p-10 text-center hover:border-blue-500">
            <span className="text-lg font-semibold">
              Upload PDF File
            </span>

            <p className="mt-2 text-sm text-slate-400">
              Select a PDF document (Maximum 100 MB)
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
            <div className="mt-5 rounded-xl bg-slate-800 p-4">
              <p className="break-all font-medium">{file.name}</p>

              <p className="mt-2 text-sm text-slate-400">
                File Size: {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          <div className="mt-7">
            <label className="mb-3 block font-semibold">
              Output Image Format
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setFormat("image/jpeg")}
                className={`rounded-xl border p-4 font-semibold ${
                  format === "image/jpeg"
                    ? "border-blue-500 bg-blue-600"
                    : "border-slate-700 bg-slate-800"
                }`}
              >
                JPG
              </button>

              <button
                onClick={() => setFormat("image/png")}
                className={`rounded-xl border p-4 font-semibold ${
                  format === "image/png"
                    ? "border-blue-500 bg-blue-600"
                    : "border-slate-700 bg-slate-800"
                }`}
              >
                PNG
              </button>
            </div>
          </div>

          {format === "image/jpeg" && (
            <div className="mt-7">
              <div className="mb-3 flex justify-between">
                <label className="font-semibold">
                  Image Quality
                </label>

                <span className="text-blue-400">{quality}%</span>
              </div>

              <input
                type="range"
                min="30"
                max="100"
                value={quality}
                onChange={(event) =>
                  setQuality(Number(event.target.value))
                }
                className="w-full accent-blue-500"
              />
            </div>
          )}

          <button
            onClick={convertPDF}
            disabled={!file || loading}
            className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Converting..." : "Convert PDF to Images"}
          </button>

          {loading && (
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm">
                <span>Converting pages</span>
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

          {downloadUrl && !loading && (
            <button
              onClick={downloadImages}
              className="mt-5 w-full rounded-xl bg-green-600 px-6 py-4 font-bold hover:bg-green-500"
            >
              Download All Images (ZIP)
            </button>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your PDF is processed locally in your browser.
        </p>
      </div>
    </main>
  );
}
