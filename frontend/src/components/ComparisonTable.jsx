import { CheckCircle2 } from "lucide-react";

export function ComparisonTable({ rows = [], complexities = {}, qualityKey = "total_value", lowerIsBetter = false }) {
  const bestTime = rows.length ? Math.min(...rows.map((row) => row.execution_time_ms)) : 0;
  const values = rows.map((row) => Number(row[qualityKey] ?? 0));
  const bestQuality = rows.length ? (lowerIsBetter ? Math.min(...values) : Math.max(...values)) : 0;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-separate border-spacing-0 text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
            <th className="border-b border-slate-200 py-2 pr-3 dark:border-slate-700">Algorithm</th>
            <th className="border-b border-slate-200 py-2 pr-3 dark:border-slate-700">Time</th>
            <th className="border-b border-slate-200 py-2 pr-3 dark:border-slate-700">Space</th>
            <th className="border-b border-slate-200 py-2 pr-3 dark:border-slate-700">Execution</th>
            <th className="border-b border-slate-200 py-2 pr-3 dark:border-slate-700">Quality</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const fastest = row.execution_time_ms === bestTime;
            const best = Number(row[qualityKey] ?? 0) === bestQuality;
            return (
              <tr key={row.algorithm}>
                <td className="border-b border-slate-100 py-3 pr-3 font-semibold dark:border-slate-800">
                  <span className="inline-flex items-center gap-2">
                    {row.algorithm}
                    {(fastest || best) && <CheckCircle2 className="text-mint" size={16} />}
                  </span>
                </td>
                <td className="border-b border-slate-100 py-3 pr-3 dark:border-slate-800">{complexities[row.algorithm]?.time}</td>
                <td className="border-b border-slate-100 py-3 pr-3 dark:border-slate-800">{complexities[row.algorithm]?.space}</td>
                <td className="border-b border-slate-100 py-3 pr-3 dark:border-slate-800">{row.execution_time_ms} ms</td>
                <td className="border-b border-slate-100 py-3 pr-3 dark:border-slate-800">
                  {row.total_value ?? row.total_cost ?? row.match_count ?? row.quality_percent ?? "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
