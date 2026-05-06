import { useState } from "react";
import API from "../services/api";
import { Brain } from "lucide-react";

function PredictRevenue() {
  const [form, setForm] = useState({
    distance_km: "",
    fare: "",
    fuel_cost: "",
    num_trips: "",
    peak_period: "1",
    terrain_difficulty: "1",
    driver_aggression: "0",
    weather_impact: "0",
    traffic_impact: "1",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predict = async () => {
    const payload = {
      distance_km: Number(form.distance_km),
      fare: Number(form.fare),
      fuel_cost: Number(form.fuel_cost),
      num_trips: Number(form.num_trips),
      peak_period: Number(form.peak_period),
      terrain_difficulty: Number(form.terrain_difficulty),
      driver_aggression: Number(form.driver_aggression),
      weather_impact: Number(form.weather_impact),
      traffic_impact: Number(form.traffic_impact),
    };

    try {
      const res = await API.post("/predict", payload);
      setResult(res.data.predicted_revenue);
    } catch (error) {
      console.error("Prediction failed:", error);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold">AI Revenue Prediction</h1>
      <p className="text-slate-300 mt-2">
        Enter route details and let the model estimate expected revenue.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-4">
          <div className="text-xs font-semibold text-emerald-300 mb-2">📍 Route Details</div>
          {["distance_km", "fare", "fuel_cost", "num_trips"].map((field) => (
            <input
              key={field}
              name={field}
              onChange={handleChange}
              type="number"
              className="w-full px-5 py-4 rounded-2xl bg-slate-950/70 border border-white/10 outline-none text-sm"
              placeholder={field.replace("_", " ").toUpperCase()}
            />
          ))}

          <select
            name="peak_period"
            onChange={handleChange}
            className="w-full px-5 py-4 rounded-2xl bg-slate-950/70 border border-white/10 outline-none text-sm"
          >
            <option value="1">Peak Period</option>
            <option value="0">Off Peak</option>
          </select>

          <div className="text-xs font-semibold text-blue-300 mt-6 mb-2">🏔️ Terrain & Behavior</div>
          <select
            name="terrain_difficulty"
            onChange={handleChange}
            className="w-full px-5 py-4 rounded-2xl bg-slate-950/70 border border-white/10 outline-none text-sm"
          >
            <option value="0">Flat Terrain (0)</option>
            <option value="1">Medium Hills (1)</option>
            <option value="2">Steep Mountains (2)</option>
            <option value="3">Very Steep (3)</option>
          </select>

          <select
            name="driver_aggression"
            onChange={handleChange}
            className="w-full px-5 py-4 rounded-2xl bg-slate-950/70 border border-white/10 outline-none text-sm"
          >
            <option value="-2">Smooth Driver (-2)</option>
            <option value="-1">Moderate Driver (-1)</option>
            <option value="0">Normal Driver (0)</option>
            <option value="1">Aggressive Driver (+1)</option>
            <option value="2">Very Aggressive (+2)</option>
          </select>

          <div className="text-xs font-semibold text-orange-300 mt-6 mb-2">☁️ Conditions</div>
          <select
            name="weather_impact"
            onChange={handleChange}
            className="w-full px-5 py-4 rounded-2xl bg-slate-950/70 border border-white/10 outline-none text-sm"
          >
            <option value="0">Clear Weather (0)</option>
            <option value="1">Cloudy (1)</option>
            <option value="2">Rainy (2)</option>
          </select>

          <select
            name="traffic_impact"
            onChange={handleChange}
            className="w-full px-5 py-4 rounded-2xl bg-slate-950/70 border border-white/10 outline-none text-sm"
          >
            <option value="0">Low Traffic (0)</option>
            <option value="1">Moderate Traffic (1)</option>
            <option value="2">High Traffic (2)</option>
            <option value="3">Very High Traffic (3)</option>
          </select>

          <button
            onClick={predict}
            className="w-full py-4 rounded-2xl bg-emerald-400 text-slate-950 font-bold hover:bg-emerald-300"
          >
            Predict Revenue
          </button>
        </div>

        <div className="bg-slate-950/80 border border-white/10 rounded-3xl p-8 flex flex-col justify-center items-center text-center">
          <Brain size={60} className="text-emerald-300 mb-4" />
          <p className="text-slate-300">Predicted Revenue</p>
          <h2 className="text-5xl font-bold mt-3">
            {result ? `KES ${Math.round(result).toLocaleString()}` : "KES 0"}
          </h2>
          {result && (
            <div className="mt-6 pt-6 border-t border-white/10 text-left text-sm w-full">
              <p className="text-slate-300 mb-2">📊 Factors Applied:</p>
              <ul className="text-slate-400 space-y-1">
                <li>🏔️ Terrain: {["Flat", "Medium", "Steep", "Very Steep"][form.terrain_difficulty] || "N/A"}</li>
                <li>🚗 Driver: {form.driver_aggression < 0 ? "Smooth" : form.driver_aggression > 0 ? "Aggressive" : "Normal"}</li>
                <li>☁️ Weather: {["Clear", "Cloudy", "Rainy"][form.weather_impact] || "N/A"}</li>
                <li>🚦 Traffic: {["Low", "Moderate", "High", "Very High"][form.traffic_impact] || "N/A"}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PredictRevenue;