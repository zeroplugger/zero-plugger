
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
            Free Online Audio Converter
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Convert audio files between MP3, WAV and OGG formats
            directly in your browser. Choose your preferred output
            format and MP3 bitrate, then download your converted
            audio file.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">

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

        <section className="mt-16 space-y-5 text-gray-300">

          <h2 className="text-2xl font-bold text-white">
            What Is an Audio Converter?
          </h2>

          <p>
            An audio converter is an online tool that changes audio
            files from one format into another. Different audio formats
            are useful for different purposes. For example, MP3 is
            widely used for everyday listening, WAV is useful for
            uncompressed audio workflows, and OGG is another compressed
            audio format. Zero Plugger lets you convert supported audio
            files into MP3, WAV or OGG.
          </p>

          <h2 className="text-2xl font-bold text-white">
            How to Convert Audio Files Online
          </h2>

          <ol className="list-inside list-decimal space-y-2">
            <li>Click Choose Audio File and select an audio file.</li>
            <li>Choose MP3, WAV or OGG as your output format.</li>
            <li>If you choose MP3, select your preferred bitrate.</li>
            <li>Click Convert Audio to start the conversion.</li>
            <li>Wait for the conversion progress to finish.</li>
            <li>Preview and download your converted audio file.</li>
          </ol>

          <h2 className="text-2xl font-bold text-white">
            Supported Audio Formats
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-white">MP3 Format</h3>
              <p>
                MP3 is a popular compressed audio format that reduces
                file size by removing some audio information. It is
                commonly used for music, podcasts and sharing audio.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">WAV Format</h3>
              <p>
                WAV is commonly used for uncompressed audio and
                professional editing workflows. WAV files are often
                larger than compressed audio files.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">OGG Format</h3>
              <p>
                OGG is a multimedia container commonly used with
                Vorbis audio compression. It provides another option
                for storing and sharing compressed audio.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Understanding MP3 Bitrate
          </h2>

          <p>
            Bitrate describes how much audio data is used per second.
            A higher MP3 bitrate generally preserves more audio detail
            but produces a larger file. A lower bitrate can reduce
            file size but may reduce sound quality.
          </p>

          <ul className="list-inside list-disc space-y-2">
            <li>128 kbps – Smaller files with more compression.</li>
            <li>192 kbps – A balanced everyday listening option.</li>
            <li>256 kbps – Higher bitrate for more audio detail.</li>
            <li>320 kbps – The highest MP3 bitrate offered by this tool.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white">
            Audio Converter Features
          </h2>

          <ul className="list-inside list-disc space-y-2">
            <li>Convert audio into MP3, WAV and OGG.</li>
            <li>Choose from four MP3 bitrate options.</li>
            <li>Preview the original audio before conversion.</li>
            <li>Track conversion progress.</li>
            <li>Listen to the converted audio before downloading.</li>
            <li>Download the converted file to your device.</li>
            <li>Use the tool directly in a supported web browser.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-white">
                1. Is this audio converter free?
              </h3>
              <p className="mt-2">
                Yes. Zero Plugger's audio converter is free to use.
                You can convert audio files without creating an account.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                2. Which output formats are supported?
              </h3>
              <p className="mt-2">
                This tool supports MP3, WAV and OGG as output formats.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                3. What does MP3 bitrate mean?
              </h3>
              <p className="mt-2">
                MP3 bitrate measures the amount of audio data used
                per second. Higher bitrates generally provide better
                sound quality at the cost of larger file sizes.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                4. Does converting audio reduce file size?
              </h3>
              <p className="mt-2">
                It depends on the original format, output format and
                encoding settings. For example, converting uncompressed
                WAV audio to MP3 may reduce its file size, but results
                are not guaranteed.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                5. Can I convert WAV to MP3?
              </h3>
              <p className="mt-2">
                Yes. Upload a supported WAV file, select MP3, choose
                your preferred bitrate and click Convert Audio.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                6. Can I preview converted audio?
              </h3>
              <p className="mt-2">
                Yes. After conversion, you can play the output audio
                directly in the result section before downloading it.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                7. Is audio processing performed in the browser?
              </h3>
              <p className="mt-2">
                Audio conversion runs in your browser using FFmpeg
                WebAssembly. The FFmpeg core files are loaded from a
                CDN when needed. Conversion can use significant device
                memory and processing power, especially for large files.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                8. Why is my audio conversion taking time?
              </h3>
              <p className="mt-2">
                The first conversion may take longer because FFmpeg
                needs to load its processing files. Conversion time
                also depends on file size, audio length and device
                performance.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Explore More Free Online Tools
          </h2>

          <p>
            Discover other useful tools from Zero Plugger:
          </p>

          <ul className="list-inside list-disc space-y-2">
            <li>
              <a href="/tools/pdf-to-jpg" className="text-blue-400 hover:underline">
                PDF to JPG Converter
              </a>{" "}
              – Convert PDF pages into image files.
            </li>
            <li>
              <a href="/tools/image-converter" className="text-blue-400 hover:underline">
                Image Converter
              </a>{" "}
              – Convert images between JPG, PNG and WebP.
            </li>
            <li>
              <a href="/tools/word-counter" className="text-blue-400 hover:underline">
                Word Counter
              </a>{" "}
              – Count words and characters in your text.
            </li>
          </ul>

        </section>

        <footer className="text-center text-gray-600 text-sm mt-12">
          © 2026 Zero Plugger. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
