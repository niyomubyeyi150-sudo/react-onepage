
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function LocalStorageDemo() {
  const [name, setName] = useLocalStorage("hooklab-name", "");

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-lg md:p-8">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Custom Hook 04
      </span>

      <h2 className="mt-2 text-2xl font-bold text-stone-900">
        useLocalStorage
      </h2>

      <p className="mt-2 text-sm text-stone-500">
        Save your name and keep it even after refreshing the page.
      </p>

      <label
        htmlFor="saved-name"
        className="mt-6 block text-sm font-semibold text-stone-700"
      >
        Your name
      </label>

      <input
        id="saved-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name..."
        className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
      />

      <div className="mt-6 rounded-2xl bg-amber-50 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
          Saved profile
        </p>

        <p className="mt-3 text-lg font-bold text-amber-950">
          {name.trim() || "No name saved yet"}
        </p>

        <p className="mt-2 text-sm text-amber-800">
          {name.trim()
            ? "Your name is stored in your browser."
            : "Enter your name to save it automatically."}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setName("")}
          className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
        >
          Clear saved name
        </button>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-xl bg-stone-400 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-700"
        >
          Refresh page
        </button>
      </div>

      <p className="mt-5 text-xs leading-6 text-stone-500">
        Try entering your name and refreshing the page. Your name should remain.
      </p>
    </section>
  );
}
