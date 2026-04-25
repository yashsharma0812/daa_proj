from __future__ import annotations

import heapq
import itertools
import time
from collections import Counter
from dataclasses import dataclass
from typing import Optional


@dataclass
class Node:
    frequency: int
    char: Optional[str] = None
    left: Optional["Node"] = None
    right: Optional["Node"] = None


def _elapsed_ms(start: int) -> float:
    return round((time.perf_counter_ns() - start) / 1_000_000, 4)


def _codes(node: Node, prefix: str, result: dict[str, str]) -> None:
    if node.char is not None:
        result[node.char] = prefix or "0"
        return
    if node.left:
        _codes(node.left, prefix + "0", result)
    if node.right:
        _codes(node.right, prefix + "1", result)


def _tree(node: Node) -> dict:
    label = repr(node.char)[1:-1] if node.char is not None else "*"
    result = {"name": f"{label}:{node.frequency}"}
    children = []
    if node.left:
        children.append(_tree(node.left))
    if node.right:
        children.append(_tree(node.right))
    if children:
        result["children"] = children
    return result


def huffman_compress(text: str) -> dict:
    start = time.perf_counter_ns()
    if not text:
        return {
            "encoded": "",
            "codes": {},
            "frequency": {},
            "tree": None,
            "original_bits": 0,
            "compressed_bits": 0,
            "compression_ratio": 0,
            "execution_time_ms": _elapsed_ms(start),
            "complexity": {"time": "O(n + k log k)", "space": "O(k)"},
        }

    counter = Counter(text)
    tie = itertools.count()
    heap = [(freq, next(tie), Node(freq, char)) for char, freq in counter.items()]
    heapq.heapify(heap)
    while len(heap) > 1:
        left_freq, _, left = heapq.heappop(heap)
        right_freq, _, right = heapq.heappop(heap)
        parent = Node(left_freq + right_freq, left=left, right=right)
        heapq.heappush(heap, (parent.frequency, next(tie), parent))

    root = heap[0][2]
    codes: dict[str, str] = {}
    _codes(root, "", codes)
    encoded = "".join(codes[char] for char in text)
    original_bits = len(text) * 8
    compressed_bits = len(encoded)
    return {
        "encoded": encoded,
        "codes": codes,
        "frequency": dict(counter),
        "tree": _tree(root),
        "original_bits": original_bits,
        "compressed_bits": compressed_bits,
        "compression_ratio": round((1 - compressed_bits / original_bits) * 100, 2) if original_bits else 0,
        "execution_time_ms": _elapsed_ms(start),
        "complexity": {"time": "O(n + k log k)", "space": "O(k)"},
    }
