
"use client";

import { useEffect, useRef, useState } from "react";

type OutputFormat = "image/jpeg" | "image/png" | "image/webp";

export default function ImageCompressorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedSize, setCompressedSize] = useState(0);
  const [quality, setQuality] = useState(70);
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    };
  }, [preview, compressedUrl]);

  function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function selectImage(selected?: File) {
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (selected.type === "image/svg+xml") {
      setError("SVG files are not supported. Please select JPG, PNG or WebP.");
      return;
    }

    if (selected.size > 25 * 1024 * 1024) {
      setError("Maximum image size is 25 MB.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setCompressedUrl("");
    setCompressedSize(0);
    setError("");
    setSuccess("");
  }

  async function compressImage() {
    if (!file) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const image = new Image();
      const sourceUrl = URL.createObjectURL(file);

      image.src = sourceUrl;

      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Could not load image."));
      });

      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d");

      if (!context) throw new Error("Canvas is not supported.");

      context.fillStyle = "#ffffff";

      if (format === "image/jpeg") {
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      context.drawImage(image, 0, 0);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) resolve(result);
            else reject(new Error("Image compression failed."));
          },
          format,
          quality / 100
        );
      });

      URL.revokeObjectURL(sourceUrl);

      if (compressedUrl) URL.revokeObjectURL(compressedUrl);

      setCompressedUrl(URL.createObjectURL(blob));
      setCompressedSize(blob.size);

      const saved = ((file.size - blob.size) / file.size) * 100;

      if (saved > 0) {
        setSuccess(`Image compressed! File size reduced by ${saved.toFixed(1)}%.`);
      } else {
        setSuccess("Image converted successfully. The output is larger than the original.");
      }
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function downloadImage() {
    if (!compressedUrl) return;

    const extension =
      format === "image/jpeg"
        ? "jpg"
        : format === "image/png"
          ? "png"
          : "webp";

    const link = document.createElement("a");
    link.href = compressedUrl;
    link.download = `zero-plugger-compressed.${extension}`;
    link.click();
  }

  const reduction =
    file && compressedSize
      ? ((file.size - compressedSize) / file.size) * 100
      : 0;

  return (
    <main className="min-h-screen bg-[#070b18] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-sm text-blue-400 hover:text-blue-300">
          ← Back to Zero Plugger
        </a>

        <header className="mt-10 text-center">
          <p className="text-sm font-bold tracking-[0.3em] text-blue-400">
            ZERO PLUGGER TOOLS
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Image Compressor
          </h1>
          <p className="mt-4 text-gray-400">
            Compress images, reduce file size and download instantly.
          </p>
        </header>

        <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => selectImage(e.target.files?.[0])}
          />

          <button
            onClick={() => inputRef.current?.click()}
            className="flex min-h-52 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-500/40 bg-blue-500/5 p-6 hover:bg-blue-500/10"
          >
            <span className="text-5xl">🖼️</span>
            <span className="mt-4 font-bold">
              Click to upload your image
            </span>
            <span className="mt-2 text-sm text-gray-400">
              JPG, PNG, WebP · Maximum 25 MB
            </span>
          </button>

          {file && (
            <div className="mt-6 rounded-xl bg-white/5 p-4">
              <p className="font-semibold">{file.name}</p>
              <p className="mt-1 text-sm text-gray-400">
                Original size: {formatSize(file.size)}
              </p>
            </div>
          )}

          {preview && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold">Original Image</h2>
              <img
                src={preview}
                alt="Original uploaded image"
                className="max-h-80 w-full rounded-xl border border-white/10 object-contain"
              />
            </div>
          )}

          {file && (
            <div className="mt-8 space-y-6">
              <div>
                <div className="mb-3 flex justify-between">
                  <label className="font-semibold">Compression Quality</label>
                  <span className="font-bold text-blue-400">{quality}%</span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-blue-500"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Smaller file</span>
                  <span>Higher quality</span>
                </div>
              </div>

              <div>
                <label className="mb-3 block font-semibold">
                  Output Format
                </label>
                <select
                  value={format}
                  onChange={(e) => {
                    setFormat(e.target.value as OutputFormat);
                    setCompressedUrl("");
                    setCompressedSize(0);
                    setSuccess("");
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#111a30] p-4 text-white outline-none"
                >
                  <option value="image/webp">WebP — Recommended</option>
                  <option value="image/jpeg">JPEG</option>
                  <option value="image/png">PNG — Lossless</option>
                </select>
              </div>

              <button
                onClick={compressImage}
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 font-bold hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Compressing Image..." : "Compress Image"}
              </button>
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-500/10 p-4 text-red-400">
              {error}
            </p>
          )}

          {success && (
            <p className="mt-5 rounded-lg bg-green-500/10 p-4 text-green-400">
              {success}
            </p>
          )}
        </section>

        {compressedUrl && (
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <h2 className="text-2xl font-bold">Compression Results</h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-white/5 p-5">
                <p className="text-sm text-gray-400">Original Size</p>
                <p className="mt-2 text-xl font-bold">
                  {formatSize(file!.size)}
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-5">
                <p className="text-sm text-gray-400">Compressed Size</p>
                <p className="mt-2 text-xl font-bold text-blue-400">
                  {formatSize(compressedSize)}
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-5">
                <p className="text-sm text-gray-400">Size Change</p>
                <p className="mt-2 text-xl font-bold text-green-400">
                  {reduction > 0
                    ? `${reduction.toFixed(1)}% smaller`
                    : `${Math.abs(reduction).toFixed(1)}% larger`}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 font-semibold">Compressed Preview</h3>
              <img
                src={compressedUrl}
                alt="Compressed image preview"
                className="max-h-80 w-full rounded-xl border border-white/10 object-contain"
              />
            </div>

            <button
              onClick={downloadImage}
              className="mt-6 w-full rounded-xl bg-green-600 p-4 font-bold hover:bg-green-500"
            >
              Download Compressed Image
            </button>
          </section>
        )}

        <footer className="mt-12 text-center text-xs text-gray-500">
          Your images are processed locally in your browser.
        </footer>
      </div>
    </main>
  );
}
