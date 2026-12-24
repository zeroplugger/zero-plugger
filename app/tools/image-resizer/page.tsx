
"use client";

import { useEffect, useRef, useState } from "react";

export default function ImageResizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [output, setOutput] = useState("");
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [originalWidth, setOriginalWidth] = useState(0);
  const [originalHeight, setOriginalHeight] = useState(0);
  const [locked, setLocked] = useState(true);
  const [quality, setQuality] = useState(85);
  const [format, setFormat] = useState("image/jpeg");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const ratio = useRef(4 / 3);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (output) URL.revokeObjectURL(output);
    };
  }, [preview, output]);

  function selectImage(selected?: File) {
    if (!selected) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }

    if (selected.size > 25 * 1024 * 1024) {
      setError("Maximum image size is 25 MB.");
      return;
    }

    const url = URL.createObjectURL(selected);
    const img = new Image();

    img.onload = () => {
      setFile(selected);
      setPreview(url);
      setOutput("");
      setOriginalWidth(img.naturalWidth);
      setOriginalHeight(img.naturalHeight);
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      ratio.current = img.naturalWidth / img.naturalHeight;
      setError("");
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Unable to load this image.");
    };

    img.src = url;
  }

  function changeWidth(value: number) {
    setWidth(value);
    if (locked && value > 0) {
      setHeight(Math.max(1, Math.round(value / ratio.current)));
    }
  }

  function changeHeight(value: number) {
    setHeight(value);
    if (locked && value > 0) {
      setWidth(Math.max(1, Math.round(value * ratio.current)));
    }
  }

  function resizeByPercent(percent: number) {
    setWidth(Math.max(1, Math.round(originalWidth * percent / 100)));
    setHeight(Math.max(1, Math.round(originalHeight * percent / 100)));
  }

  async function resizeImage() {
    if (!file || !width || !height) return;

    if (width > 10000 || height > 10000) {
      setError("Maximum width and height are 10,000 pixels.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const img = new Image();
      const source = URL.createObjectURL(file);
      img.src = source;

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image loading failed."));
      });

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is not supported.");

      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
      }

      ctx.drawImage(img, 0, 0, width, height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => result ? resolve(result) : reject(new Error("Resize failed.")),
          format,
          quality / 100
        );
      });

      URL.revokeObjectURL(source);

      setOutput(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Resize failed.");
    } finally {
      setLoading(false);
    }
  }

  function downloadImage() {
    if (!output) return;

    const extension = format === "image/jpeg" ? "jpg" :
      format === "image/png" ? "png" : "webp";

    const link = document.createElement("a");
    link.href = output;
    link.download = `zero-plugger-resized.${extension}`;
    link.click();
  }

  return (
    <main className="min-h-screen bg-[#070b18] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-sm text-blue-400">← Back to Zero Plugger</a>

        <header className="mt-10 text-center">
          <p className="font-bold tracking-[0.3em] text-blue-400">ZERO PLUGGER TOOLS</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Image Resizer</h1>
          <p className="mt-4 text-gray-400">Resize images to your exact dimensions.</p>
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
            className="w-full rounded-xl border-2 border-dashed border-blue-500/40 bg-blue-500/5 p-12 hover:bg-blue-500/10"
          >
            <span className="block text-4xl">🖼️</span>
            <span className="mt-3 block font-bold">Upload Image</span>
            <span className="mt-2 block text-sm text-gray-400">JPG, PNG or WebP · Max 25 MB</span>
          </button>

          {file && (
            <>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h2 className="mb-3 font-semibold">Original Image</h2>
                  <img src={preview} alt="Original" className="max-h-72 w-full rounded-xl object-contain" />
                  <p className="mt-2 text-sm text-gray-400">
                    {originalWidth} × {originalHeight} px
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm text-gray-300">Width (px)</label>
                    <input
                      type="number"
                      min="1"
                      max="10000"
                      value={width}
                      onChange={(e) => changeWidth(Number(e.target.value))}
                      className="w-full rounded-lg border border-white/10 bg-[#111a30] p-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-300">Height (px)</label>
                    <input
                      type="number"
                      min="1"
                      max="10000"
                      value={height}
                      onChange={(e) => changeHeight(Number(e.target.value))}
                      className="w-full rounded-lg border border-white/10 bg-[#111a30] p-3"
                    />
                  </div>

                  <label className="flex items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={locked}
                      onChange={(e) => setLocked(e.target.checked)}
                      className="accent-blue-500"
                    />
                    Maintain aspect ratio
                  </label>

                  <div>
                    <p className="mb-3 text-sm font-semibold">Quick Resize</p>
                    <div className="flex flex-wrap gap-2">
                      {[25, 50, 75, 100].map((p) => (
                        <button
                          key={p}
                          onClick={() => resizeByPercent(p)}
                          className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-blue-600"
                        >
                          {p}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-300">Output Format</label>
                    <select
                      value={format}
                      onChange={(e) => {
                        setFormat(e.target.value);
                        setOutput("");
                      }}
                      className="w-full rounded-lg border border-white/10 bg-[#111a30] p-3"
                    >
                      <option value="image/jpeg">JPEG</option>
                      <option value="image/png">PNG</option>
                      <option value="image/webp">WebP</option>
                    </select>
                  </div>

                  {format !== "image/png" && (
                    <div>
                      <label className="mb-2 block text-sm text-gray-300">
                        Quality: {quality}%
                      </label>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={quality}
                        onChange={(e) => setQuality(Number(e.target.value))}
                        className="w-full accent-blue-500"
                      />
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={resizeImage}
                disabled={loading || width < 1 || height < 1}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 font-bold disabled:opacity-50"
              >
                {loading ? "Resizing..." : "Resize Image"}
              </button>
            </>
          )}

          {error && <p className="mt-5 text-red-400">{error}</p>}
        </section>

        {output && (
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-2xl font-bold">Resized Image</h2>
            <img src={output} alt="Resized result" className="mt-5 max-h-96 w-full rounded-xl object-contain" />
            <p className="mt-3 text-sm text-gray-400">{width} × {height} px</p>
            <button
              onClick={downloadImage}
              className="mt-6 w-full rounded-xl bg-green-600 p-4 font-bold hover:bg-green-500"
            >
              Download Resized Image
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
