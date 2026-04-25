import { useState } from "react";
import { ComparisonTable } from "../components/ComparisonTable.jsx";
import { RuntimeChart } from "../components/Charts.jsx";
import { Metric, Panel } from "../components/Panel.jsx";
import { api } from "../lib/api.js";

export function SearchPage({ sample, onResult }) {
  const [text, setText] = useState(sample.text);
  const [pattern, setPattern] = useState(sample.pattern);
  const [result, setResult] = useState(null);

  async function run() {
    const data = await api.search({ text, pattern });
    setResult(data);
    onResult(data);
  }

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
      <Panel title="Search Inputs">
        <label className="text-sm font-semibold">Pattern</label>
        <input className="mt-2 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 dark:border-slate-700" value={pattern} onChange={(event) => setPattern(event.target.value)} />
        <label className="mt-4 block text-sm font-semibold">Text or file list</label>
        <textarea className="mt-2 min-h-64 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" value={text} onChange={(event) => setText(event.target.value)} />
        <button className="mt-4 w-full rounded-md bg-coral px-4 py-2 font-bold text-white" onClick={run}>Search Pattern</button>
      </Panel>
      <div className="min-w-0 space-y-5">
        {result && (
          <>
            <div className="grid min-w-0 gap-3 md:grid-cols-3">
              <Metric label="Best Runtime" value={result.best_algorithm} accent />
              <Metric label="Matches" value={result.results[0].match_count} />
              <Metric label="Pattern Length" value={pattern.length} />
            </div>
            <Panel title="Matching Indices">
              <div className="flex flex-wrap gap-2">
                {result.results[0].matches.map((match) => <span key={match} className="rounded-md bg-mint/15 px-3 py-1 text-sm font-semibold text-teal-700 dark:text-mint">{match}</span>)}
              </div>
            </Panel>
            <Panel title="Comparison">
              <ComparisonTable rows={result.results} complexities={result.complexities} qualityKey="match_count" />
            </Panel>
            <Panel title="Runtime">
              <RuntimeChart data={result.results} />
            </Panel>
          </>
        )}
      </div>
    </div>
  );
}
