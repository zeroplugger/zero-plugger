
"use client";

import { useState, useEffect } from "react";
import QRCode from "qrcode";

type QRType = "url" | "text" | "wifi";

export default function QRCodeGenerator() {
  const [type, setType] = useState<QRType>("url");
  const [text, setText] = useState("https://zeroplugger.com");
  const [wifiName, setWifiName] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [security, setSecurity] = useState("WPA");

  const [qr, setQr] = useState("");
  const [size, setSize] = useState(300);
  const [darkColor, setDarkColor] = useState("#111827");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function getQRValue(): string {
    if (type === "wifi") {
      if (!wifiName.trim()) return "";

      const escapeWifi = (value: string) =>
        value.replace(/([\\;,:"])/g, "\\$1");

      return `WIFI:T:${security};S:${escapeWifi(wifiName)};P:${escapeWifi(wifiPassword)};;`;
    }

    return text.trim();
  }

  useEffect(() => {
    let active = true;

    async function generateQR() {
      const value = getQRValue();

      if (!value) {
        setQr("");
        setError("Please enter some content.");
        return;
      }

      try {
        const result = await QRCode.toDataURL(value, {
          width: size,
          margin: 3,
          errorCorrectionLevel: "H",
          color: {
            dark: darkColor,
            light: lightColor,
          },
        });

        if (active) {
          setQr(result);
          setError("");
        }
      } catch {
        if (active) {
          setQr("");
          setError("QR generation failed. Please try again.");
        }
      }
    }

    generateQR();

    return () => {
      active = false;
    };
  }, [
    type,
    text,
    wifiName,
    wifiPassword,
    security,
    size,
    darkColor,
    lightColor,
  ]);

  function downloadQR() {
    if (!qr) return;

    const link = document.createElement("a");
    link.href = qr;
    link.download = "zero-plugger-qr-code.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function copyContent() {
    const value = getQRValue();
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy content.");
    }
  }

  function clearAll() {
    setText("");
    setWifiName("");
    setWifiPassword("");
    setSecurity("WPA");
    setQr("");
    setError("Please enter some content.");
    setCopied(false);
  }

  const faqs = [
    {
      question: "What is a QR code?",
      answer:
        "A QR code (Quick Response code) is a type of two-dimensional barcode that stores information such as website links, text and Wi-Fi connection details. A smartphone camera or QR scanner can read it.",
    },
    {
      question: "How do I create a QR code?",
      answer:
        "Select URL, Text or Wi-Fi, enter your information and customize the size and colors. Your QR code will appear automatically in the live preview. Click Download PNG to save it.",
    },
    {
      question: "Can I create a QR code for Wi-Fi?",
      answer:
        "Yes. Select the Wi-Fi option, enter your network name and password, and choose the security type. Compatible devices can scan the QR code to connect to your network.",
    },
    {
      question: "Can I customize QR code colors and size?",
      answer:
        "Yes. You can select the QR code color, background color and output size from 150 to 600 pixels.",
    },
    {
      question: "Can I download my QR code?",
      answer:
        "Yes. You can download your generated QR code as a PNG image and use it on compatible digital or printed materials.",
    },
    {
      question: "Is the QR code generator free?",
      answer:
        "Yes. Zero Plugger's QR code generator is free to use. You can create and download QR codes without creating an account.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#070b16] text-white px-5 py-12">
      <div className="max-w-6xl mx-auto">

        <header className="text-center mb-12">
          <div className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 mb-5">
            ZERO PLUGGER • DEVELOPER TOOLS
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Free QR Code Generator
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Create custom QR codes for websites, text and Wi-Fi.
            Customize colors and size, preview instantly and download
            your QR code as a PNG image for free.
          </p>
        </header>

        {/* QR CODE SETTINGS */}

        <div className="grid lg:grid-cols-2 gap-8">

          <section className="rounded-3xl border border-white/10 bg-[#111827] p-6 md:p-8">
            <h2 className="text-xl font-semibold mb-6">
              QR Code Settings
            </h2>

            <div className="grid grid-cols-3 gap-2 mb-7">
              {(["url", "text", "wifi"] as QRType[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setType(item)}
                  className={`rounded-xl py-3 text-sm font-semibold capitalize transition ${
                    type === item
                      ? "bg-blue-600 text-white"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {item === "wifi" ? "Wi-Fi" : item}
                </button>
              ))}
            </div>

            {type === "wifi" ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Wi-Fi Network Name
                  </label>

                  <input
                    value={wifiName}
                    onChange={(e) => setWifiName(e.target.value)}
                    placeholder="Enter Wi-Fi name"
                    className="w-full rounded-xl bg-[#080e1c] border border-white/10 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Wi-Fi Password
                  </label>

                  <input
                    type="password"
                    value={wifiPassword}
                    onChange={(e) => setWifiPassword(e.target.value)}
                    placeholder="Enter Wi-Fi password"
                    className="w-full rounded-xl bg-[#080e1c] border border-white/10 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Security Type
                  </label>

                  <select
                    value={security}
                    onChange={(e) => setSecurity(e.target.value)}
                    className="w-full rounded-xl bg-[#080e1c] border border-white/10 px-4 py-3 outline-none"
                  >
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">No Password</option>
                  </select>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  {type === "url" ? "Website URL" : "Your Text"}
                </label>

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={
                    type === "url"
                      ? "https://example.com"
                      : "Enter your text here..."
                  }
                  rows={5}
                  className="w-full resize-y rounded-xl bg-[#080e1c] border border-white/10 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            )}

            <div className="mt-7">
              <label className="flex justify-between text-sm text-gray-300 mb-3">
                QR Code Size
                <span className="text-blue-400">{size}px</span>
              </label>

              <input
                type="range"
                min="150"
                max="600"
                step="50"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-5 mt-7">
              <div>
                <label className="block text-sm text-gray-300 mb-3">
                  QR Color
                </label>

                <input
                  type="color"
                  value={darkColor}
                  onChange={(e) => setDarkColor(e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer bg-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-3">
                  Background Color
                </label>

                <input
                  type="color"
                  value={lightColor}
                  onChange={(e) => setLightColor(e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer bg-transparent"
                />
              </div>
            </div>

            <button
              onClick={clearAll}
              className="mt-8 w-full rounded-xl border border-white/10 py-3 text-gray-300 hover:bg-white/5 transition"
            >
              Clear All
            </button>
          </section>

          {/* LIVE PREVIEW */}

          <section className="rounded-3xl border border-white/10 bg-[#111827] p-6 md:p-8 flex flex-col items-center justify-center">
            <h2 className="text-xl font-semibold mb-2">
              Live Preview
            </h2>

            <p className="text-sm text-gray-400 mb-8">
              Your QR code updates automatically
            </p>

            <div className="bg-white rounded-2xl p-5 shadow-2xl w-[290px] h-[290px] flex items-center justify-center">
              {qr ? (
                <img
                  src={qr}
                  alt="Generated QR Code"
                  className="w-full h-full object-contain"
                />
              ) : (
                <p className="text-gray-500 text-sm text-center">
                  Enter content to generate QR
                </p>
              )}
            </div>

            {error && (
              <p className="text-red-400 text-sm mt-5 text-center">
                {error}
              </p>
            )}

            <div className="flex flex-wrap justify-center gap-3 mt-8 w-full">
              <button
                onClick={downloadQR}
                disabled={!qr}
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500 disabled:opacity-40 transition"
              >
                ↓ Download PNG
              </button>

              <button
                onClick={copyContent}
                disabled={!getQRValue()}
                className="rounded-xl border border-white/10 px-6 py-3 font-semibold hover:bg-white/5 disabled:opacity-40 transition"
              >
                {copied ? "✓ Copied!" : "Copy Content"}
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-6 text-center">
              Created with Zero Plugger QR Generator
            </p>
          </section>
        </div>

        {/* SEO CONTENT */}

        <section className="mt-20 space-y-12">

          <div>
            <h2 className="text-2xl font-bold">
              What Is a QR Code Generator?
            </h2>

            <p className="mt-4 leading-7 text-gray-300">
              A QR code generator is an online tool that converts
              information into a scannable two-dimensional barcode.
              QR codes can store website URLs, plain text and wireless
              network connection details. People can scan them using
              compatible smartphones and QR code readers.
            </p>

            <p className="mt-3 leading-7 text-gray-300">
              Zero Plugger provides a free QR code generator that lets
              you create custom QR codes in seconds. Enter your
              information, choose your preferred colors and size,
              preview your result and download it as a PNG image.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              How to Create a QR Code Online
            </h2>

            <ol className="mt-4 list-inside list-decimal space-y-3 leading-7 text-gray-300">
              <li>Select URL, Text or Wi-Fi as your QR code type.</li>
              <li>Enter your website address, text or Wi-Fi details.</li>
              <li>Choose your preferred QR code size.</li>
              <li>Customize the QR code and background colors.</li>
              <li>Check your QR code in the live preview.</li>
              <li>Click Download PNG to save your QR code.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Features of Our Free QR Code Generator
            </h2>

            <ul className="mt-4 list-inside list-disc space-y-3 leading-7 text-gray-300">
              <li>
                <strong className="text-white">URL QR Codes:</strong>{" "}
                Convert website links into scannable QR codes.
              </li>
              <li>
                <strong className="text-white">Text QR Codes:</strong>{" "}
                Turn plain text into a QR code.
              </li>
              <li>
                <strong className="text-white">Wi-Fi QR Codes:</strong>{" "}
                Create QR codes containing wireless network details.
              </li>
              <li>
                <strong className="text-white">Custom Size:</strong>{" "}
                Choose an output size between 150 and 600 pixels.
              </li>
              <li>
                <strong className="text-white">Custom Colors:</strong>{" "}
                Select different QR code and background colors.
              </li>
              <li>
                <strong className="text-white">Live Preview:</strong>{" "}
                See changes automatically as you customize your code.
              </li>
              <li>
                <strong className="text-white">PNG Download:</strong>{" "}
                Save your generated QR code as an image.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Where Can You Use QR Codes?
            </h2>

            <p className="mt-4 leading-7 text-gray-300">
              QR codes are useful in many everyday situations.
              Businesses can place them on menus, product packaging,
              business cards and promotional materials. Students and
              teachers can share useful links, while individuals can
              use Wi-Fi QR codes to make network access easier.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-white/10 bg-[#111827] p-5"
                >
                  <h3 className="font-semibold text-white">
                    {faq.question}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-400">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED TOOLS */}

        <section className="mt-12 border-t border-white/10 pt-8">
          <h2 className="text-2xl font-bold">
            Explore More Free Tools
          </h2>

          <div className="mt-5 flex flex-wrap gap-5">
            <a
              href="/tools/word-counter"
              className="text-blue-400 hover:underline"
            >
              Word Counter →
            </a>

            <a
              href="/tools/case-converter"
              className="text-blue-400 hover:underline"
            >
              Case Converter →
            </a>

            <a
              href="/tools/fancy-text-generator"
              className="text-blue-400 hover:underline"
            >
              Fancy Text Generator →
            </a>
          </div>
        </section>

        <footer className="text-center text-gray-600 text-sm mt-12">
          © 2026 Zero Plugger. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
