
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
            Free Image to Text Converter (OCR)
          </h1>

          <p className="mt-4 text-gray-400">
            Extract text from images online using OCR technology. Upload
            a picture, preview it, and convert visible English text into
            editable and downloadable text.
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

        {/* SEO Content */}
        <section className="mt-16 space-y-10 text-gray-300">
          <div>
            <h2 className="text-2xl font-bold text-white">
              What Is an Image to Text Converter?
            </h2>
            <p className="mt-3 leading-7">
              An image to text converter is a tool that extracts written
              content from pictures using Optical Character Recognition
              (OCR) technology. It can recognize text in supported images
              and convert it into editable digital text. This is useful
              for extracting information from screenshots, scanned pages,
              photographs, and other image documents.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              What Is OCR Technology?
            </h2>
            <p className="mt-3 leading-7">
              OCR stands for Optical Character Recognition. It is a
              technology that analyzes characters in an image and
              identifies them as digital text. Zero Plugger uses
              Tesseract.js to recognize English text from uploaded images
              directly in your browser.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              How to Extract Text from an Image
            </h2>
            <ol className="mt-3 list-inside list-decimal space-y-2 leading-7">
              <li>Open the Image to Text Converter.</li>
              <li>Click the upload area and select an image.</li>
              <li>Check the uploaded image preview.</li>
              <li>Click the Extract Text button.</li>
              <li>Wait for the OCR process to finish.</li>
              <li>Edit, copy, or download the extracted text.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Features of Our Free Image to Text Tool
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2 leading-7">
              <li>Extract English text from supported image files.</li>
              <li>Supports JPG, JPEG, PNG, and browser-supported images.</li>
              <li>Preview your image before text extraction.</li>
              <li>View OCR extraction progress.</li>
              <li>Edit the extracted text directly.</li>
              <li>Copy recognized text to your clipboard.</li>
              <li>Download extracted text as a TXT file.</li>
              <li>Perform OCR processing in your browser.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Where Can You Use Image to Text Conversion?
            </h2>
            <p className="mt-3 leading-7">
              Image to text conversion can help students extract notes
              from screenshots, professionals copy information from
              document images, and users turn printed text in photographs
              into editable content. It can also help when you need to
              reuse text from scanned pages without typing everything
              manually.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Tips for Better OCR Results
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2 leading-7">
              <li>Use clear and high-resolution images.</li>
              <li>Make sure the text is not blurry.</li>
              <li>Use good lighting and strong text contrast.</li>
              <li>Keep the text straight rather than tilted.</li>
              <li>Avoid images with excessive shadows or distortion.</li>
            </ul>
            <p className="mt-3 leading-7">
              OCR accuracy depends on image quality, font style,
              alignment, and the clarity of the characters.
              Always review the extracted text for possible mistakes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <h3 className="font-semibold text-white">
                  1. Can I extract text from an image for free?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. You can upload a supported image and extract
                  recognized English text using this free online tool.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  2. What does OCR mean?
                </h3>
                <p className="mt-2 leading-7">
                  OCR means Optical Character Recognition. It is a
                  technology that identifies written characters in
                  images and converts them into digital text.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  3. Which languages does this tool support?
                </h3>
                <p className="mt-2 leading-7">
                  The current version is configured for English OCR
                  using Tesseract.js.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  4. Can I extract text from screenshots?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. You can upload screenshots containing readable
                  English text and use OCR to extract their content.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  5. Can I edit the extracted text?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. The extracted text appears in an editable text
                  area where you can make changes before copying or
                  downloading it.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  6. Why is some text recognized incorrectly?
                </h3>
                <p className="mt-2 leading-7">
                  Blurry images, unusual fonts, low contrast, shadows,
                  and tilted text can affect OCR accuracy. Clear images
                  generally produce better results.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  7. Is my image uploaded to a server?
                </h3>
                <p className="mt-2 leading-7">
                  Text recognition is performed in your browser using
                  Tesseract.js. Its OCR language data may need to be
                  downloaded when the worker starts.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Explore More Free Online Tools
            </h2>
            <p className="mt-3 leading-7">
              Explore other useful tools from Zero Plugger, including
              our{" "}
              <a
                href="/tools/image-resizer"
                className="text-blue-400 hover:underline"
              >
                Image Resizer
              </a>
              ,{" "}
              <a
                href="/tools/image-converter"
                className="text-blue-400 hover:underline"
              >
                Image Converter
              </a>
              , and{" "}
              <a
                href="/tools/image-compressor"
                className="text-blue-400 hover:underline"
              >
                Image Compressor
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
