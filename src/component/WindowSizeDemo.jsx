
import { useWindowSize } from "../hooks/useWindowSize";

export default function WindowSizeDemo() {
  const { width, height } = useWindowSize();

  const screenType =
    width < 640
      ? "Mobile"
      : width < 1024
        ? "Tablet"
        : "Desktop";

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-lg md:p-8">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Custom Hook 05
      </span>

      <h2 className="mt-2 text-2xl font-bold text-stone-900">
        useWindowSize
      </h2>

      <p className="mt-2 text-sm text-stone-500">
        Resize your browser window and watch the dimensions update.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-stone-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Width
          </p>
          <p className="mt-3 text-3xl font-bold text-stone-900">
            {width}
            <span className="ml-1 text-sm font-medium text-stone-500">
              px
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-amber-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Height
          </p>
          <p className="mt-3 text-3xl font-bold text-amber-950">
            {height}
            <span className="ml-1 text-sm font-medium text-amber-800">
              px
            </span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 p-4">
        <div>
          <p className="text-xs text-stone-500">Detected screen type</p>
          <p className="mt-1 font-bold text-stone-900">{screenType}</p>
        </div>

        <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-900">
          Live dimensions
        </span>
      </div>

      <p className="mt-5 text-xs leading-6 text-stone-500">
        The resize event listener updates React state whenever your browser
        dimensions change.
      </p>
    </section>
  );
}
