import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Brain, Upload, History, Bus, LogOut } from "lucide-react";

function AdminLayout() {
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/predict", label: "AI Prediction", icon: Brain },
    { to: "/upload", label: "Upload Dataset", icon: Upload },
    { to: "/history", label: "History", icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">
      <aside className="w-72 hidden md:flex flex-col p-6 bg-white/10 backdrop-blur-xl border-r border-white/10">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-12 w-12 rounded-2xl bg-emerald-400 flex items-center justify-center text-slate-950">
            <Bus />
          </div>
          <div>
            <h1 className="font-bold text-xl">TransitAI</h1>
            <p className="text-sm text-slate-300">Kenya Transport</p>
          </div>
        </div>

        <nav className="space-y-3 flex-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl transition ${
                  isActive
                    ? "bg-emerald-400 text-slate-950 font-semibold"
                    : "text-slate-300 hover:bg-white/10"
                }`
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-300 hover:bg-red-500/20">
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="flex-1 p-6 md:p-10 bg-[radial-gradient(circle_at_top_right,#064e3b,transparent_35%),radial-gradient(circle_at_bottom_left,#1e3a8a,transparent_30%)]">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;