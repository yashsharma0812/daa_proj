import { Boxes, Cable, FileSearch, Moon, PackageCheck, Scissors, Sun } from "lucide-react";

const nav = [
  { id: "dashboard", label: "Dashboard", icon: Boxes },
  { id: "storage", label: "Storage", icon: PackageCheck },
  { id: "network", label: "Network", icon: Cable },
  { id: "search", label: "Search", icon: FileSearch },
  { id: "compression", label: "Compression", icon: Scissors },
];

export function Layout({ active, setActive, dark, setDark, children }) {
  return (
    <div className={`min-h-screen overflow-x-hidden ${dark ? "dark bg-[#101722] text-slate-100" : "bg-cloud text-ink"}`}>
      <div className="grid min-h-screen min-w-0 grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-b border-slate-200/70 bg-white/80 px-4 py-4 backdrop-blur dark:border-slate-700 dark:bg-slate-950/70 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between lg:block">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">DAA Lab</p>
              <h1 className="mt-1 text-xl font-bold">Cloud File Manager</h1>
            </div>
            <button
              className="rounded-md border border-slate-200 p-2 transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              onClick={() => setDark((value) => !value)}
              title="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <nav className="mt-5 flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {nav.map((item) => {
              const Icon = item.icon;
              const selected = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={`flex min-w-fit items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-semibold transition ${
                    selected
                      ? "bg-ink text-white dark:bg-mint dark:text-slate-950"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>
        <main className="grid-bg min-w-0 overflow-x-hidden p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
