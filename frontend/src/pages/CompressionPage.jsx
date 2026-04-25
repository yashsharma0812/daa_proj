import { useState } from "react";
import { HuffmanTree } from "../components/HuffmanTree.jsx";
import { Metric, Panel } from "../components/Panel.jsx";
import { api } from "../lib/api.js";

export function CompressionPage({ sample }) {
  const [text, setText] = useState(sample.text);
  const [result, setResult] = useState(null);

  async function run() {
    setResult(await api.huffman({ text }));
  }

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
      <Panel title="Compression Input">
        <textarea className="min-h-72 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" value={text} onChange={(event) => setText(event.target.value)} />
        <button className="mt-4 w-full rounded-md bg-coral px-4 py-2 font-bold text-white" onClick={run}>Compress Text</button>
      </Panel>
      <div className="min-w-0 space-y-5">
        {result && (
          <>
            <div className="grid min-w-0 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
              <Metric label="Compression" value={`${result.compression_ratio}%`} accent />
              <Metric label="Original Bits" value={result.original_bits} />
              <Metric label="Encoded Bits" value={result.compressed_bits} />
              <Metric label="Runtime" value={`${result.execution_time_ms} ms`} />
            </div>
            <Panel title="Huffman Tree">
              <HuffmanTree tree={result.tree} />
            </Panel>
            <Panel title="Codes and Encoded Data">
              <div className="mb-4 grid min-w-0 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(result.codes).map(([char, code]) => (
                  <div key={char} className="min-w-0 rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">
                    <span className="font-bold">{JSON.stringify(char)}</span>: <span className="font-mono">{code}</span>
                  </div>
                ))}
              </div>
              <textarea readOnly className="h-32 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-950" value={result.encoded} />
            </Panel>
          </>
        )}
      </div>
    </div>
  );
}
