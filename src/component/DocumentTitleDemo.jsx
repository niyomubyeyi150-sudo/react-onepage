
import { useState } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function DocumentTitleDemo() {
  const [name, setName] = useState("");

  const pageTitle = name.trim()
    ? `Hello ${name.trim()} | Hooks Toolkit`
    : "Hooks Toolkit | React Practice";

  useDocumentTitle(pageTitle);

  return (
    <section className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-lg md:p-8">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Custom Hook 03
      </span>

      <h2 className="mt-2 text-2xl font-bold text-stone-900">
        useDocumentTitle
      </h2>

      <p className="mt-2 text-sm text-stone-500">
        Change your browser tab title by entering your name.
      </p>

      <label
        htmlFor="document-name"
        className="mt-6 block text-sm font-semibold text-stone-700"
      >
        Your name
      </label>

      <input
        id="document-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name..."
        className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
      />

      <div className="mt-6 overflow-hidden rounded-2xl bg-stone-900 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
          Browser tab preview
        </p>

        <div className="mt-4 rounded-t-xl bg-white px-4 py-3 text-sm font-semibold text-stone-800">
          <span className="mr-2 text-amber-700">●</span>
          {pageTitle}
        </div>

        <p className="mt-4 text-sm text-stone-300">
          Check your actual browser tab to see the title change.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setName("")}
        className="mt-4 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100"
      >
        Reset title
      </button>
    </section>
  );
}
