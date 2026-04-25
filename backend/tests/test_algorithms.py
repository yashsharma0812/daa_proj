from app.algorithms.huffman import huffman_compress
from app.algorithms.mst import compare_mst
from app.algorithms.search import compare_search
from app.algorithms.storage import FileItem, compare_storage


def test_storage_dp_and_branch_bound_are_optimal() -> None:
    files = [
        FileItem("a", 10, 60),
        FileItem("b", 20, 100),
        FileItem("c", 30, 120),
    ]
    result = compare_storage(files, 50)
    optimal = [row for row in result["results"] if row["is_optimal"]]
    assert {row["total_value"] for row in optimal} == {220}


def test_mst_cost_matches_between_algorithms() -> None:
    nodes = ["A", "B", "C", "D"]
    edges = [
        {"source": "A", "target": "B", "weight": 1},
        {"source": "B", "target": "C", "weight": 2},
        {"source": "A", "target": "C", "weight": 4},
        {"source": "C", "target": "D", "weight": 3},
    ]
    result = compare_mst(nodes, edges)
    assert {row["total_cost"] for row in result["results"]} == {6}


def test_search_algorithms_return_same_indices() -> None:
    result = compare_search("abc abc abc", "abc")
    assert result["results"][0]["matches"] == [0, 4, 8]
    assert result["results"][1]["matches"] == [0, 4, 8]


def test_huffman_compression_produces_codes() -> None:
    result = huffman_compress("aaaaabcc")
    assert result["encoded"]
    assert set(result["codes"]) == {"a", "b", "c"}
