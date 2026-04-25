import { motion } from "framer-motion";
import { Cable, FileSearch, PackageCheck, Scissors } from "lucide-react";
import { Metric, Panel } from "../components/Panel.jsx";
import { RuntimeChart } from "../components/Charts.jsx";

const modules = [
  { id: "storage", title: "Storage Optimization", icon: PackageCheck, detail: "Greedy, DP, Branch & Bound" },
  { id: "network", title: "Network Design", icon: Cable, detail: "Kruskal and Prim MST" },
  { id: "search", title: "File Search", icon: FileSearch, detail: "Naive and Rabin-Karp" },
  { id: "compression", title: "Compression", icon: Scissors, detail: "Huffman coding" },
];

export function Dashboard({ setActive, latest }) {
  const chartData = Object.entries(latest)
    .flatMap(([, value]) => value?.results || [])
    .slice(0, 8);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">Algorithmic Paradigms</p>
        <h2 className="mt-2 text-3xl font-bold">Cloud storage simulation dashboard</h2>
        <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">
          Compare design strategies by execution time, complexity, and solution quality across practical cloud file management tasks.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {modules.map((module, index) => {
          const Icon = module.icon;
          return (
            <motion.button
              key={module.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActive(module.id)}
              className="rounded-md border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-mint dark:border-slate-700 dark:bg-slate-900"
            >
              <Icon className="text-coral" size={24} />
              <h3 className="mt-3 font-bold">{module.title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{module.detail}</p>
            </motion.button>
          );
        })}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Panel title="Evaluation Focus">
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric label="Paradigms" value="7" accent />
            <Metric label="Modules" value="4" />
            <Metric label="API Style" value="REST" />
            <Metric label="Visuals" value="Graphs + Tables" />
          </div>
        </Panel>
        <Panel title="Latest Runtime Comparison">
          {chartData.length ? <RuntimeChart data={chartData} /> : <p className="text-sm text-slate-500">Run any module to populate the comparison chart.</p>}
        </Panel>
      </div>
    </div>
  );
}
