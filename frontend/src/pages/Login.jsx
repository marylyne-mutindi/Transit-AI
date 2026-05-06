import { useNavigate } from "react-router-dom";
import { Bus, Sparkles } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-5xl min-h-[620px] grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
        
        {/* LEFT SIDE */}
        <div className="relative bg-gradient-to-br from-indigo-700 via-blue-700 to-indigo-900 text-white p-10 flex flex-col justify-between overflow-hidden">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-52 h-52 bg-cyan-400/20 rounded-full blur-3xl" />

          <div className="relative">
            <div className="mb-16">
              <Sparkles size={46} className="text-white" />
            </div>

            <h1 className="text-4xl font-black leading-tight">
              Hello <br />
              TransitAI 👋
            </h1>

            <p className="mt-6 max-w-sm text-blue-100 text-sm leading-6">
              AI-powered public transport analytics for predicting revenue,
              passenger demand, delays and route performance in Kenya.
            </p>
          </div>

          <p className="relative text-xs text-blue-100">
            © 2026 TransitAI Kenya. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white text-slate-950 p-10 md:p-14 flex flex-col justify-center">
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-12">
              <Bus size={22} />
              <span className="font-bold">TransitAI</span>
            </div>

            <h2 className="text-2xl font-black">Welcome User </h2>
            <p className="text-sm text-slate-500 mt-2">
              Login to access your admin dashboard.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Email address
              </label>
              <input
                type="email"
                placeholder="Enter admin email"
                className="mt-2 w-full border-b border-slate-300 py-3 outline-none focus:border-indigo-700 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="mt-2 w-full border-b border-slate-300 py-3 outline-none focus:border-indigo-700 text-sm"
              />
            </div>

            <button
              onClick={() => navigate("/dashboard")}
              className="w-full bg-slate-950 text-white rounded-md py-3 text-sm font-bold hover:bg-indigo-700 transition mt-4"
            >
              Login Now
            </button>

            <button className="w-full border border-slate-200 rounded-md py-3 text-sm font-semibold hover:bg-slate-50">
              Sign in with Google
            </button>

            <p className="text-center text-xs text-slate-500">
              Forgot password?{" "}
              <span className="text-slate-950 font-bold cursor-pointer">
                Click here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;