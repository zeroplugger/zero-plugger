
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

  return (
    <main className="min-h-screen bg-[#070b16] text-white px-5 py-12">
      <div className="max-w-6xl mx-auto">

        <header className="text-center mb-12">
          <div className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 mb-5">
            ZERO PLUGGER • DEVELOPER TOOLS
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            QR Code Generator
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Generate custom QR codes for websites, text and Wi-Fi.
            Download your QR code instantly.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* SETTINGS */}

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

          {/* PREVIEW */}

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

        <footer className="text-center text-gray-600 text-sm mt-12">
          © 2026 Zero Plugger. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
