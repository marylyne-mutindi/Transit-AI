"""Train the revenue prediction model from the transport dataset."""

# pyright: reportMissingImports=false, reportMissingModuleSource=false

from pathlib import Path

import joblib
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split


def pick_column(dataframe: pd.DataFrame, candidates: list[str]) -> str:
    for column_name in candidates:
        if column_name in dataframe.columns:
            return column_name
    raise KeyError(f"None of these columns were found: {candidates}")


BASE_DIR = Path(__file__).resolve().parents[2]
DATASET_PATH = BASE_DIR / "dataset" / "kenya_public_transport_full_dataset.csv"
MODEL_PATH = Path(__file__).resolve().with_name("revenue_model.pkl")

# Load dataset
df = pd.read_csv(DATASET_PATH)

# Features (input)
feature_columns = {
    "distance_km": pick_column(df, ["distance_km", "distance_km_x", "distance_km_y"]),
    "fare": pick_column(df, ["fare", "average_fare_kes"]),
    "fuel_cost": pick_column(df, ["fuel_cost", "fuel_cost_kes"]),
    "num_trips": pick_column(df, ["num_trips", "number_of_trips"]),
    "peak_period": pick_column(df, ["peak_period"]),
}

X = df[list(feature_columns.values())].rename(columns={
    value: key for key, value in feature_columns.items()
})

# ============ TERRAIN & DRIVING BEHAVIOR FEATURES ============

# 1. TERRAIN ESTIMATION: derived from route distance class & delays
distance_class = pick_column(df, ["route_distance_class_x", "route_distance_class"])
terrain_map = {"short": 0, "medium": 1, "long": 2}
df["terrain_difficulty"] = df[distance_class].map(terrain_map).fillna(1)

# Mountainous routes have higher delay-per-km
df["delay_per_km"] = df["delay_minutes"] / (df[feature_columns["distance_km"]] + 0.1)
df["terrain_difficulty"] = df["terrain_difficulty"] + (df["delay_per_km"] / df["delay_per_km"].max())

# 2. DRIVER AGGRESSION: Inferred from fuel efficiency
fuel_col = feature_columns["fuel_cost"]
dist_col = feature_columns["distance_km"]
df["fuel_per_km"] = df[fuel_col] / (df[dist_col] + 0.1)
df["driver_aggression"] = (df["fuel_per_km"] - df["fuel_per_km"].mean()) / (df["fuel_per_km"].std() + 0.01)
df["driver_aggression"] = df["driver_aggression"].clip(-3, 3)

# 3. ENVIRONMENTAL CONDITIONS
weather_map = {"clear": 0, "cloudy": 1, "rainy": 2}
traffic_map = {"low": 0, "moderate": 1, "high": 2, "very_high": 3}
df["weather_impact"] = df.get("weather", "clear").map(weather_map).fillna(0)
df["traffic_impact"] = df.get("traffic_level", "moderate").map(traffic_map).fillna(1)

# Add new features to X
X["terrain_difficulty"] = df["terrain_difficulty"]
X["driver_aggression"] = df["driver_aggression"]
X["weather_impact"] = df["weather_impact"]
X["traffic_impact"] = df["traffic_impact"]

# Target (what we predict)
y = df["expected_revenue_kes"]

# Convert categorical (peak_period)
X = pd.get_dummies(X, columns=["peak_period"], drop_first=False)

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
)

# Train model
model = RandomForestRegressor(random_state=42)
model.fit(X_train, y_train)

# Save model
joblib.dump(model, MODEL_PATH)

print("✅ Model trained and saved!")
print(f"\n📊 Model Features ({X.shape[1]} total):")
print("   Base Features:")
print("   - distance_km, fare, fuel_cost, num_trips, peak_period")
print("   Terrain & Behavior (NEW):")
print("   - terrain_difficulty (0-3: flat terrain → steep mountains)")
print("   - driver_aggression (-3 to +3: smooth driver → aggressive driver)")
print("   - weather_impact (0-2: clear → rainy)")
print("   - traffic_impact (0-3: low → very high)")
print(f"\n💡 Model Accuracy on test set: {model.score(X_test, y_test):.2%}")