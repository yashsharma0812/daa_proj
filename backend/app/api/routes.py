from __future__ import annotations

from fastapi import APIRouter, HTTPException

from app.algorithms.huffman import huffman_compress
from app.algorithms.mst import compare_mst
from app.algorithms.search import compare_search
from app.algorithms.storage import FileItem, compare_storage
from app.models.schemas import HuffmanRequest, MstRequest, SearchRequest, StorageRequest

router = APIRouter(prefix="/api")


@router.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "daa-cloud-file-manager"}


@router.get("/samples")
def samples() -> dict:
    return {
        "storage": {
            "capacity": 60,
            "files": [
                {"name": "research-dataset.zip", "size": 20, "value": 90},
                {"name": "lecture-archive.mp4", "size": 35, "value": 70},
                {"name": "project-report.pdf", "size": 12, "value": 60},
                {"name": "system-backup.img", "size": 45, "value": 85},
                {"name": "source-code.tar", "size": 15, "value": 75},
            ],
        },
        "network": {
            "nodes": ["Mumbai", "Delhi", "Bengaluru", "Chennai", "Kolkata"],
            "edges": [
                {"source": "Mumbai", "target": "Delhi", "weight": 7},
                {"source": "Mumbai", "target": "Bengaluru", "weight": 4},
                {"source": "Delhi", "target": "Kolkata", "weight": 5},
                {"source": "Bengaluru", "target": "Chennai", "weight": 3},
                {"source": "Chennai", "target": "Kolkata", "weight": 6},
                {"source": "Delhi", "target": "Bengaluru", "weight": 8},
            ],
        },
        "search": {
            "text": "invoice_2026.pdf notes.txt invoice_backup.pdf photos.zip invoice_final.pdf",
            "pattern": "invoice",
        },
        "huffman": {
            "text": "cloud storage compression saves bandwidth and storage",
        },
    }


@router.post("/storage/compare")
def storage_compare(payload: StorageRequest) -> dict:
    files = [FileItem(**item.model_dump()) for item in payload.files]
    return compare_storage(files, payload.capacity)


@router.post("/network/mst")
def network_mst(payload: MstRequest) -> dict:
    nodes = list(dict.fromkeys(payload.nodes))
    edge_nodes = {edge.source for edge in payload.edges} | {edge.target for edge in payload.edges}
    missing = edge_nodes - set(nodes)
    if missing:
        raise HTTPException(status_code=400, detail=f"Edges reference unknown nodes: {sorted(missing)}")
    result = compare_mst(nodes, [edge.model_dump() for edge in payload.edges])
    expected_edges = max(len(nodes) - 1, 0)
    for row in result["results"]:
        row["is_connected"] = len(row["edges"]) == expected_edges
    return result


@router.post("/search/compare")
def search_compare(payload: SearchRequest) -> dict:
    return compare_search(payload.text, payload.pattern)


@router.post("/compression/huffman")
def compression_huffman(payload: HuffmanRequest) -> dict:
    return huffman_compress(payload.text)
