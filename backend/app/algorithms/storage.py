from __future__ import annotations

import heapq
import time
from dataclasses import dataclass
from typing import Callable


@dataclass(frozen=True)
class FileItem:
    name: str
    size: int
    value: int


def _elapsed_ms(start: int) -> float:
    return round((time.perf_counter_ns() - start) / 1_000_000, 4)


def _package(name: str, files: list[FileItem], selected: list[int], elapsed: float, optimal: bool) -> dict:
    chosen = [files[i] for i in selected]
    return {
        "algorithm": name,
        "selected_files": [item.__dict__ for item in chosen],
        "total_size": sum(item.size for item in chosen),
        "total_value": sum(item.value for item in chosen),
        "execution_time_ms": elapsed,
        "is_optimal": optimal,
    }


def greedy_knapsack(files: list[FileItem], capacity: int) -> dict:
    start = time.perf_counter_ns()
    order = sorted(range(len(files)), key=lambda i: files[i].value / max(files[i].size, 1), reverse=True)
    selected: list[int] = []
    used = 0
    for index in order:
        item = files[index]
        if used + item.size <= capacity:
            selected.append(index)
            used += item.size
    return _package("Greedy", files, selected, _elapsed_ms(start), False)


def dp_knapsack(files: list[FileItem], capacity: int) -> dict:
    start = time.perf_counter_ns()
    n = len(files)
    table = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i, item in enumerate(files, start=1):
        for weight in range(capacity + 1):
            table[i][weight] = table[i - 1][weight]
            if item.size <= weight:
                table[i][weight] = max(table[i][weight], item.value + table[i - 1][weight - item.size])

    selected: list[int] = []
    weight = capacity
    for i in range(n, 0, -1):
        if table[i][weight] != table[i - 1][weight]:
            selected.append(i - 1)
            weight -= files[i - 1].size
    selected.reverse()
    return _package("Dynamic Programming", files, selected, _elapsed_ms(start), True)


def _bound(level: int, value: int, size: int, files: list[FileItem], capacity: int, order: list[int]) -> float:
    if size >= capacity:
        return 0
    result = value
    total_size = size
    for j in range(level, len(order)):
        item = files[order[j]]
        if total_size + item.size <= capacity:
            total_size += item.size
            result += item.value
        else:
            result += (capacity - total_size) * (item.value / item.size)
            break
    return result


def branch_bound_knapsack(files: list[FileItem], capacity: int) -> dict:
    start = time.perf_counter_ns()
    order = sorted(range(len(files)), key=lambda i: files[i].value / max(files[i].size, 1), reverse=True)
    best_value = 0
    best_selection: list[int] = []
    queue: list[tuple[float, int, int, int, list[int]]] = []
    heapq.heappush(queue, (-_bound(0, 0, 0, files, capacity, order), 0, 0, 0, []))

    while queue:
        neg_bound, level, value, size, selected = heapq.heappop(queue)
        if -neg_bound <= best_value or level >= len(order):
            continue

        index = order[level]
        item = files[index]
        with_size = size + item.size
        with_value = value + item.value
        if with_size <= capacity:
            with_selected = selected + [index]
            if with_value > best_value:
                best_value = with_value
                best_selection = with_selected
            with_bound = _bound(level + 1, with_value, with_size, files, capacity, order)
            if with_bound > best_value:
                heapq.heappush(queue, (-with_bound, level + 1, with_value, with_size, with_selected))

        without_bound = _bound(level + 1, value, size, files, capacity, order)
        if without_bound > best_value:
            heapq.heappush(queue, (-without_bound, level + 1, value, size, selected))

    return _package("Branch & Bound", files, best_selection, _elapsed_ms(start), True)


def compare_storage(files: list[FileItem], capacity: int) -> dict:
    runners: list[Callable[[list[FileItem], int], dict]] = [
        greedy_knapsack,
        dp_knapsack,
        branch_bound_knapsack,
    ]
    results = [runner(files, capacity) for runner in runners]
    optimal_value = max(item["total_value"] for item in results)
    for item in results:
        item["quality_percent"] = round((item["total_value"] / optimal_value) * 100, 2) if optimal_value else 100
    return {
        "results": results,
        "complexities": {
            "Greedy": {"time": "O(n log n)", "space": "O(n)"},
            "Dynamic Programming": {"time": "O(nW)", "space": "O(nW)"},
            "Branch & Bound": {"time": "O(2^n) worst case", "space": "O(2^n)"},
        },
        "best_algorithm": max(results, key=lambda row: (row["total_value"], -row["execution_time_ms"]))["algorithm"],
    }
