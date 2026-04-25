import { useState } from "react";
import { ComparisonTable } from "../components/ComparisonTable.jsx";
import { GraphView } from "../components/GraphView.jsx";
import { Metric, Panel } from "../components/Panel.jsx";
import { api } from "../lib/api.js";

export function NetworkPage({ sample, onResult }) {
  const [nodes, setNodes] = useState(sample.nodes.join(", "));
  const [edgesText, setEdgesText] = useState(sample.edges.map((edge) => `${edge.source},${edge.target},${edge.weight}`).join("\n"));
  const [result, setResult] = useState(null);

  const parsedNodes = nodes.split(",").map((node) => node.trim()).filter(Boolean);
  const parsedEdges = edgesText.split("\n").map((line) => {
    const [source, target, weight] = line.split(",").map((part) => part.trim());
    return { source, target, weight: Number(weight) };
  }).filter((edge) => edge.source && edge.target && edge.weight);

  async function run() {
    const data = await api.network({ nodes: parsedNodes, edges: parsedEdges });
    setResult(data);
    onResult(data);
  }

  const selected = result?.results?.[0]?.edges || [];

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
      <Panel title="Graph Inputs">
        <label className="text-sm font-semibold">Nodes</label>
        <input className="mt-2 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 dark:border-slate-700" value={nodes} onChange={(event) => setNodes(event.target.value)} />
        <label className="mt-4 block text-sm font-semibold">Edges: source,target,weight</label>
        <textarea className="mt-2 min-h-56 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 font-mono text-sm dark:border-slate-700" value={edgesText} onChange={(event) => setEdgesText(event.target.value)} />
        <button className="mt-4 w-full rounded-md bg-coral px-4 py-2 font-bold text-white" onClick={run}>Build Minimum Network</button>
      </Panel>
      <div className="min-w-0 space-y-5">
        <GraphView nodes={parsedNodes} edges={parsedEdges} selected={selected} />
        {result && (
          <>
            <div className="grid min-w-0 gap-3 md:grid-cols-3">
              <Metric label="Best Runtime" value={result.best_algorithm} accent />
              <Metric label="MST Cost" value={result.results[0].total_cost} />
              <Metric label="Edges Used" value={result.results[0].edges.length} />
            </div>
            <Panel title="MST Comparison">
              <ComparisonTable rows={result.results} complexities={result.complexities} qualityKey="total_cost" lowerIsBetter />
            </Panel>
          </>
        )}
      </div>
    </div>
  );
}
