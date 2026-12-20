import os

from fastapi import FastAPI
from services.route_service import RouteService
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Seoul Subway Route Planner API")

# The deployed frontend URL will be configured on Render after Vercel is ready.
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
allowed_origins.extend(
    origin.strip().rstrip("/")
    for origin in os.getenv("FRONTEND_URL", "").split(",")
    if origin.strip()
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

service = RouteService()


@app.get("/")
def home():
    return {"message": "Seoul Subway Route Planner API is running!"}


@app.get("/route")
def get_route(start: str, end: str):
    try:
        return service.find_route(start, end)
    except ValueError as e:
        return {"error": str(e)}

@app.get("/stations")
def get_stations():
    stations = service.get_all_stations()
    return stations