const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "API request failed");
  }
  return response.json();
}

export const api = {
  samples: () => request("/samples"),
  storage: (payload) => request("/storage/compare", { method: "POST", body: JSON.stringify(payload) }),
  network: (payload) => request("/network/mst", { method: "POST", body: JSON.stringify(payload) }),
  search: (payload) => request("/search/compare", { method: "POST", body: JSON.stringify(payload) }),
  huffman: (payload) => request("/compression/huffman", { method: "POST", body: JSON.stringify(payload) }),
};
