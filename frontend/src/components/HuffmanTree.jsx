export function HuffmanTree({ tree }) {
  if (!tree) {
    return <div className="rounded-md border border-slate-200 p-4 text-sm text-slate-500 dark:border-slate-700">No tree yet.</div>;
  }
  let leafIndex = 0;
  const nodes = [];
  const links = [];
  function layout(node, depth = 0) {
    const children = node.children?.map((child) => layout(child, depth + 1)) || [];
    const x = children.length ? children.reduce((sum, child) => sum + child.x, 0) / children.length : 70 + leafIndex++ * 90;
    const placed = { ...node, id: nodes.length, x, y: 50 + depth * 90, depth };
    nodes.push(placed);
    children.forEach((child) => links.push([placed, child]));
    return placed;
  }
  layout(tree);
  const maxDepth = Math.max(...nodes.map((node) => node.depth), 1);
  const width = Math.max(720, leafIndex * 95 + 80);
  const height = 110 + maxDepth * 90;

  return (
    <div className="overflow-x-auto rounded-md border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
      <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[720px]">
        {links.map(([parent, child], index) => {
          return <line key={index} x1={parent.x} y1={parent.y + 18} x2={child.x} y2={child.y - 18} stroke="#94a3b8" strokeWidth="2" />;
        })}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle cx={node.x} cy={node.y} r="22" fill={node.children ? "#172033" : "#f97364"} />
            <text x={node.x} y={node.y + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">
              {node.name.length > 6 ? node.name.slice(0, 6) : node.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
