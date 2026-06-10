import { Link, NavLink, Outlet } from "react-router-dom";

import {
  BriefcaseBusiness,
  FileText,
  Gauge,
  LogOut,
  User,
  MessagesSquare,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const nav = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: Gauge,
  },
  {
    to: "/resume-analyzer",
    label: "Resume Analyzer",
    icon: FileText,
  },
  {
    to: "/interview-prep",
    label: "Interview Prep",
    icon: MessagesSquare,
  },
  {
    to: "/job-tracker",
    label: "Job Tracker",
    icon: BriefcaseBusiness,
  },
  {
    to: "/profile",
    label: "Profile",
    icon: User,
  },
];

const AppLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-slate-950/70 p-6 backdrop-blur-xl lg:block">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 shadow-xl">
            <Sparkles size={22} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-black">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                CareerPilot AI
              </span>
            </h1>

            <p className="text-xs text-slate-500">Premium Edition</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="mt-10 space-y-3">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white shadow-lg"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User Card */}
        <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <h3 className="font-semibold text-white">{user?.name}</h3>

              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 py-2 text-red-400 transition hover:bg-red-500/20"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-cyan-400">
                Workspace
              </p>

              <h2 className="text-lg font-bold text-white">
                Welcome back,
                {user?.name || "User"}
              </h2>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
                CareerPilot AI
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="mx-auto max-w-7xl p-6">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-white/10 bg-slate-950/90 backdrop-blur-xl lg:hidden">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 text-[10px] transition ${
                isActive ? "text-cyan-400" : "text-slate-500"
              }`
            }
          >
            <Icon size={18} />
            <span>{label.split(" ")[0]}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default AppLayout;
