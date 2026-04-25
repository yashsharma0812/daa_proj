from __future__ import annotations

import time


def _elapsed_ms(start: int) -> float:
    return round((time.perf_counter_ns() - start) / 1_000_000, 4)


def naive_search(text: str, pattern: str) -> dict:
    start = time.perf_counter_ns()
    matches = []
    n = len(text)
    m = len(pattern)
    if m == 0:
        matches = list(range(n + 1))
    else:
        for index in range(n - m + 1):
            if text[index : index + m] == pattern:
                matches.append(index)
    return {"algorithm": "Naive", "matches": matches, "execution_time_ms": _elapsed_ms(start)}


def rabin_karp_search(text: str, pattern: str) -> dict:
    start = time.perf_counter_ns()
    base = 256
    prime = 1_000_000_007
    n = len(text)
    m = len(pattern)
    matches = []
    if m == 0:
        matches = list(range(n + 1))
    elif m <= n:
        high = pow(base, m - 1, prime)
        pattern_hash = 0
        window_hash = 0
        for index in range(m):
            pattern_hash = (pattern_hash * base + ord(pattern[index])) % prime
            window_hash = (window_hash * base + ord(text[index])) % prime
        for index in range(n - m + 1):
            if pattern_hash == window_hash and text[index : index + m] == pattern:
                matches.append(index)
            if index < n - m:
                window_hash = (window_hash - ord(text[index]) * high) % prime
                window_hash = (window_hash * base + ord(text[index + m])) % prime
    return {"algorithm": "Rabin-Karp", "matches": matches, "execution_time_ms": _elapsed_ms(start)}


def compare_search(text: str, pattern: str) -> dict:
    results = [naive_search(text, pattern), rabin_karp_search(text, pattern)]
    for result in results:
        result["match_count"] = len(result["matches"])
    return {
        "results": results,
        "complexities": {
            "Naive": {"time": "O(nm)", "space": "O(1)"},
            "Rabin-Karp": {"time": "O(n + m) average", "space": "O(1)"},
        },
        "best_algorithm": min(results, key=lambda row: row["execution_time_ms"])["algorithm"],
    }
