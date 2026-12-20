"""Server-side PostgreSQL connection for local development and Render."""
import os
from pathlib import Path

import psycopg2
from dotenv import load_dotenv

# Render supplies environment variables directly. Locally, read the root .env.
load_dotenv(Path(__file__).resolve().parents[1] / ".env")


def get_connection():
    required = ("DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME")
    missing = [key for key in required if not os.getenv(key)]
    if missing:
        raise RuntimeError("Missing database environment variables: " + ", ".join(missing))

    return psycopg2.connect(
        host=os.environ["DB_HOST"],
        port=int(os.getenv("DB_PORT", "5432")),
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"],
        dbname=os.environ["DB_NAME"],
        sslmode="require",
        connect_timeout=10,
    )
