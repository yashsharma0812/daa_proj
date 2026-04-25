import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ComparisonTable } from "../components/ComparisonTable.jsx";
import { RuntimeChart } from "../components/Charts.jsx";
import { Metric, Panel } from "../components/Panel.jsx";
import { api } from "../lib/api.js";

export function StoragePage({ sample, onResult }) {
  const [files, setFiles] = useState(sample.files);
  const [capacity, setCapacity] = useState(sample.capacity);
  const [result, setResult] = useState(null);

  async function run() {
    const data = await api.storage({ files, capacity: Number(capacity) });
    setResult(data);
    onResult(data);
  }

  function update(index, key, value) {
    setFiles((items) => items.map((item, i) => (i === index ? { ...item, [key]: key === "name" ? value : Number(value) } : item)));
  }

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
      <Panel
        title="Storage Inputs"
        actions={
          <button className="rounded-md bg-ink p-2 text-white dark:bg-mint dark:text-slate-950" onClick={() => setFiles([...files, { name: "new-file.bin", size: 10, value: 20 }])} title="Add file">
            <Plus size={18} />
          </button>
        }
      >
        <label className="text-sm font-semibold">Storage capacity: {capacity} GB</label>
        <input className="mt-2 w-full accent-coral" type="range" min="10" max="150" value={capacity} onChange={(event) => setCapacity(event.target.value)} />
        <div className="mt-4 space-y-3">
          {files.map((file, index) => (
            <div key={index} className="grid min-w-0 grid-cols-[minmax(0,1fr)_70px_70px_36px] gap-2">
              <input className="rounded-md border border-slate-200 bg-transparent px-2 py-2 text-sm dark:border-slate-700" value={file.name} onChange={(event) => update(index, "name", event.target.value)} />
              <input className="rounded-md border border-slate-200 bg-transparent px-2 py-2 text-sm dark:border-slate-700" type="number" value={file.size} onChange={(event) => update(index, "size", event.target.value)} />
              <input className="rounded-md border border-slate-200 bg-transparent px-2 py-2 text-sm dark:border-slate-700" type="number" value={file.value} onChange={(event) => update(index, "value", event.target.value)} />
              <button className="rounded-md border border-slate-200 p-2 dark:border-slate-700" onClick={() => setFiles(files.filter((_, i) => i !== index))} title="Remove file">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <button className="mt-4 w-full rounded-md bg-coral px-4 py-2 font-bold text-white" onClick={run}>Compare Algorithms</button>
      </Panel>
      <div className="min-w-0 space-y-5">
        {result && (
          <>
            <div className="grid min-w-0 gap-3 md:grid-cols-3">
              <Metric label="Best Strategy" value={result.best_algorithm} accent />
              <Metric label="Optimal Value" value={Math.max(...result.results.map((row) => row.total_value))} />
              <Metric label="Capacity" value={`${capacity} GB`} />
            </div>
            <Panel title="Comparison Table">
              <ComparisonTable rows={result.results} complexities={result.complexities} qualityKey="total_value" />
            </Panel>
            <Panel title="Execution Chart">
              <RuntimeChart data={result.results} />
            </Panel>
          </>
        )}
      </div>
    </div>
  );
}
