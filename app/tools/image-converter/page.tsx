
"use client";

import { useEffect, useRef, useState } from "react";

type OutputFormat = "image/jpeg" | "image/png" | "image/webp";

export default function ImageConverterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [quality, setQuality] = useState(85);
  const [convertedUrl, setConvertedUrl] = useState("");
  const [convertedSize, setConvertedSize] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    return () => {
      if (convertedUrl) URL.revokeObjectURL(convertedUrl);
    };
  }, [convertedUrl]);

  const formatName = (value: OutputFormat) => {
    if (value === "image/jpeg") return "JPG";
    if (value === "image/png") return "PNG";
    return "WebP";
  };

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    setError("");
    setConvertedUrl("");
    setConvertedSize(null);

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please upload a JPG, PNG, or WebP image.");
      return;
    }

    if (selectedFile.size > 25 * 1024 * 1024) {
      setError("Image size must be less than 25 MB.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const convertImage = async () => {
    if (!file || !preview) return;

    setLoading(true);
    setError("");
    setConvertedUrl("");
    setConvertedSize(null);

    try {
      const image = new Image();

      image.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = image.naturalWidth;
          canvas.height = image.naturalHeight;

          const context = canvas.getContext("2d");

          if (!context) {
            throw new Error("Could not process this image.");
          }

          // JPEG does not support transparency, so use a white background.
          if (format === "image/jpeg") {
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
          }

          context.drawImage(image, 0, 0);

          canvas.toBlob(
            (blob) => {
              if (!blob) {
                setError("Conversion failed. Please try another image.");
                setLoading(false);
                return;
              }

              const url = URL.createObjectURL(blob);
              setConvertedUrl(url);
              setConvertedSize(blob.size);
              setLoading(false);
            },
            format,
            format === "image/png" ? undefined : quality / 100
          );
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "Something went wrong."
          );
          setLoading(false);
        }
      };

      image.onerror = () => {
        setError("Could not read this image. Please try another file.");
        setLoading(false);
      };

      image.src = preview;
    } catch {
      setError("Something went wrong during conversion.");
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!convertedUrl || !file) return;

    const extension =
      format === "image/jpeg"
        ? "jpg"
        : format === "image/png"
          ? "png"
          : "webp";

    const originalName = file.name.replace(/\.[^/.]+$/, "");

    const link = document.createElement("a");
    link.href = convertedUrl;
    link.download = `${originalName}-converted.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <main className="min-h-screen bg-[#080b16] px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a
          href="/"
          className="mb-8 inline-block text-sm text-blue-400 hover:text-blue-300"
        >
          ← Back to Zero Plugger
        </a>

        <div className="mb-10 text-center">
          <div className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            Zero Plugger Image Tools
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Image <span className="text-blue-400">Converter</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Convert images between JPG, PNG, and WebP formats quickly and
            securely in your browser.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#111629] p-5 shadow-2xl sm:p-8">
          <div
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleFile(event.dataTransfer.files?.[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer rounded-2xl border-2 border-dashed border-blue-500/40 bg-blue-500/5 px-5 py-12 text-center transition hover:border-blue-400 hover:bg-blue-500/10"
          >
            <div className="mb-4 text-5xl">🖼️</div>
            <h2 className="text-xl font-semibold">
              Upload your image
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Click to browse or drag and drop an image here
            </p>
            <p className="mt-3 text-xs text-gray-500">
              JPG, PNG, WebP · Maximum 25 MB
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          {file && preview && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0b1020] p-4">
                <h3 className="mb-3 font-semibold">Original Image</h3>

                <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-black/30">
                  <img
                    src={preview}
                    alt="Original upload"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <p className="mt-3 break-all text-sm text-gray-300">
                  {file.name}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Size: {formatSize(file.size)}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b1020] p-5">
                <h3 className="mb-5 font-semibold">Conversion Settings</h3>

                <label className="mb-2 block text-sm text-gray-400">
                  Convert to format
                </label>

                <select
                  value={format}
                  onChange={(event) => {
                    setFormat(event.target.value as OutputFormat);
                    setConvertedUrl("");
                    setConvertedSize(null);
                  }}
                  className="mb-6 w-full rounded-xl border border-white/10 bg-[#151c31] p-3 text-white outline-none focus:border-blue-500"
                >
                  <option value="image/jpeg">JPG / JPEG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                </select>

                {format !== "image/png" && (
                  <>
                    <div className="mb-2 flex justify-between text-sm">
                      <label className="text-gray-400">
                        Image Quality
                      </label>
                      <span className="font-semibold text-blue-400">
                        {quality}%
                      </span>
                    </div>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={quality}
                      onChange={(event) =>
                        setQuality(Number(event.target.value))
                      }
                      className="mb-2 w-full accent-blue-500"
                    />

                    <p className="mb-6 text-xs text-gray-500">
                      Higher quality usually means a larger file.
                    </p>
                  </>
                )}

                {format === "image/jpeg" && (
                  <p className="mb-5 text-xs text-yellow-300">
                    Note: JPG does not support transparency. Transparent
                    areas will become white.
                  </p>
                )}

                <button
                  onClick={convertImage}
                  disabled={loading}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Converting..." : "Convert Image"}
                </button>
              </div>
            </div>
          )}

          {convertedUrl && convertedSize !== null && file && (
            <div className="mt-8 rounded-2xl border border-green-500/30 bg-green-500/5 p-5">
              <div className="mb-5">
                <h3 className="text-xl font-semibold text-green-400">
                  Conversion Complete!
                </h3>
                <p className="mt-1 text-sm text-gray-400">
                  Your image has been converted to {formatName(format)}.
                </p>
              </div>

              <div className="flex min-h-64 items-center justify-center rounded-xl bg-black/30 p-4">
                <img
                  src={convertedUrl}
                  alt="Converted image"
                  className="max-h-80 max-w-full object-contain"
                />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-sm text-gray-400">Original size</p>
                  <p className="mt-1 text-xl font-semibold">
                    {formatSize(file.size)}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-sm text-gray-400">Converted size</p>
                  <p className="mt-1 text-xl font-semibold text-green-400">
                    {formatSize(convertedSize)}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-500">
                The converted file may be larger or smaller depending on
                the selected format and quality.
              </p>

              <button
                onClick={downloadImage}
                className="mt-5 w-full rounded-xl bg-green-600 px-5 py-3 font-semibold transition hover:bg-green-500"
              >
                ↓ Download Converted Image
              </button>
            </div>
          )}

          <p className="mt-8 text-center text-xs text-gray-500">
            🔒 Your images are processed locally in your browser.
          </p>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600">
          © 2026 Zero Plugger. All rights reserved.
        </p>
      </div>
    </main>
  );
}
