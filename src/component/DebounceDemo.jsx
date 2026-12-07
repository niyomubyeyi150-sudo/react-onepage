
import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function DebounceDemo() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 600);

  const isWaiting = search !== debouncedSearch;

  return (
    <section className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-lg md:p-8">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Custom Hook 02
      </span>

      <h2 className="mt-2 text-2xl font-bold text-stone-900">
        useDebounce
      </h2>

      <p className="mt-2 text-sm text-stone-500">
        Type something and watch the delayed value update.
      </p>

      <label
        htmlFor="debounce-search"
        className="mt-6 block text-sm font-semibold text-stone-700"
      >
        Search input
      </label>

      <input
        id="debounce-search"
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Try typing React Hooks..."
        className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
      />

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-stone-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Live value
          </p>
          <p className="mt-3 break-words font-semibold text-stone-900">
            {search || "Start typing..."}
          </p>
        </div>

        <div className="rounded-2xl bg-amber-50 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Debounced value
            </p>
            <span className="text-xs font-bold text-amber-800">
              {isWaiting ? "Waiting..." : "Updated"}
            </span>
          </div>

          <p className="mt-3 break-words font-semibold text-amber-950">
            {debouncedSearch || "Waiting for input..."}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm text-stone-500">
        The delayed value updates 600 milliseconds after you stop typing.
      </p>

      <button
        type="button"
        onClick={() => setSearch("")}
        className="mt-4 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100"
      >
        Clear input
      </button>
    </section>
  );
}
