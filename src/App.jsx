
import ToggleDemo from "./component/ToggleDemo";
import DebounceDemo from "./component/DebounceDemo";
import DocumentTitleDemo from "./component/DocumentTitleDemo";

const navigation = [
  { id: "overview", label: "Overview", number: "01" },
  { id: "foundations", label: "Foundations", number: "02" },
  { id: "part-b", label: "State & Effects", number: "03" },
  { id: "part-c", label: "Browser APIs", number: "04" },
  { id: "part-d", label: "Event Handling", number: "05" },
  { id: "part-e", label: "Quality Check", number: "06" },
  { id: "part-f", label: "Knowledge Check", number: "07" },
];

const foundations = [
  {
    title: "Component",
    description:
      "A JavaScript function that returns JSX to display part of a user interface.",
  },
  {
    title: "Plain function",
    description:
      "A reusable JavaScript function that performs a task and returns a value.",
  },
  {
    title: "Custom Hook",
    description:
      "A reusable function starting with use that can share React stateful logic.",
  },
];

const upcomingHooks = [
  {
    name: "useLocalStorage",
    description: "Save information across page refreshes.",
    number: "01",
  },
  {
    name: "useWindowSize",
    description: "Track the browser window dimensions.",
    number: "02",
  },
  {
    name: "useOnlineStatus",
    description: "Detect online and offline status.",
    number: "03",
  },
];

const eventHooks = [
  {
    name: "useKeyPress",
    description: "Detect when a keyboard key is pressed or released.",
  },
  {
    name: "useClickOutside",
    description: "Detect clicks outside a selected element.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8271B5]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#292731]">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#777580]">
          {description}
        </p>
      )}
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#292731] md:flex">
      {/* Sidebar */}
      <aside className="flex w-full shrink-0 flex-col bg-[#25232D] px-5 py-6 text-white md:fixed md:inset-y-0 md:left-0 md:w-[260px]">
        <a href="#overview" className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#B5A3E8] text-xl font-black text-[#25232D]">
            H
          </div>
          <div>
            <p className="text-lg font-bold tracking-[0.12em]">HOOKLAB</p>
            <p className="text-xs text-[#AAA7B5]">React Learning Studio</p>
          </div>
        </a>

        <div className="mt-10">
          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#898694]">
            Workspace
          </p>

          <nav className="grid grid-cols-2 gap-1 md:grid-cols-1">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#D2CFD9] transition hover:bg-white/10 hover:text-white"
              >
                <span className="shrink-0 text-[11px] font-semibold text-[#B5A3E8]">
                  {item.number}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-auto hidden rounded-2xl border border-white/10 bg-white/5 p-4 md:block">
          <p className="text-sm font-semibold">Learning goal</p>
          <p className="mt-2 text-xs leading-6 text-[#AAA7B5]">
            Build reusable Hooks and understand how React manages stateful logic.
          </p>
        </div>

        <p className="mt-6 hidden text-[11px] text-[#898694] md:block">
          React + Vite + Tailwind CSS
        </p>
      </aside>

      {/* Main area */}
      <main className="min-w-0 flex-1 md:ml-[260px]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          {/* Page header */}
          <header
            id="overview"
            className="flex flex-col justify-between gap-5 border-b border-[#E8E5DF] pb-7 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8271B5]">
                Your React workspace
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Hooks Toolkit
              </h1>
              <p className="mt-2 text-sm text-[#777580]">
                Learn by building. Understand by experimenting.
              </p>
            </div>

            <div className="w-fit rounded-xl border border-[#E8E5DF] bg-white px-5 py-3">
              <p className="text-xs text-[#777580]">Workshop duration</p>
              <p className="mt-1 text-lg font-bold">90 minutes</p>
            </div>
          </header>

          {/* Welcome */}
          <section className="mt-8 rounded-3xl bg-[#302C3C] p-7 text-white sm:p-9 lg:p-10">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-wider text-[#D1C5F4]">
                PRACTICAL REACT WORKSHOP
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Build your own collection of reusable Hooks.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#D0CDD7]">
                Explore eight custom Hooks, interact with live examples, and
                understand how React manages reusable stateful logic.
              </p>

              <a
                href="#part-b"
                className="mt-6 inline-flex rounded-xl bg-[#B5A3E8] px-5 py-3 text-sm font-bold text-[#25232D] transition hover:bg-[#C8BAF2]"
              >
                Explore demonstrations
                <span className="ml-2">→</span>
              </a>
            </div>
          </section>

          {/* Summary cards */}
          <section className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
            {[
              ["08", "Total Hooks", "Workshop target"],
              ["03", "Part B", "Implemented"],
              ["03", "Part C", "Next to build"],
              ["02", "Part D", "Coming next"],
            ].map(([value, label, detail]) => (
              <article
                key={label}
                className="min-w-0 rounded-2xl border border-[#E8E5DF] bg-white p-5"
              >
                <p className="text-3xl font-bold">{value}</p>
                <p className="mt-2 text-sm font-semibold">{label}</p>
                <p className="mt-1 text-xs text-[#8271B5]">{detail}</p>
              </article>
            ))}
          </section>

          {/* Foundations */}
          <section id="foundations" className="mt-14 scroll-mt-8">
            <SectionHeading
              eyebrow="Part A · Foundations"
              title="Understand the basics"
              description="Learn the difference between the building blocks of React."
            />

            <div className="grid gap-4 md:grid-cols-3">
              {foundations.map((item, index) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E8E5DF] bg-white p-6"
                >
                  <span className="text-xs font-bold text-[#8271B5]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#777580]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Part B */}
          <section id="part-b" className="mt-14 scroll-mt-8">
            <SectionHeading
              eyebrow="Part B · State and Effects"
              title="Your first three Hooks"
              description="Interact with each demonstration and observe how its value changes."
            />

            <div className="space-y-6">
              <ToggleDemo />
              <DebounceDemo />
              <DocumentTitleDemo />
            </div>
          </section>

          {/* Part C */}
          <section id="part-c" className="mt-14 scroll-mt-8">
            <SectionHeading
              eyebrow="Part C · Browser APIs"
              title="Work with the browser"
              description="Explore persistent storage, window dimensions, and connectivity."
            />

            <div className="grid gap-4 md:grid-cols-3">
              {upcomingHooks.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-dashed border-[#C9C2D8] bg-white p-6"
                >
                  <span className="text-xs font-bold text-[#8271B5]">
                    HOOK {item.number}
                  </span>
                  <h3 className="mt-4 font-bold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#777580]">
                    {item.description}
                  </p>
                  <p className="mt-5 text-xs font-semibold text-[#9A91AC]">
                    Ready to implement
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Part D */}
          <section id="part-d" className="mt-14 scroll-mt-8">
            <SectionHeading
              eyebrow="Part D · Event Handling"
              title="Respond to user actions"
            />

            <div className="grid gap-4 md:grid-cols-2">
              {eventHooks.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-dashed border-[#C9C2D8] bg-white p-6"
                >
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#777580]">
                    {item.description}
                  </p>
                  <p className="mt-5 text-xs font-semibold text-[#9A91AC]">
                    Ready to implement
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Part E */}
          <section id="part-e" className="mt-14 scroll-mt-8">
            <SectionHeading
              eyebrow="Part E · Quality"
              title="Final quality checks"
              description="Review the important details before presenting your work."
            />

            <div className="rounded-2xl border border-[#E8E5DF] bg-white p-6">
              <ul className="grid gap-4 text-sm text-[#666470] sm:grid-cols-2">
                {[
                  "Correct Hook naming conventions",
                  "Correct dependency arrays",
                  "Event listeners and timers cleaned up",
                  "No console warnings or errors",
                  "Responsive mobile layout",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="size-2 shrink-0 rounded-full bg-[#A995D8]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Part F */}
          <section id="part-f" className="mt-14 scroll-mt-8">
            <SectionHeading
              eyebrow="Part F · Knowledge Check"
              title="Explain what you built"
              description="Prepare to explain one Hook to your partner."
            />

            <div className="rounded-2xl bg-[#302C3C] p-7 text-white">
              <h3 className="text-lg font-bold">Can you explain your Hook?</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#D0CDD7]">
                Describe its inputs, return value, state, Effect, and cleanup
                behavior where applicable.
              </p>
            </div>
          </section>

          <footer className="mt-16 border-t border-[#E8E5DF] py-7 text-center text-xs text-[#898694]">
            HOOKLAB · React Learning Studio
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
