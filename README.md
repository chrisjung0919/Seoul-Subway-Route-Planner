# Seoul Subway Route Planner

A full-stack, mobile-friendly transit planning application that helps users find routes through a modeled subset of the Seoul Metropolitan Subway network. The application combines graph-based pathfinding with a custom interactive subway map, a Python API, and a PostgreSQL database hosted on Supabase.

Built by [Christopher Jung](https://github.com/chrisjung0919).

## Features

- **Interactive subway map:** Explore the network, pan and zoom, tap stations, and highlight the selected route.
- **Route planning:** Calculate a path between two stations using Dijkstra's shortest-path algorithm.
- **Journey details:** View the ordered station sequence, subway lines used, estimated travel time, estimated fare, and number of stops.
- **Station search:** Search for departure and destination stations with autocomplete and swap them in one action.
- **Mobile-first navigation:** Full-screen schematic map with collapsible search and journey panels, pinch-to-zoom, and touch-friendly controls.
- **Data-driven network:** Station, line, connection, and fare data are maintained separately from the routing logic.

## Network coverage

The modeled network includes selected stations and connections across 12 subway lines:

| Numbered lines | Additional lines |
| --- | --- |
| Lines 1–9 | Shinbundang Line |
| | Suin–Bundang Line |
| | Gyeongui–Jungang Line |

Coverage is intentionally limited to the stations and connections included in the project's dataset.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS, SVG |
| Map interaction | react-zoom-pan-pinch |
| API | Python, FastAPI, Uvicorn |
| Routing | Dijkstra's algorithm, weighted graphs |
| Database | PostgreSQL, Supabase |
| Data management | CSV datasets, Python import scripts |
| Version control | Git, GitHub |

## System architecture

```mermaid
flowchart LR
    A[React frontend] -->|HTTP requests| B[FastAPI backend]
    B --> C[Route service]
    C --> D[Graph and Dijkstra]
    C <--> E[(PostgreSQL / Supabase)]
    F[CSV datasets] --> G[Python import script]
    G --> E
    B -->|Route and estimates| A
```

The frontend handles station selection, map interactions, and route visualization. The backend retrieves network data, evaluates possible paths, and returns route information. CSV files provide a maintainable source for importing subway data into the database.

### Routing approach

The subway network is represented as a graph:

- **Vertices:** Subway stations.
- **Edges:** Connections between stations.
- **Weights:** Configured connection costs used by the route algorithm.

Dijkstra's algorithm searches the weighted graph for a minimum-cost path. The route service uses the resulting station sequence to return journey information for the frontend. Estimates depend on the modeled network and its configured data, not live train schedules.

## Project structure

```text
Seoul-Subway-Route-Planner/
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── graph.py
│   ├── dijkstra.py
│   ├── import_data.py
│   └── services/
│       └── route_service.py
├── data/
│   ├── stations.csv
│   ├── subway_lines.csv
│   ├── station_lines.csv
│   ├── connections.csv
│   └── fares.csv
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── components/
│   │       ├── SubwayMap.jsx
│   │       └── subwayMapData.js
│   ├── package.json
│   └── vite.config.js
├── requirements.txt
├── .gitignore
└── README.md
```

## Getting started

### Prerequisites

- Git
- Python and pip
- Node.js and npm (a version supported by the project's Vite release)
- A PostgreSQL database configured for this application's schema, such as a Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/chrisjung0919/Seoul-Subway-Route-Planner.git
cd Seoul-Subway-Route-Planner
```

### 2. Install backend dependencies

Create and activate a Python virtual environment from the repository root.

**Windows PowerShell**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

**macOS / Linux**

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Configure the database

Configure the PostgreSQL connection using the environment variables expected by `backend/database.py`. Keep any local environment file and database credentials outside version control.

For a new database, initialize the required schema before importing the data. Run `import_data.py` from the backend directory against the intended database:

```bash
cd backend
python import_data.py
```

Do not rerun the import against an existing populated database without first reviewing how the import script handles existing records.

### 4. Start the backend

From the `backend/` directory, with the virtual environment active:

```bash
python -m uvicorn app:app --reload
```

API: <http://127.0.0.1:8000>

Interactive API documentation: <http://127.0.0.1:8000/docs>

### 5. Start the frontend

Open a second terminal at the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually <http://localhost:5173>). The development proxy forwards frontend API requests to the local FastAPI server.

## API overview

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/stations` | List available station names |
| GET | `/route?start=...&end=...` | Calculate a route between two stations |

Example request:

```http
GET /route?start=Seoul%20Station&end=City%20Hall
```

Route responses provide the station sequence and available line, travel-time, and fare information. See the running FastAPI documentation for the actual API contract.

## Deployment status

The project currently runs locally. Public deployment of the FastAPI backend on Render and the React frontend on Vercel is planned. A public demo link will be added once the deployment is verified.

## Limitations and future improvements

- The subway map is schematic and does not represent exact geographic distances.
- Route quality is limited by the included network data, connection weights, and modeled transfer costs.
- Travel times and fares are estimates, not official real-time transit information.
- Planned improvements include expanded station coverage, improved transfer-level routing accuracy, and automated route validation.

> This is an independent portfolio project and is not affiliated with Seoul Metro or other transit operators.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) for details.

