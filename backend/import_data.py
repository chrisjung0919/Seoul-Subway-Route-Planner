"""Insert or update the CSV network in PostgreSQL; never delete existing rows."""
import csv
from contextlib import closing
from pathlib import Path

from psycopg2 import sql
from database import get_connection

DATA_DIR = Path(__file__).resolve().parents[1] / "data"

# Parent tables first; change station-line memberships before connection records.
TABLES = [
    ("subway_lines", ("line_id",), ("line_id", "line_name", "color")),
    ("stations", ("station_id",), ("station_id", "station_name_kr", "station_name_en", "latitude", "longitude")),
    ("station_lines", ("station_id", "line_id"), ("station_id", "line_id")),
    ("connections", ("connection_id",), ("connection_id", "from_station_id", "to_station_id", "line_id", "travel_time")),
    ("fares", ("fare_id",), ("fare_id", "min_distance", "max_distance", "fare")),
]


def import_data():
    counts = []
    with closing(get_connection()) as conn:
        # All five tables update in one transaction; failures roll back all changes.
        with conn:
            with conn.cursor() as cursor:
                for table, keys, columns in TABLES:
                    with (DATA_DIR / f"{table}.csv").open(encoding="utf-8-sig", newline="") as file:
                        reader = csv.DictReader(file)
                        if tuple(reader.fieldnames or ()) != columns:
                            raise ValueError(f"Unexpected CSV columns in {table}.csv")
                        rows = [tuple(row[column] for column in columns) for row in reader]

                    non_keys = [column for column in columns if column not in keys]
                    statement = sql.SQL(
                        "INSERT INTO public.{} ({}) VALUES ({}) ON CONFLICT ({}) "
                    ).format(
                        sql.Identifier(table),
                        sql.SQL(", ").join(map(sql.Identifier, columns)),
                        sql.SQL(", ").join(sql.Placeholder() for _ in columns),
                        sql.SQL(", ").join(map(sql.Identifier, keys)),
                    )
                    if non_keys:
                        statement += sql.SQL("DO UPDATE SET {}").format(
                            sql.SQL(", ").join(
                                sql.SQL("{} = EXCLUDED.{}").format(
                                    sql.Identifier(column), sql.Identifier(column)
                                )
                                for column in non_keys
                            )
                        )
                    else:
                        statement += sql.SQL("DO NOTHING")

                    cursor.executemany(statement, rows)
                    counts.append((table, len(rows)))

    for table, count in counts:
        print(f"Processed {count} CSV rows in {table}")
    print("All CSV files processed successfully!")


if __name__ == "__main__":
    import_data()
