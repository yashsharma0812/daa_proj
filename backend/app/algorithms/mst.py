from __future__ import annotations

import heapq
import time


def _elapsed_ms(start: int) -> float:
    return round((time.perf_counter_ns() - start) / 1_000_000, 4)


class DisjointSet:
    def __init__(self, nodes: list[str]) -> None:
        self.parent = {node: node for node in nodes}
        self.rank = {node: 0 for node in nodes}

    def find(self, node: str) -> str:
        if self.parent[node] != node:
            self.parent[node] = self.find(self.parent[node])
        return self.parent[node]

    def union(self, left: str, right: str) -> bool:
        root_left = self.find(left)
        root_right = self.find(right)
        if root_left == root_right:
            return False
        if self.rank[root_left] < self.rank[root_right]:
            root_left, root_right = root_right, root_left
        self.parent[root_right] = root_left
        if self.rank[root_left] == self.rank[root_right]:
            self.rank[root_left] += 1
        return True


def kruskal(nodes: list[str], edges: list[dict]) -> dict:
    start = time.perf_counter_ns()
    dsu = DisjointSet(nodes)
    selected = []
    for edge in sorted(edges, key=lambda item: item["weight"]):
        if dsu.union(edge["source"], edge["target"]):
            selected.append(edge)
    return {
        "algorithm": "Kruskal",
        "edges": selected,
        "total_cost": sum(edge["weight"] for edge in selected),
        "execution_time_ms": _elapsed_ms(start),
    }


def prim(nodes: list[str], edges: list[dict]) -> dict:
    start = time.perf_counter_ns()
    if not nodes:
        return {"algorithm": "Prim", "edges": [], "total_cost": 0, "execution_time_ms": _elapsed_ms(start)}
    graph = {node: [] for node in nodes}
    for edge in edges:
        graph[edge["source"]].append((edge["weight"], edge["source"], edge["target"]))
        graph[edge["target"]].append((edge["weight"], edge["target"], edge["source"]))

    visited = {nodes[0]}
    heap = graph[nodes[0]][:]
    heapq.heapify(heap)
    selected = []
    while heap and len(visited) < len(nodes):
        weight, source, target = heapq.heappop(heap)
        if target in visited:
            continue
        visited.add(target)
        selected.append({"source": source, "target": target, "weight": weight})
        for candidate in graph[target]:
            if candidate[2] not in visited:
                heapq.heappush(heap, candidate)

    return {
        "algorithm": "Prim",
        "edges": selected,
        "total_cost": sum(edge["weight"] for edge in selected),
        "execution_time_ms": _elapsed_ms(start),
    }


def compare_mst(nodes: list[str], edges: list[dict]) -> dict:
    results = [kruskal(nodes, edges), prim(nodes, edges)]
    return {
        "results": results,
        "complexities": {
            "Kruskal": {"time": "O(E log E)", "space": "O(V)"},
            "Prim": {"time": "O(E log V)", "space": "O(V + E)"},
        },
        "best_algorithm": min(results, key=lambda row: row["execution_time_ms"])["algorithm"],
    }
