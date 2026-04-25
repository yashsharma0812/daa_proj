import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layout } from "./components/Layout.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { StoragePage } from "./pages/StoragePage.jsx";
import { NetworkPage } from "./pages/NetworkPage.jsx";
import { SearchPage } from "./pages/SearchPage.jsx";
import { CompressionPage } from "./pages/CompressionPage.jsx";
import { api } from "./lib/api.js";

const fallbackSamples = {
  storage: {
    capacity: 60,
    files: [
      { name: "dataset.zip", size: 20, value: 90 },
      { name: "archive.mp4", size: 35, value: 70 },
      { name: "report.pdf", size: 12, value: 60 },
    ],
  },
  network: {
    nodes: ["A", "B", "C", "D"],
    edges: [
      { source: "A", target: "B", weight: 3 },
      { source: "B", target: "C", weight: 2 },
      { source: "A", target: "C", weight: 4 },
      { source: "C", target: "D", weight: 5 },
    ],
  },
  search: { text: "alpha beta alpha gamma alpha", pattern: "alpha" },
  huffman: { text: "cloud compression example" },
};

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [samples, setSamples] = useState(fallbackSamples);
  const [latest, setLatest] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    api.samples().then(setSamples).catch(() => setError("Backend is not connected yet. Sample data is available locally."));
  }, []);

  function remember(key) {
    return (value) => setLatest((current) => ({ ...current, [key]: value }));
  }

  const page = {
    dashboard: <Dashboard setActive={setActive} latest={latest} />,
    storage: <StoragePage sample={samples.storage} onResult={remember("storage")} />,
    network: <NetworkPage sample={samples.network} onResult={remember("network")} />,
    search: <SearchPage sample={samples.search} onResult={remember("search")} />,
    compression: <CompressionPage sample={samples.huffman} />,
  }[active];

  return (
    <Layout active={active} setActive={setActive} dark={dark} setDark={setDark}>
      {error && <div className="mb-4 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</div>}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.18 }}
        >
          {page}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
