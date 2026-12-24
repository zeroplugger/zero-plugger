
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

        zip.file(`page-${pageNumber}.${extension}`, imageBlob);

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
          Free PDF to JPG / PNG Converter
        </h1>

        <p className="mt-3 text-slate-400">
          Convert PDF pages into JPG or PNG images online. Upload your PDF,
          choose your preferred image format, adjust JPG quality, and download
          all converted pages in one ZIP file.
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
                <label className="font-semibold">Image Quality</label>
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

        {/* SEO Content */}
        <section className="mt-16 space-y-10 text-slate-300">
          <div>
            <h2 className="text-2xl font-bold text-white">
              What Is a PDF to JPG Converter?
            </h2>
            <p className="mt-3 leading-7">
              A PDF to JPG converter is an online tool that changes PDF
              document pages into image files. It is useful when you need
              to share a document page as an image, add a page to a
              presentation, or use a PDF page in another project. Zero
              Plugger lets you convert PDF pages into JPG or PNG images
              directly in your browser.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              How to Convert PDF to JPG or PNG
            </h2>
            <ol className="mt-3 list-inside list-decimal space-y-2 leading-7">
              <li>Upload your PDF document using the upload area.</li>
              <li>Choose JPG or PNG as your output image format.</li>
              <li>If you choose JPG, adjust the image quality.</li>
              <li>Click the Convert PDF to Images button.</li>
              <li>Wait for all pages to finish converting.</li>
              <li>Download your converted images in a ZIP file.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Features of Our Free PDF to Image Tool
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2 leading-7">
              <li>Convert PDF pages into JPG or PNG images.</li>
              <li>Convert every page of a PDF document.</li>
              <li>Adjust JPG image quality from 30% to 100%.</li>
              <li>View conversion progress while pages are processed.</li>
              <li>Download all converted images together in a ZIP file.</li>
              <li>Upload PDF files up to 100 MB.</li>
              <li>Process documents locally in your browser.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              JPG vs PNG: Which Format Should You Choose?
            </h2>
            <p className="mt-3 leading-7">
              JPG is a compressed image format that is often useful when
              smaller image files are preferred. You can adjust its quality
              before conversion. PNG is a lossless format that is useful
              when preserving sharp text and graphics is important. Choose
              the format that best matches your needs.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <h3 className="font-semibold text-white">
                  1. Can I convert PDF to JPG for free?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. You can use this free online tool to convert PDF
                  pages into JPG images without installing additional
                  software.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  2. Can I convert PDF to PNG?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. Select PNG in the output image format section before
                  starting the conversion.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  3. Can I convert every page of a PDF?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. The converter processes all pages in your uploaded
                  PDF and adds the resulting images to one ZIP file.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  4. What is the maximum PDF file size?
                </h3>
                <p className="mt-2 leading-7">
                  This tool currently supports PDF files up to 100 MB.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  5. How do I download converted images?
                </h3>
                <p className="mt-2 leading-7">
                  After conversion finishes, click the Download All Images
                  button. Your JPG or PNG files will be downloaded together
                  in a ZIP archive.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  6. Is my PDF uploaded to a server?
                </h3>
                <p className="mt-2 leading-7">
                  The conversion code processes your selected PDF locally
                  in your browser. The file is not sent to a conversion
                  server by this tool.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Explore More Free Online Tools
            </h2>
            <p className="mt-3 leading-7">
              Explore other useful tools from Zero Plugger, including the{" "}
              <a
                href="/tools/pdf-splitter"
                className="text-blue-400 hover:underline"
              >
                PDF Splitter
              </a>
              ,{" "}
              <a
                href="/tools/pdf-compressor"
                className="text-blue-400 hover:underline"
              >
                PDF Compressor
              </a>
              , and{" "}
              <a
                href="/tools/image-converter"
                className="text-blue-400 hover:underline"
              >
                Image Converter
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
