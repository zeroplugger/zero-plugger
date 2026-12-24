
"use client";

import { useRef, useState } from "react";

type AudioFormat = "mp3" | "wav" | "ogg";

export default function AudioConverter() {
  const ffmpegRef = useRef<any>(null);
  const fileRef = useRef<File | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<AudioFormat>("mp3");
  const [bitrate, setBitrate] = useState("192k");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [outputName, setOutputName] = useState("");

  function selectFile(selected: File | null) {
    if (!selected) return;

    if (!selected.type.startsWith("audio/")) {
      setError("Please select a valid audio file.");
      return;
    }

    setFile(selected);
    fileRef.current = selected;
    setError("");
    setStatus("");
    setProgress(0);

    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl("");
    setOutputName("");
  }

  async function convertAudio() {
    if (!file) {
      setError("Please upload an audio file first.");
      return;
    }

    setLoading(true);
    setError("");
    setStatus("Loading FFmpeg...");
    setProgress(0);

    try {
      const { FFmpeg } = await import("@ffmpeg/ffmpeg");
      const { fetchFile, toBlobURL } = await import("@ffmpeg/util");

      let ffmpeg = ffmpegRef.current;

      if (!ffmpeg) {
        ffmpeg = new FFmpeg();
        ffmpegRef.current = ffmpeg;

        ffmpeg.on("progress", ({ progress }: { progress: number }) => {
          setProgress(Math.min(99, Math.round(progress * 100)));
        });

        const baseURL =
          "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd";

        await ffmpeg.load({
          coreURL: await toBlobURL(
            `${baseURL}/ffmpeg-core.js`,
            "text/javascript"
          ),
          wasmURL: await toBlobURL(
            `${baseURL}/ffmpeg-core.wasm`,
            "application/wasm"
          ),
        });
      }

      setStatus("Preparing audio file...");

      const inputName = `input_${Date.now()}.${file.name.split(".").pop() || "audio"}`;
      const outputFile = `converted_${Date.now()}.${format}`;

      await ffmpeg.writeFile(inputName, await fetchFile(file));

      setStatus("Converting your audio...");

      let args: string[] = ["-i", inputName, "-vn"];

      if (format === "mp3") {
        args.push("-c:a", "libmp3lame", "-b:a", bitrate);
      } else if (format === "wav") {
        args.push("-c:a", "pcm_s16le");
      } else {
        args.push("-c:a", "libvorbis", "-q:a", "4");
      }

      args.push(outputFile);

      const exitCode = await ffmpeg.exec(args);

      if (exitCode !== 0) {
        throw new Error(
          "Conversion failed. This format or audio file may not be supported."
        );
      }

      const data = await ffmpeg.readFile(outputFile);

      const mimeTypes: Record<AudioFormat, string> = {
        mp3: "audio/mpeg",
        wav: "audio/wav",
        ogg: "audio/ogg",
      };

      const blob = new Blob([data as BlobPart], {
        type: mimeTypes[format],
      });

      const url = URL.createObjectURL(blob);

      if (downloadUrl) URL.revokeObjectURL(downloadUrl);

      const originalName = file.name.replace(/\.[^/.]+$/, "");

      setDownloadUrl(url);
      setOutputName(`${originalName}.${format}`);
      setProgress(100);
      setStatus("Audio conversion completed successfully!");

      await ffmpeg.deleteFile(inputName);
      await ffmpeg.deleteFile(outputFile);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong during conversion."
      );
      setStatus("");
    } finally {
      setLoading(false);
    }
  }

  function downloadAudio() {
    if (!downloadUrl) return;

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = outputName;
    link.click();
  }

  function resetTool() {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);

    setFile(null);
    fileRef.current = null;
    setDownloadUrl("");
    setOutputName("");
    setProgress(0);
    setStatus("");
    setError("");
  }

  return (
    <main className="min-h-screen bg-[#070b16] text-white px-5 py-12">
      <div className="max-w-5xl mx-auto">

        <header className="text-center mb-12">
          <div className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 mb-5">
            ZERO PLUGGER • AUDIO TOOLS
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Audio Converter
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Convert your audio files between MP3, WAV and OGG formats
            directly in your browser.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* UPLOAD SECTION */}

          <section className="rounded-3xl border border-white/10 bg-[#111827] p-6 md:p-8">

            <h2 className="text-xl font-semibold mb-6">
              Upload Audio
            </h2>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-500/40 bg-blue-500/5 rounded-2xl p-10 cursor-pointer hover:bg-blue-500/10 transition">
              <span className="text-5xl mb-4">🎵</span>

              <span className="font-semibold text-lg">
                Choose Audio File
              </span>

              <span className="text-sm text-gray-400 mt-2">
                MP3, WAV, OGG and other supported formats
              </span>

              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) =>
                  selectFile(e.target.files?.[0] || null)
                }
              />
            </label>

            {file && (
              <div className="mt-5 rounded-xl bg-[#080e1c] border border-white/10 p-4">
                <div className="flex justify-between items-center gap-3">
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {file.name}
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>

                  <button
                    onClick={resetTool}
                    className="text-red-400 text-sm hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>

                <audio
                  controls
                  src={URL.createObjectURL(file)}
                  className="w-full mt-4"
                />
              </div>
            )}

            <div className="mt-8">
              <label className="block text-sm text-gray-300 mb-3">
                Output Format
              </label>

              <div className="grid grid-cols-3 gap-3">
                {(["mp3", "wav", "ogg"] as AudioFormat[]).map((item) => (
                  <button
                    key={item}
                    onClick={() => setFormat(item)}
                    className={`rounded-xl py-4 font-bold uppercase transition ${
                      format === item
                        ? "bg-blue-600 text-white"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {format === "mp3" && (
              <div className="mt-7">
                <label className="block text-sm text-gray-300 mb-3">
                  MP3 Bitrate
                </label>

                <select
                  value={bitrate}
                  onChange={(e) => setBitrate(e.target.value)}
                  className="w-full rounded-xl bg-[#080e1c] border border-white/10 px-4 py-3 outline-none"
                >
                  <option value="128k">128 kbps</option>
                  <option value="192k">192 kbps</option>
                  <option value="256k">256 kbps</option>
                  <option value="320k">320 kbps</option>
                </select>
              </div>
            )}

            <button
              onClick={convertAudio}
              disabled={!file || loading}
              className="w-full mt-8 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed py-4 font-bold transition"
            >
              {loading ? "Converting..." : "Convert Audio"}
            </button>

            <button
              onClick={resetTool}
              className="w-full mt-3 rounded-xl border border-white/10 py-3 text-gray-300 hover:bg-white/5 transition"
            >
              Clear All
            </button>

          </section>

          {/* RESULT SECTION */}

          <section className="rounded-3xl border border-white/10 bg-[#111827] p-6 md:p-8 flex flex-col justify-center">

            <div className="text-center">
              <div className="text-6xl mb-5">🎧</div>

              <h2 className="text-2xl font-bold mb-2">
                Conversion Result
              </h2>

              <p className="text-gray-400 text-sm">
                Your converted audio will appear here.
              </p>
            </div>

            {loading && (
              <div className="mt-10">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-300">{status}</span>
                  <span className="text-blue-400">{progress}%</span>
                </div>

                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {status && !loading && (
              <p className="text-green-400 text-center mt-7 text-sm">
                ✓ {status}
              </p>
            )}

            {error && (
              <p className="text-red-400 text-center mt-7 text-sm">
                {error}
              </p>
            )}

            {downloadUrl && (
              <div className="mt-8 rounded-2xl bg-[#080e1c] border border-green-500/20 p-5">
                <p className="text-green-400 font-semibold mb-3">
                  ✓ Conversion Complete
                </p>

                <p className="text-sm text-gray-300 break-all mb-5">
                  {outputName}
                </p>

                <audio
                  controls
                  src={downloadUrl}
                  className="w-full mb-5"
                />

                <button
                  onClick={downloadAudio}
                  className="w-full rounded-xl bg-green-600 hover:bg-green-500 py-4 font-bold transition"
                >
                  ↓ Download Converted Audio
                </button>
              </div>
            )}

            <div className="mt-10 border-t border-white/10 pt-6">
              <h3 className="font-semibold mb-4">
                Supported Output Formats
              </h3>

              <div className="space-y-3 text-sm text-gray-400">
                <p>🎵 MP3 — Compressed audio format</p>
                <p>🎼 WAV — Uncompressed audio format</p>
                <p>🎧 OGG — Compressed audio format</p>
              </div>
            </div>

          </section>
        </div>

        <footer className="text-center text-gray-600 text-sm mt-12">
          © 2026 Zero Plugger. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
