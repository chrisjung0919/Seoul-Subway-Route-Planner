# Seoul Subway Route Planner (서울 지하철)

A full-stack, mobile-friendly subway route planner for Seoul, South Korea. Explore an interactive subway map, select any two stations in the modeled network, and find a route using Dijkstra's shortest-path algorithm.

Built by [Christopher Jung](https://github.com/chrisjung0919).

**[API Documentation](https://seoul-subway-backend.onrender.com/docs)** · **[GitHub Repository](https://github.com/chrisjung0919/Seoul-Subway-Route-Planner)**

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)
![Python](https://img.shields.io/badge/Python-Backend-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-API-009688?logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

The project applies graph theory and shortest-path optimization to a practical transportation problem. It combines a custom schematic subway map, a REST API, and a relational database into a publicly deployed web application.

| Stations | Subway lines | Connections |
| :---: | :---: | :---: |
| 149 | 12 | 162 |

The application models selected stations in the Seoul Metropolitan Subway network rather than the entire system.

## Features

- **Interactive subway map** — Pan, zoom, select stations directly on the map, and view color-coded subway lines.
- **Shortest-path routing** — Calculate a route that minimizes modeled travel time using Dijkstra's algorithm.
- **Route visualization** — Highlight the selected route, dim unrelated connections, and automatically focus the map on the journey.
- **Journey details** — Display the ordered station sequence, line changes, estimated travel time, estimated fare, and stop count.
- **Station search** — Search stations with autocomplete and swap departure and destination in one click.
- **Responsive interface** — Full-screen map, collapsible panels, and touch-friendly pinch-to-zoom controls for desktop and mobile.
- **Data-driven network** — Maintain station, connection, line, and fare records separately from the routing algorithm.

## Network Coverage

| Numbered lines | Additional lines |
| --- | --- |
| Lines 1–9 | Shinbundang Line |
| | Suin-Bundang Line |
| | Gyeongui-Jungang Line |

The dataset contains 149 stations, 12 subway lines, 162 connection records, 174 station-line memberships, and 11 fare bands.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Map visualization | SVG, react-zoom-pan-pinch |
| Backend | Python, FastAPI, Uvicorn |
| Algorithm | Dijkstra's algorithm, weighted graphs, priority queue |
| Database | PostgreSQL, Supabase, psycopg2 |
| Data management | CSV datasets, Python import scripts |
| Deployment | Vercel, Render, Supabase |
| Version control | Git, GitHub |

## System Architecture

```mermaid
flowchart LR
    U[User] --> A[React / Vercel]
    A -->|HTTPS REST API| B[FastAPI / Render]
    B --> C[Route service]
    C --> D[Graph and Dijkstra]
    C <--> E[(PostgreSQL / Supabase)]
    F[CSV datasets] --> G[Python importer]
    G --> E
    B -->|Route and estimates| A
```

1. The user selects a departure and destination through the search panel or subway map.
2. The React frontend sends an HTTP request to the FastAPI backend.
3. The backend builds a weighted graph from PostgreSQL connection records and runs Dijkstra's algorithm.
4. The route service returns the ordered stations, subway lines, estimated travel time, and estimated fare.
5. The frontend displays the route visually and presents the journey summary.

### Routing Algorithm

The subway network is represented as an undirected weighted graph.

- **Vertices:** Individual subway stations.
- **Edges:** Connections between stations.
- **Edge weights:** Estimated travel time in minutes.

Dijkstra's algorithm uses a min-heap priority queue to explore the lowest-cost available station, update tentative distances, and reconstruct the minimum-cost path through predecessor records.

The priority-queue implementation has typical time complexity of **O((V + E) log V)** for a simple graph, where V is the number of stations and E is the number of edges. This describes the graph search itself, not the additional database and API operations.

## Database Design

The PostgreSQL database separates station information from subway-line membership, allowing transfer stations to belong to multiple lines.

| Table | Purpose |
| --- | --- |
| `stations` | Station IDs, Korean and English names, coordinates |
| `subway_lines` | Line IDs, names, and map colors |
| `station_lines` | Many-to-many station-to-line relationships |
| `connections` | Station-to-station links, line IDs, and travel-time weights |
| `fares` | Distance bands and estimated fares |

```mermaid
erDiagram
    STATIONS ||--o{ STATION_LINES : belongs_to
    SUBWAY_LINES ||--o{ STATION_LINES : includes
    STATIONS ||--o{ CONNECTIONS : origin
    STATIONS ||--o{ CONNECTIONS : destination
    SUBWAY_LINES ||--o{ CONNECTIONS : operates
    STATIONS {
        int station_id PK
        text station_name_kr
        text station_name_en
        float latitude
        float longitude
    }
    SUBWAY_LINES {
        int line_id PK
        text line_name
        text color
    }
    STATION_LINES {
        int station_id PK, FK
        int line_id PK, FK
    }
    CONNECTIONS {
        int connection_id PK
        int from_station_id FK
        int to_station_id FK
        int line_id FK
        int travel_time
    }
    FARES {
        int fare_id PK
        decimal min_distance
        decimal max_distance
        int fare
    }
```

## Project Structure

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
├── LICENSE
└── README.md
```

## API Reference

Base URL: [https://seoul-subway-backend.onrender.com](https://seoul-subway-backend.onrender.com)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | API status |
| GET | `/stations` | List available station names |
| GET | `/route?start=...&end=...` | Find a route between two stations |

Example:

```text
GET /route?start=Seohyeon&end=Gangnam
```

The route response contains `route` (ordered station names), `line` (line sequence), `lines` (individual line names), `travel_time` (minutes), and `fare` (KRW). Refer to the [interactive API documentation](https://seoul-subway-backend.onrender.com/docs) for the request interface.

## Local Development

### 1. Clone the repository

Prerequisites: Git, Python with pip, Node.js and npm compatible with the project's Vite version, and a PostgreSQL database (such as Supabase).

```bash
git clone https://github.com/chrisjung0919/Seoul-Subway-Route-Planner.git
cd Seoul-Subway-Route-Planner
```

### 2. Set up the Python environment

**Windows PowerShell**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

**macOS / Linux**

```bash
python3 -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt
```

### 3. Configure PostgreSQL

Create a Supabase project or use an existing compatible PostgreSQL database. In the repository root, create a local `.env` file:

```dotenv
DB_HOST=your-postgresql-host
DB_PORT=5432
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_NAME=postgres
```

Use the actual connection parameters from your database provider. For Supabase, these can be obtained from the project's connection settings; the session pooler is an option for IPv4 connectivity. The backend connects over TLS.

Never commit the `.env` file or expose database credentials to the frontend.

For a **new, empty Supabase database**, open its SQL Editor and run the following schema once. Skip schema creation if your database is already initialized.

<details>
<summary>View PostgreSQL initialization SQL</summary>

```sql
BEGIN;

CREATE TABLE public.subway_lines (
    line_id integer PRIMARY KEY,
    line_name text NOT NULL,
    color text NOT NULL
);

CREATE TABLE public.stations (
    station_id integer PRIMARY KEY,
    station_name_kr text NOT NULL,
    station_name_en text NOT NULL,
    latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
    longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180)
);

CREATE TABLE public.station_lines (
    station_id integer NOT NULL REFERENCES public.stations(station_id),
    line_id integer NOT NULL REFERENCES public.subway_lines(line_id),
    PRIMARY KEY (station_id, line_id)
);

CREATE TABLE public.connections (
    connection_id integer PRIMARY KEY,
    from_station_id integer NOT NULL REFERENCES public.stations(station_id),
    to_station_id integer NOT NULL REFERENCES public.stations(station_id),
    line_id integer NOT NULL REFERENCES public.subway_lines(line_id),
    travel_time integer NOT NULL CHECK (travel_time > 0),
    CHECK (from_station_id <> to_station_id),
    FOREIGN KEY (from_station_id, line_id) REFERENCES public.station_lines(station_id, line_id),
    FOREIGN KEY (to_station_id, line_id) REFERENCES public.station_lines(station_id, line_id)
);

CREATE TABLE public.fares (
    fare_id integer PRIMARY KEY,
    min_distance numeric(12, 2) NOT NULL CHECK (min_distance >= 0),
    max_distance numeric(12, 2) NOT NULL CHECK (max_distance >= min_distance),
    fare integer NOT NULL CHECK (fare >= 0)
);

CREATE INDEX stations_name_en_idx ON public.stations (station_name_en);
CREATE INDEX station_lines_line_idx ON public.station_lines (line_id);
CREATE INDEX connections_from_idx ON public.connections (from_station_id);
CREATE INDEX connections_to_idx ON public.connections (to_station_id);
CREATE INDEX connections_line_idx ON public.connections (line_id);

-- The FastAPI backend connects server-side through PostgreSQL.
-- Do not expose the tables to unauthenticated Data API clients.
ALTER TABLE public.subway_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.station_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fares ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.subway_lines, public.stations, public.station_lines,
    public.connections, public.fares FROM anon, authenticated;

COMMIT;
```

</details>

With the virtual environment active, import the CSV records:

```bash
cd backend
python import_data.py
```

The PostgreSQL importer inserts new records and updates existing records by primary key in a transaction. It does not delete records missing from the CSVs. Use a separate development database when testing data changes.

### 4. Start FastAPI

From the `backend/` directory:

```bash
python -m uvicorn app:app --reload
```

- API: <http://127.0.0.1:8000>
- Swagger UI: <http://127.0.0.1:8000/docs>

### 5. Start React

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173> (or the URL printed by Vite).

The local Vite development proxy forwards `/api` requests to FastAPI. If a production API URL is configured locally, remove that override when testing the local backend.

## Cloud Deployment

| Service | Platform | Responsibility |
| --- | --- | --- |
| React frontend | Vercel | User interface and map visualization |
| FastAPI backend | Render | REST API and routing |
| PostgreSQL database | Supabase | Server-side data storage |

### Backend deployment

- Root directory: repository root
- Build command: `pip install -r requirements.txt`
- Start command: `cd backend && uvicorn app:app --host 0.0.0.0 --port $PORT`
- Environment variables: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `FRONTEND_URL`
- Set `FRONTEND_URL` to the deployed frontend origin to allow cross-origin API requests.

### Frontend deployment

- Root directory: `frontend`
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL=https://seoul-subway-backend.onrender.com`

The public API URL is bundled into the frontend at build time. Database credentials remain server-side.

> The hosted backend may need time to wake up after inactivity. If the application initially reports that the API is unavailable, wait for the backend to start and reload the page.

## Limitations and Future Improvements

- The current dataset covers a subset of Seoul's subway system; not all real-world journeys are represented.
- The map is schematic, not geographically accurate.
- The route minimizes modeled travel time; it does not incorporate live schedules, waiting times, or explicit transfer penalties. Line selection on shared connections can be ambiguous.
- Fares use a simplified travel-time-to-distance approximation, not official fare rules or line-specific surcharges.
- Future improvements include more stations, line-aware routing, more accurate fare calculations, and automated route validation.

This is an independent educational and portfolio project, not an official Seoul Metro service. It should not replace official transit information.

## Author

**Christopher Jung**  
Applied Mathematics, University of California, Berkeley

[GitHub](https://github.com/chrisjung0919)

## License

Distributed under the [MIT License](LICENSE).
