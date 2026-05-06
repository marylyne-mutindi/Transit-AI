"""Run revenue predictions with the trained transport model."""

# pyright: reportMissingImports=false, reportMissingModuleSource=false

from pathlib import Path

import joblib
import pandas as pd


MODEL_PATH = Path(__file__).resolve().with_name("revenue_model.pkl")
MODEL = joblib.load(MODEL_PATH)



def prepare_features(data: dict) -> pd.DataFrame:
    frame = pd.DataFrame([data])

    peak_period_value = frame.get("peak_period", pd.Series([0])).iloc[0]
    peak_period_is_one = int(bool(peak_period_value))

    features = pd.DataFrame(
        {
            "distance_km": [frame.get("distance_km", pd.Series([0])).iloc[0]],
            "fare": [frame.get("fare", pd.Series([0])).iloc[0]],
            "fuel_cost": [frame.get("fuel_cost", pd.Series([0])).iloc[0]],
            "num_trips": [frame.get("num_trips", pd.Series([0])).iloc[0]],
            "peak_period_0": [1 - peak_period_is_one],
            "peak_period_1": [peak_period_is_one],
            "terrain_difficulty": [frame.get("terrain_difficulty", pd.Series([1.0])).iloc[0]],
            "driver_aggression": [frame.get("driver_aggression", pd.Series([0.0])).iloc[0]],
            "weather_impact": [frame.get("weather_impact", pd.Series([0])).iloc[0]],
            "traffic_impact": [frame.get("traffic_impact", pd.Series([1])).iloc[0]],
        }
    )

    return features

def predict_revenue(data):
    df = prepare_features(data)
    # Ensure the DataFrame has the exact columns (names and order)
    expected = getattr(MODEL, "feature_names_in_", None)
    if expected is not None:
        df = df.reindex(columns=list(expected), fill_value=0)

    return MODEL.predict(df)[0]
