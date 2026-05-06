from pathlib import Path

import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .ml.predict import predict_revenue

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost", "http://127.0.0.1"],
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATASET_PATH = Path(__file__).resolve().parents[1] / "dataset" / "kenya_public_transport_full_dataset.csv"
DATAFRAME = pd.read_csv(DATASET_PATH)

@app.get("/")
def home():
    return {"message": "Kenya Transport AI Running 🚐"}


@app.get("/stats")
def stats():
    return {
        "revenue_today": float(DATAFRAME["expected_revenue_kes"].head(1).iloc[0]),
        "passengers": int(DATAFRAME["expected_passengers"].sum()),
        "active_routes": int(DATAFRAME["route_id"].nunique()),
        "avg_delay": float(DATAFRAME["delay_minutes"].mean()),
    }


@app.get("/chart")
def chart():
    day_order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    aggregated = (
        DATAFRAME.groupby("day_of_week", dropna=False)["expected_revenue_kes"]
        .sum()
        .reindex(day_order)
        .fillna(0)
    )

    return [
        {"day": day[:3], "revenue": float(value)}
        for day, value in aggregated.items()
    ]


@app.get("/trips")
def trips():
    top_routes = (
        DATAFRAME.assign(
            route_label=DATAFRAME["route_short_name_x"].astype(str)
            + " - "
            + DATAFRAME["destination_x"].astype(str)
        )
        .groupby("route_label", as_index=False)
        .agg(
            revenue=("expected_revenue_kes", "sum"),
            passengers=("expected_passengers", "sum"),
            delay=("delay_minutes", "mean"),
        )
        .sort_values("revenue", ascending=False)
        .head(4)
    )

    return [
        {
            "route": row.route_label,
            "revenue": float(row.revenue),
            "demand": int(row.passengers),
        }
        for row in top_routes.itertuples(index=False)
    ]

@app.post("/predict")
def predict(data: dict):
    result = predict_revenue(data)
    return {"predicted_revenue": round(float(result), 2)}