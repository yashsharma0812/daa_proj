# Design and Comparative Analysis of Algorithmic Paradigms in a Cloud-Based File Management System

An interactive full-stack DAA project that simulates a smart cloud file management platform. It compares algorithmic paradigms for storage optimization, network design, file searching, and compression using execution time, Big-O complexity, and solution quality.

## Project Structure

```text
backend/
  app/
    algorithms/       # DAA implementations
    api/              # FastAPI routes
    models/           # Pydantic request schemas
    main.py
  tests/
frontend/
  src/
    components/       # Shared UI, charts, graph/tree renderers
    pages/            # Dashboard and module screens
    lib/api.js
```

## Modules

- Storage Optimization: Greedy, Dynamic Programming, Branch & Bound for 0/1 Knapsack.
- Network Design: Kruskal and Prim for Minimum Spanning Tree.
- File Search: Naive string matching and Rabin-Karp.
- File Compression: Huffman coding with code table, encoded output, compression ratio, and tree visualization.

## Run Locally

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs will be available at `http://localhost:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

If your backend runs somewhere else, set `VITE_API_BASE`, for example:

```bash
VITE_API_BASE=http://localhost:8000/api npm run dev
```

## API Endpoints

- `GET /api/health`
- `GET /api/samples`
- `POST /api/storage/compare`
- `POST /api/network/mst`
- `POST /api/search/compare`
- `POST /api/compression/huffman`

## Test Backend

```bash
cd backend
pytest
```

## Viva Notes

The project demonstrates how different paradigms behave on the same real-world platform theme:

- Greedy is fast but may sacrifice optimality in knapsack.
- Dynamic Programming guarantees optimal knapsack solutions when capacity is manageable.
- Branch & Bound also finds optimal results while pruning parts of the state space.
- Kruskal and Prim produce the same MST cost but use different graph traversal strategies.
- Rabin-Karp improves average string search performance using rolling hashes.
- Huffman coding uses a greedy tree construction to reduce storage size for frequent symbols.
