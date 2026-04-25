export function GraphView({ nodes = [], edges = [], selected = [] }) {
  const selectedKeys = new Set(selected.map((edge) => [edge.source, edge.target].sort().join("-")));
  const center = 170;
  const radius = 110;
  const positions = Object.fromEntries(
    nodes.map((node, index) => {
      const angle = (2 * Math.PI * index) / Math.max(nodes.length, 1) - Math.PI / 2;
      return [node, { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) }];
    }),
  );

  return (
    <svg viewBox="0 0 340 340" className="h-[340px] w-full rounded-md border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
      {edges.map((edge, index) => {
        const from = positions[edge.source];
        const to = positions[edge.target];
        const selectedEdge = selectedKeys.has([edge.source, edge.target].sort().join("-"));
        return (
          <g key={`${edge.source}-${edge.target}-${index}`}>
            <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={selectedEdge ? "#2dd4bf" : "#94a3b8"} strokeWidth={selectedEdge ? 4 : 2} />
            <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2} textAnchor="middle" className="fill-slate-700 text-xs dark:fill-slate-200">
              {edge.weight}
            </text>
          </g>
        );
      })}
      {nodes.map((node) => {
        const point = positions[node];
        return (
          <g key={node}>
            <circle cx={point.x} cy={point.y} r="22" fill="#172033" />
            <text x={point.x} y={point.y + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">
              {node.slice(0, 3)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
