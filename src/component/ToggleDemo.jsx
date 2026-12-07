
import { useState } from "react";
import { useToggle } from "../hooks/useToggle";

export default function ToggleDemo() {
  const [isVisible, toggleVisibility] = useToggle(false);
  const [clickCount, setClickCount] = useState(0);

  function handleToggle() {
    toggleVisibility();
    setClickCount((previous) => previous + 1);
  }

  function handleReset() {
    if (isVisible) {
      toggleVisibility();
    }

    setClickCount(0);
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-lg">

      {/* Card heading */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 bg-stone-50 px-6 py-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
            Custom Hook 01
          </span>

          <h2 className="mt-1 text-2xl font-bold text-stone-900">
            useToggle
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            Control a boolean value with one simple function.
          </p>
        </div>

        <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-800">
          Interactive Lab
        </span>
      </div>

      <div className="grid gap-8 p-6 md:grid-cols-2 md:p-8">

        {/* Left side: Toggle interaction */}
        <div>
          <p className="text-sm font-semibold text-stone-500">
            TRY IT YOURSELF
          </p>

          <div className="mt-5 rounded-2xl bg-stone-50 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-stone-900">
                  Visibility control
                </p>

                <p className="mt-1 text-sm text-stone-500">
                  Click the switch to change its state.
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isVisible
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-stone-200 text-stone-600"
                }`}
              >
                {isVisible ? "ON" : "OFF"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggle}
              aria-label="Toggle message visibility"
              aria-pressed={isVisible}
              className={`mt-7 flex h-12 w-24 items-center rounded-full p-1 transition-colors duration-300 ${
                isVisible ? "bg-emerald-600" : "bg-stone-300"
              }`}
            >
              <span
                className={`h-10 w-10 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  isVisible ? "translate-x-12" : "translate-x-0"
                }`}
              />
            </button>

            <p className="mt-3 text-xs text-stone-500">
              {isVisible ? "Switch is active" : "Switch is inactive"}
            </p>
          </div>

          {/* Conditional message */}
          <div
            className={`mt-5 overflow-hidden rounded-2xl transition-all duration-300 ${
              isVisible
                ? "max-h-48 bg-amber-50 p-5 opacity-100"
                : "max-h-0 p-0 opacity-0"
            }`}
            aria-hidden={!isVisible}
          >
            <p className="text-sm font-bold text-amber-900">
              Great! You revealed the hidden message.
            </p>

            <p className="mt-2 text-sm leading-relaxed text-amber-800">
              React updated the interface because the Hook's state changed
              from false to true.
            </p>
          </div>
        </div>

        {/* Right side: Learning information */}
        <div>
          <p className="text-sm font-semibold text-stone-500">
            YOUR ACTIVITY
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-stone-50 p-5">
              <p className="text-xs text-stone-500">
                Current value
              </p>

              <p className="mt-2 text-3xl font-bold text-stone-900">
                {String(isVisible)}
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-5">
              <p className="text-xs text-stone-500">
                Switch actions
              </p>

              <p className="mt-2 text-3xl font-bold text-stone-900">
                {clickCount}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-stone-200 p-5">
            <p className="font-bold text-stone-900">
              What happens behind the scenes?
            </p>

            <div className="mt-4 space-y-3 text-sm text-stone-600">
              <p>
                <span className="font-semibold text-stone-900">
                  1.
                </span>{" "}
                useState stores the boolean value.
              </p>

              <p>
                <span className="font-semibold text-stone-900">
                  2.
                </span>{" "}
                toggle() changes true to false or false to true.
              </p>

              <p>
                <span className="font-semibold text-stone-900">
                  3.
                </span>{" "}
                React re-renders the component with the new value.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="mt-5 w-full rounded-xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
          >
            Reset demonstration
          </button>
        </div>
      </div>
    </section>
  );
}
