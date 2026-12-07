
import {
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

import {
  Plus,
  Search,
  Trash2,
  FileText,
  Check,
  Wifi,
  WifiOff,
  Moon,
  Sun,
  Command,
  X,
  Clock3,
  Pencil,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";

import { useToggle } from "./hooks/useToggle";
import { useDebounce } from "./hooks/useDebounce";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useWindowSize } from "./hooks/useWindowSize";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import { useKeyPress } from "./hooks/useKeyPress";
import { useClickOutside } from "./hooks/useClickOutside";

function App() {
  // Persistent workspace information
  const [workspaceName, setWorkspaceName] = useLocalStorage(
    "hooklab-workspace-name",
    "My Workspace"
  );

  const [notes, setNotes] = useLocalStorage("hooklab-notes", []);

  // Application state
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [search, setSearch] = useState("");
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);

  // Custom Hooks
  const [focusMode, toggleFocusMode] = useToggle(false);
  const debouncedSearch = useDebounce(search, 400);
  const { width, height } = useWindowSize();
  const isOnline = useOnlineStatus();
  const escapePressed = useKeyPress("Escape");

  // Update browser tab title
  useDocumentTitle(`${workspaceName || "My Workspace"} | HookLab`);

  // Quick search popup reference
  const quickSearchRef = useRef(null);

  const closeQuickSearch = useCallback(() => {
    setQuickSearchOpen(false);
  }, []);

  useClickOutside(quickSearchRef, closeQuickSearch);

  // Close quick search using Escape
  useEffect(() => {
    if (escapePressed) {
      setQuickSearchOpen(false);
    }
  }, [escapePressed]);

  // Ctrl + K / Cmd + K opens quick search
  useEffect(() => {
    function handleShortcut(event) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setQuickSearchOpen(true);
      }
    }

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  // Find the currently selected note
  const activeNote = notes.find(
    (note) => note.id === activeNoteId
  );

  // Search notes after the debounce delay
  const filteredNotes = notes.filter((note) => {
    const query = debouncedSearch.trim().toLowerCase();

    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  // Create a note
  function createNote() {
    const newNote = {
      id: crypto.randomUUID(),
      title: "Untitled note",
      content: "",
      updatedAt: new Date().toISOString(),
    };

    setNotes((previousNotes) => [
      newNote,
      ...previousNotes,
    ]);

    setActiveNoteId(newNote.id);
  }

  // Edit the selected note
  function updateActiveNote(field, value) {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === activeNoteId
          ? {
              ...note,
              [field]: value,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );
  }

  // Delete a note
  function deleteNote(id) {
    setNotes((previousNotes) =>
      previousNotes.filter((note) => note.id !== id)
    );

    if (activeNoteId === id) {
      setActiveNoteId(null);
    }
  }

  // Select a note from quick search
  function selectQuickNote(id) {
    setActiveNoteId(id);
    setQuickSearchOpen(false);
  }

  const formattedDate = new Date().toLocaleDateString(
    "en",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        focusMode
          ? "bg-[#F0EDF6]"
          : "bg-[#F8F7FA]"
      }`}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#EAE7EF] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="flex items-center gap-3"
          >
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[#302C3C] text-xl font-black text-white">
              H
            </div>

            <div>
              <p className="text-lg font-black tracking-[0.12em] text-[#302C3C]">
                HOOKLAB
              </p>
              <p className="text-[10px] tracking-wide text-[#918B9D]">
                YOUR PERSONAL WORKSPACE
              </p>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <div
              className={`hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold sm:flex ${
                isOnline
                  ? "bg-[#EAF5EE] text-[#39764E]"
                  : "bg-[#FFF0EF] text-[#B45151]"
              }`}
            >
              {isOnline ? (
                <Wifi size={14} />
              ) : (
                <WifiOff size={14} />
              )}

              {isOnline ? "Online" : "Offline"}
            </div>

            <button
              type="button"
              onClick={() => setQuickSearchOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-[#EAE7EF] bg-white px-3 py-2.5 text-xs font-semibold text-[#777180] transition hover:border-[#B5A3E8]"
              aria-label="Open quick search"
            >
              <Search size={15} />
              <span className="hidden sm:inline">
                Quick search
              </span>
              <kbd className="hidden rounded-md bg-[#F3F1F6] px-2 py-1 text-[10px] sm:inline">
                Ctrl K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      <main
        id="home"
        className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12"
      >
        {/* Welcome section */}
        <section className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-[#9586B9]">
              <Sparkles size={15} />
              YOUR PERSONAL SPACE
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#302C3C] sm:text-4xl">
              Welcome to your workspace.
            </h1>

            <p className="mt-3 text-sm text-[#898391]">
              {formattedDate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleFocusMode}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                focusMode
                  ? "bg-[#B5A3E8] text-[#302C3C]"
                  : "border border-[#E6E1ED] bg-white text-[#625B70] hover:bg-[#F2EFF8]"
              }`}
            >
              {focusMode ? (
                <Sun size={17} />
              ) : (
                <Moon size={17} />
              )}

              {focusMode ? "Exit focus mode" : "Focus mode"}
            </button>

            <button
              type="button"
              onClick={createNote}
              className="flex items-center gap-2 rounded-xl bg-[#302CC] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#484153]"
            >
              <Plus size={17} />
              New note
            </button>
          </div>
        </section>

        {/* Workspace overview */}
        <section className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-2xl border border-[#EAE7EF] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#898391]">
                Total notes
              </p>
              <FileText size={19} className="text-[#9586B9]" />
            </div>

            <p className="mt-4 text-3xl font-bold text-[#302C3C]">
              {notes.length.toString().padStart(2, "0")}
            </p>

            <p className="mt-2 text-xs text-[#A09AA8]">
              Your saved thoughts and ideas
            </p>
          </article>

          <article className="rounded-2xl border border-[#EAE7EF] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#898391]">
                Workspace status
              </p>

              {isOnline ? (
                <Wifi size={19} className="text-[#57916B]" />
              ) : (
                <WifiOff size={19} className="text-[#B45151]" />
              )}
            </div>

            <p className="mt-4 text-2xl font-bold text-[#302C3C]">
              {isOnline ? "Connected" : "Offline"}
            </p>

            <p className="mt-2 text-xs text-[#A09AA8]">
              Your browser connection status
            </p>
          </article>

          <article className="rounded-2xl border border-[#EAE7EF] bg-white p-5 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#898391]">
                Screen dimensions
              </p>

              <LayoutDashboard
                size={19}
                className="text-[#9586B9]"
              />
            </div>

            <p className="mt-4 text-2xl font-bold text-[#302C3C]">
              {width} × {height}
            </p>

            <p className="mt-2 text-xs text-[#A09AA8]">
              Live browser window size in pixels
            </p>
          </article>
        </section>

        {/* Workspace name */}
        <section className="mt-9 rounded-2xl border border-[#EAE7EF] bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9586B9]">
                Workspace settings
              </p>

              <h2 className="mt-2 text-lg font-bold text-[#302C3C]">
                Personalize your space
              </h2>

              <p className="mt-1 text-xs text-[#918B9D]">
                Your workspace name is saved automatically.
              </p>
            </div>

            <input
              type="text"
              value={workspaceName}
              onChange={(event) =>
                setWorkspaceName(event.target.value)
              }
              placeholder="Name your workspace"
              aria-label="Workspace name"
              className="w-full rounded-xl border border-[#EAE7EF] bg-[#FAF9FC] px-4 py-3 text-sm outline-none transition focus:border-[#A995D8] sm:max-w-xs"
            />
          </div>
        </section>

        {/* Notes workspace */}
        <section id="notes" className="mt-10">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9586B9]">
                YOUR IDEAS
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#302C3C]">
                Notes workspace
              </h2>

              <p className="mt-2 text-sm text-[#898391]">
                Capture your thoughts, organize ideas, and keep moving.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A09AA8]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search notes..."
                aria-label="Search notes"
                className="w-full rounded-xl border border-[#EAE7EF] bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#A995D8]"
              />
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[320px_1fr]">
            {/* Notes list */}
            <aside className="rounded-2xl border border-[#EAE7EF] bg-white p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-bold text-[#393642]">
                  All notes
                </p>

                <span className="rounded-full bg-[#F2EFF8] px-3 py-1 text-xs font-semibold text-[#8271B5]">
                  {filteredNotes.length}
                </span>
              </div>

              <div className="space-y-2">
                {filteredNotes.length > 0 ? (
                  filteredNotes.map((note) => (
                    <div
                      key={note.id}
                      className={`group flex items-center gap-2 rounded-xl border p-3 transition ${
                        activeNoteId === note.id
                          ? "border-[#B5A3E8] bg-[#F7F4FC]"
                          : "border-transparent bg-[#FAF9FC] hover:border-[#EAE7EF]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveNoteId(note.id)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-sm font-semibold text-[#393642]">
                          {note.title || "Untitled note"}
                        </p>

                        <p className="mt-1 truncate text-xs text-[#9993A1]">
                          {note.content || "No content yet"}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteNote(note.id)}
                        aria-label={`Delete ${note.title || "note"}`}
                        className="rounded-lg p-2 text-[#B5AAB8] opacity-100 transition hover:bg-[#FFF0F0] hover:text-[#B45151] sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl bg-[#FAF9FC] px-4 py-8 text-center">
                    <FileText
                      size={25}
                      className="mx-auto text-[#B5A3E8]"
                    />

                    <p className="mt-3 text-sm font-semibold text-[#625B70]">
                      No notes found
                    </p>

                    <p className="mt-1 text-xs text-[#9993A1]">
                      Create a note or try another search.
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={createNote}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#CFC6DF] py-3 text-sm font-semibold text-[#8271B5] transition hover:bg-[#F7F4FC]"
              >
                <Plus size={16} />
                Add another note
              </button>
            </aside>

            {/* Note editor */}
            <div className="min-h-[430px] rounded-2xl border border-[#EAE7EF] bg-white p-5 sm:p-8">
              {activeNote ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0EDF3] pb-5">
                    <div className="flex items-center gap-2">
                      <Pencil
                        size={16}
                        className="text-[#9586B9]"
                      />

                      <span className="text-sm font-semibold text-[#625B70]">
                        Editing note
                      </span>
                    </div>

                    <span className="flex items-center gap-1.5 text-xs text-[#57916B]">
                      <Check size={14} />
                      Auto-save enabled
                    </span>
                  </div>

                  <input
                    type="text"
                    value={activeNote.title}
                    onChange={(event) =>
                      updateActiveNote("title", event.target.value)
                    }
                    placeholder="Give your note a title..."
                    aria-label="Note title"
                    className="mt-7 w-full border-0 bg-transparent text-2xl font-bold text-[#302C3C] outline-none placeholder:text-[#C4BFCC]"
                  />

                  <textarea
                    value={activeNote.content}
                    onChange={(event) =>
                      updateActiveNote("content", event.target.value)
                    }
                    placeholder="Start writing your ideas here..."
                    aria-label="Note content"
                    className="mt-5 min-h-[260px] w-full resize-y border-0 bg-transparent text-sm leading-8 text-[#625D6A] outline-none placeholder:text-[#B7B1BE]"
                  />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDF3] pt-4">
                    <p className="text-xs text-[#A09AA8]">
                      Last edited{" "}
                      {new Date(activeNote.updatedAt).toLocaleString()}
                    </p>

                    <button
                      type="button"
                      onClick={() => deleteNote(activeNote.id)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#B45151] transition hover:bg-[#FFF0F0]"
                    >
                      <Trash2 size={14} />
                      Delete note
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-[#F2EFF8] text-[#9586B9]">
                    <FileText size={28} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#393642]">
                    Your ideas start here
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#9993A1]">
                    Choose a note from the list or create a new one to start
                    writing.
                  </p>

                  <button
                    type="button"
                    onClick={createNote}
                    className="mt-6 rounded-xl bg-[#00000] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#484153]"
                  >
                    <Plus size={15} className="mr-2 inline" />
                    Create your first note
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Focus mode information */}
        {focusMode && (
          <section className="mt-8 rounded-2xl border border-[#DCD2F0] bg-[#F0EAFB] p-5">
            <div className="flex items-center gap-3">
              <Moon size={20} className="text-[#8271B5]" />

              <div>
                <h3 className="font-bold text-[#484153]">
                  Focus mode is active
                </h3>

                <p className="mt-1 text-sm text-[#777080]">
                  Your workspace is in distraction-free mode. Keep your
                  attention on what matters.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 border-t border-[#EAE7EF] py-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-black tracking-[0.12em] text-[#393642]">
                HOOKLAB
              </p>

              <p className="mt-1 text-xs text-[#9993A1]">
                A calmer space for your thoughts and ideas.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#9993A1]">
              <Clock3 size={14} />
              Screen: {width}px wide
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-[#AAA4B0]">
            Built with React, custom Hooks, and Tailwind CSS.
          </p>
        </footer>
      </main>

      {/* Quick search popup */}
      {quickSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#25232D]/40 px-4 pt-[15vh] backdrop-blur-sm">
          <div
            ref={quickSearchRef}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#EAE7EF] bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#F0EDF3] p-4">
              <Search
                size={19}
                className="shrink-0 text-[#9586B9]"
              />

              <input
                autoFocus
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Find a note..."
                aria-label="Quick search notes"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"
              />

              <button
                type="button"
                onClick={closeQuickSearch}
                aria-label="Close quick search"
                className="rounded-lg p-2 text-[#9993A1] hover:bg-[#F3F1F6]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[350px] overflow-y-auto p-3">
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#A09AA8]">
                Search results
              </p>

              {filteredNotes.length > 0 ? (
                filteredNotes.map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => selectQuickNote(note.id)}
                    className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-[#F7F4FC]"
                  >
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#F2EFF8] text-[#9586B9]">
                      <FileText size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#393642]">
                        {note.title || "Untitled note"}
                      </p>

                      <p className="truncate text-xs text-[#9993A1]">
                        {note.content || "No content yet"}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="px-3 py-8 text-center text-sm text-[#9993A1]">
                  No matching notes.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#F0EDF3] px-4 py-3 text-[10px] text-[#9993A1]">
              <span>Choose a note to open it</span>
              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
