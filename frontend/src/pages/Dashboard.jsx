import {
  Bus,
  Users,
  Banknote,
  Clock,
  TrendingUp,
  Activity,
  Search,
  Bell,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({});
  const [revenueData, setRevenueData] = useState([]);
  const [routeData, setRouteData] = useState([]);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      try {
        const [statsResponse, chartResponse, tripsResponse] = await Promise.all([
          API.get("/stats"),
          API.get("/chart"),
          API.get("/trips"),
        ]);

        if (!active) {
          return;
        }

        setStats(statsResponse.data);
        setRevenueData(chartResponse.data);
        setRouteData(tripsResponse.data);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
        console.log("API base URL:", API.defaults.baseURL);
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const statCards = [
    {
      title: "Revenue Today",
      value: stats.revenue_today ? `KES ${Number(stats.revenue_today).toLocaleString()}` : "KES 34,500",
      icon: Banknote,
      color: "bg-blue-600",
    },
    {
      title: "Passengers",
      value: stats.passengers ? Number(stats.passengers).toLocaleString() : "4,200",
      icon: Users,
      color: "bg-orange-500",
    },
    {
      title: "Active Routes",
      value: stats.active_routes ? Number(stats.active_routes).toLocaleString() : "128",
      icon: Bus,
      color: "bg-emerald-500",
    },
    {
      title: "Avg Delay",
      value: stats.avg_delay ? `${Number(stats.avg_delay).toFixed(0)} mins` : "18 mins",
      icon: Clock,
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900 p-6">
      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm text-slate-400 font-medium">Dashboard</p>
          <h1 className="text-3xl font-black text-slate-900">
            Transport AI Overview
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 bg-white px-4 py-3 rounded-2xl shadow-sm">
            <Search size={18} className="text-slate-400" />
            <input
              placeholder="Search routes..."
              className="outline-none text-sm bg-transparent"
            />
          </div>

          <button className="h-12 w-12 bg-white rounded-2xl shadow-sm flex items-center justify-center">
            <Bell size={20} />
          </button>

          <div className="h-12 w-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
            A
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-5">
        {statCards.map(({ title, value, icon: Icon, color }) => (
          <div
            key={title}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div className={`h-12 w-12 ${color} rounded-2xl flex items-center justify-center text-white`}>
                <Icon size={22} />
              </div>
              <span className="text-xs bg-green-50 text-green-600 px-3 py-1 rounded-full font-bold">
                +12%
              </span>
            </div>

            <p className="text-slate-400 text-sm mt-5">{title}</p>
            <h2 className="text-2xl font-black mt-1">{value}</h2>
          </div>
        ))}
      </div>

      {/* MAIN CHART AREA */}
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-black">Revenue Analytics</h2>
              <p className="text-sm text-slate-400">
                Weekly predicted route revenue
              </p>
            </div>

            <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
              <TrendingUp size={18} />
              Growing
            </div>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={revenueData}>
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={4}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-blue-600 rounded-3xl p-6 shadow-sm text-white relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/10 rounded-full" />
          <div className="absolute -left-10 bottom-0 w-40 h-40 bg-white/10 rounded-full" />

          <div className="relative">
            <Activity size={36} />
            <h2 className="text-2xl font-black mt-6">AI Insight</h2>
            <p className="text-blue-100 text-sm mt-4 leading-6">
              Peak hours generate higher revenue. Routes from Nairobi CBD to
              satellite towns show stronger passenger demand.
            </p>

            <div className="mt-8 bg-white/15 rounded-2xl p-4">
              <p className="text-sm text-blue-100">Best Route Today</p>
              <h3 className="text-xl font-black mt-1">
                {routeData[0]?.route || "CBD - Githurai"}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-black mb-5">Route Demand</h2>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={routeData}>
              <XAxis dataKey="route" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="demand" fill="#2563eb" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-black mb-5">Top Performing Routes</h2>

          {routeData.map(({ route, revenue, demand }) => (
            <div
              key={route}
              className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0"
            >
              <div>
                <h3 className="font-bold">{route}</h3>
                <p className="text-sm text-slate-400">{Number(demand).toLocaleString()} passengers</p>
              </div>

              <p className="font-black text-blue-600">KES {Number(revenue).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;