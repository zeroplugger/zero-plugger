
"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function PDFSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [ranges, setRanges] = useState("1-3");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleFile(selectedFile: File | undefined) {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setMessage("Please select a valid PDF file.");
      return;
    }

    try {
      setMessage("Reading PDF...");

      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      setFile(selectedFile);
      setPageCount(pdf.getPageCount());
      setRanges(`1-${pdf.getPageCount()}`);
      setMessage("PDF loaded successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Unable to read this PDF file.");
    }
  }

  function parseRanges(input: string, totalPages: number): number[] {
    const selectedPages = new Set<number>();
    const parts = input.split(",");

    for (const part of parts) {
      const trimmed = part.trim();

      if (!trimmed) continue;

      if (/^\d+$/.test(trimmed)) {
        const page = Number(trimmed);

        if (page < 1 || page > totalPages) {
          throw new Error(`Page ${page} does not exist.`);
        }

        selectedPages.add(page - 1);
        continue;
      }

      const match = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);

      if (!match) {
        throw new Error("Invalid page range format.");
      }

      const start = Number(match[1]);
      const end = Number(match[2]);

      if (start < 1 || end > totalPages || start > end) {
        throw new Error("Please enter valid page ranges.");
      }

      for (let page = start; page <= end; page++) {
        selectedPages.add(page - 1);
      }
    }

    return Array.from(selectedPages).sort((a, b) => a - b);
  }

  async function splitPDF() {
    if (!file) {
      setMessage("Please upload a PDF first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const selectedPages = parseRanges(ranges, pageCount);

      if (selectedPages.length === 0) {
        throw new Error("Please enter pages to extract.");
      }

      const sourceBytes = await file.arrayBuffer();
      const sourcePDF = await PDFDocument.load(sourceBytes);
      const outputPDF = await PDFDocument.create();

      const copiedPages = await outputPDF.copyPages(
        sourcePDF,
        selectedPages
      );

      copiedPages.forEach((page) => outputPDF.addPage(page));

      const outputBytes = await outputPDF.save();

      const outputBuffer = new ArrayBuffer(outputBytes.byteLength);
      new Uint8Array(outputBuffer).set(outputBytes);

      const blob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "zero-plugger-split.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setMessage(
        `Successfully extracted ${selectedPages.length} page(s)!`
      );
    } catch (error) {
      console.error(error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to split this PDF."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          Free Online PDF Splitter
        </h1>

        <p className="mt-3 text-slate-400">
          Split PDF files online and extract selected pages into a new PDF
          document. Choose individual pages or multiple page ranges and
          download your extracted PDF for free.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <label className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-600 p-10 text-center hover:border-blue-500">
            <span className="text-lg font-semibold">
              Upload PDF File
            </span>

            <p className="mt-2 text-sm text-slate-400">
              Select one PDF document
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
            <div className="mt-6 rounded-xl bg-slate-800 p-4">
              <p className="break-all font-medium">{file.name}</p>
              <p className="mt-1 text-sm text-slate-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <p className="mt-1 text-sm text-blue-300">
                Total Pages: {pageCount}
              </p>
            </div>
          )}

          <div className="mt-6">
            <label className="mb-2 block font-medium">
              Pages to Extract
            </label>

            <input
              type="text"
              value={ranges}
              onChange={(event) => setRanges(event.target.value)}
              placeholder="Example: 1-3, 5, 8-10"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-4 text-white outline-none focus:border-blue-500"
            />

            <p className="mt-2 text-sm text-slate-400">
              Example: 1-3, 5, 8-10
            </p>
          </div>

          <button
            onClick={splitPDF}
            disabled={loading || !file}
            className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Splitting PDF..." : "Extract Pages"}
          </button>

          {message && (
            <p className="mt-4 text-center text-sm text-blue-300">
              {message}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your PDF is processed locally in your browser.
        </p>

        {/* SEO Content */}
        <section className="mt-16 space-y-10 text-slate-300">
          <div>
            <h2 className="text-2xl font-bold text-white">
              What Is a PDF Splitter?
            </h2>
            <p className="mt-3 leading-7">
              A PDF splitter is a tool that allows you to extract selected
              pages from a PDF document and save them as a separate PDF
              file. It is useful when you only need certain pages from a
              large document, report, book, or assignment. With Zero
              Plugger, you can select individual pages or page ranges and
              create a new PDF directly in your browser.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              How to Split a PDF Online
            </h2>
            <ol className="mt-3 list-inside list-decimal space-y-2 leading-7">
              <li>Upload your PDF document.</li>
              <li>Wait for the tool to read the total number of pages.</li>
              <li>Enter the pages or ranges you want to extract.</li>
              <li>Use commas to separate multiple pages or ranges.</li>
              <li>Click the Extract Pages button.</li>
              <li>Your new PDF file will be downloaded automatically.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              How to Select PDF Page Ranges
            </h2>
            <p className="mt-3 leading-7">
              You can enter individual page numbers or ranges in the page
              selection field. For example, enter 2 to extract only page
              two, 1-5 to extract pages one through five, or 1-3, 6, 8-10
              to combine multiple selections into one new PDF. The tool
              checks your selections against the document's total page
              count.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Features of Our Free PDF Splitter
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2 leading-7">
              <li>Extract individual pages from PDF documents.</li>
              <li>Select multiple page ranges at once.</li>
              <li>Combine selected pages into one new PDF.</li>
              <li>Automatically detect the total number of pages.</li>
              <li>Validate page numbers and range formats.</li>
              <li>Download the extracted PDF directly.</li>
              <li>Process PDF files locally in your browser.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Why Use an Online PDF Page Extractor?
            </h2>
            <p className="mt-3 leading-7">
              An online PDF page extractor saves time when you do not
              need an entire document. You can create a smaller PDF
              containing only the pages you need for sharing, studying,
              printing, or organizing documents. There is no need to
              manually recreate the selected pages.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <h3 className="font-semibold text-white">
                  1. Can I split a PDF for free?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. You can use Zero Plugger's PDF Splitter to extract
                  selected pages and create a new PDF without paying.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  2. Can I extract just one page from a PDF?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. Enter a single page number, such as 5, to extract
                  only that page into a new PDF document.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  3. Can I extract multiple page ranges?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. Separate page numbers and ranges with commas.
                  For example, 1-3, 5, 8-10 extracts all those pages
                  into one PDF.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  4. Can I split a PDF without installing software?
                </h3>
                <p className="mt-2 leading-7">
                  Yes. This tool works in your web browser, so you do
                  not need to install a separate PDF application.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  5. Does this tool upload my PDF to a server?
                </h3>
                <p className="mt-2 leading-7">
                  The PDF processing in this tool happens locally in
                  your browser. The selected document is not sent to
                  a conversion server by this tool.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  6. What happens if I enter an invalid page number?
                </h3>
                <p className="mt-2 leading-7">
                  The tool checks the selected pages against the PDF's
                  total page count and displays an error if a page
                  number or range is invalid.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Explore More Free PDF Tools
            </h2>
            <p className="mt-3 leading-7">
              Need more PDF utilities? Try our{" "}
              <a
                href="/tools/pdf-to-jpg"
                className="text-blue-400 hover:underline"
              >
                PDF to JPG Converter
              </a>
              {" "}to turn PDF pages into images, or use the{" "}
              <a
                href="/tools/pdf-compressor"
                className="text-blue-400 hover:underline"
              >
                PDF Compressor
              </a>
              {" "}to create a smaller PDF file.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
