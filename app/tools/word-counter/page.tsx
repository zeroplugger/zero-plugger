
"use client";

import { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;

  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter((s) => s.trim()).length
    : 0;

  const paragraphs = text.trim()
    ? text.split(/\n+/).filter((p) => p.trim()).length
    : 0;

  const readingTime = Math.ceil(words / 200);

  function copyText() {
    navigator.clipboard.writeText(text);
  }

  function downloadText() {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zero-plugger-text.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  const faqs = [
    {
      question: "What is a word counter?",
      answer:
        "A word counter is an online tool that counts the number of words in a text. It can also calculate characters, sentences, paragraphs and estimated reading time.",
    },
    {
      question: "How do I count words online?",
      answer:
        "Simply type your text or paste it into the text box above. Zero Plugger automatically counts your words and displays the results instantly.",
    },
    {
      question: "Can I count characters without spaces?",
      answer:
        "Yes. Our word counter displays both the total character count and the character count without spaces.",
    },
    {
      question: "How is reading time calculated?",
      answer:
        "Estimated reading time is calculated using an average reading speed of 200 words per minute. Actual reading speed may vary.",
    },
    {
      question: "Is this word counter free?",
      answer:
        "Yes. Zero Plugger's online word counter is free to use. You can count words, characters, sentences and paragraphs without creating an account.",
    },
    {
      question: "Can I download my text?",
      answer:
        "Yes. Use the Download TXT button to save your written text as a plain text file on your device.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          Free Online Word Counter
        </h1>

        <p className="mt-3 text-slate-400">
          Count words, characters, sentences and paragraphs instantly
          with our free online word counter.
        </p>

        {/* Word Counter Tool */}
        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing or paste your text here..."
            aria-label="Enter text to count words and characters"
            className="min-h-64 w-full resize-y rounded-xl border border-slate-700 bg-slate-800 p-5 text-white outline-none focus:border-blue-500"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={copyText}
              disabled={!text}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-40"
            >
              Copy Text
            </button>

            <button
              onClick={downloadText}
              disabled={!text}
              className="rounded-lg bg-purple-600 px-5 py-3 font-semibold hover:bg-purple-500 disabled:opacity-40"
            >
              Download TXT
            </button>

            <button
              onClick={() => setText("")}
              disabled={!text}
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-500 disabled:opacity-40"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            ["Words", words],
            ["Characters", characters],
            ["Without Spaces", charactersNoSpaces],
            ["Sentences", sentences],
            ["Paragraphs", paragraphs],
            ["Reading Time", `${readingTime} min`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-6"
            >
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-3 text-3xl font-bold text-blue-400">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* SEO Content */}
        <section className="mt-16 space-y-10">
          <div>
            <h2 className="text-2xl font-bold">
              What Is a Word Counter?
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              A word counter is a useful online tool that helps you
              calculate the number of words in your text. Whether you
              are writing an essay, article, blog post, email or social
              media caption, knowing your word count can help you
              organize and improve your writing.
            </p>
            <p className="mt-3 leading-7 text-slate-300">
              Zero Plugger's free word counter automatically counts
              words, characters, sentences and paragraphs as you type
              or paste your text. It also estimates reading time so
              you can understand how long your content may take to read.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              How to Use Our Free Word Counter
            </h2>
            <ol className="mt-4 list-inside list-decimal space-y-3 leading-7 text-slate-300">
              <li>Open the word counter text box above.</li>
              <li>Type your content or paste existing text.</li>
              <li>View your word and character counts instantly.</li>
              <li>Check sentences, paragraphs and estimated reading time.</li>
              <li>Copy your text or download it as a TXT file.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Features of Zero Plugger Word Counter
            </h2>
            <ul className="mt-4 list-inside list-disc space-y-3 leading-7 text-slate-300">
              <li>
                <strong className="text-white">Word Count:</strong>{" "}
                Instantly calculate the total number of words.
              </li>
              <li>
                <strong className="text-white">Character Count:</strong>{" "}
                Count all characters, including spaces.
              </li>
              <li>
                <strong className="text-white">Characters Without Spaces:</strong>{" "}
                See the character count excluding whitespace.
              </li>
              <li>
                <strong className="text-white">Sentence Count:</strong>{" "}
                Get an estimated count of sentences.
              </li>
              <li>
                <strong className="text-white">Paragraph Count:</strong>{" "}
                Count paragraphs in your text.
              </li>
              <li>
                <strong className="text-white">Reading Time:</strong>{" "}
                Estimate reading time at 200 words per minute.
              </li>
              <li>
                <strong className="text-white">Copy and Download:</strong>{" "}
                Copy your text or save it as a TXT file.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Who Can Use a Word Counter?
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              Students can use a word counter to check essay and
              assignment limits. Bloggers and writers can track article
              length, while professionals can check emails, reports and
              documents. It is also useful for creating social media
              posts that need to fit specific length requirements.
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
                  className="rounded-xl border border-slate-700 bg-slate-900 p-5"
                >
                  <h3 className="font-semibold text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Tools */}
        <section className="mt-12 border-t border-slate-800 pt-8">
          <h2 className="text-2xl font-bold">
            Explore More Free Text Tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-4">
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
      </div>
    </main>
  );
}
