import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  PhoneCall,
  BarChart3,
  Activity,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  Home,
  ArrowLeft,
} from "lucide-react";
import MetricCards from "../components/dashboard/MetricCards";
import Charts from "../components/dashboard/Charts";
import ActivityFeed from "../components/dashboard/ActivityFeed";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Leads" },
  { icon: PhoneCall, label: "Calls" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Activity, label: "Activity" },
  { icon: Settings, label: "Settings" },
];

export default function Dashboard() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-dark grid-bg flex">
      {/* Sidebar — Desktop */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden lg:flex flex-col glass rounded-none border-r border-white/5 h-screen sticky top-0 overflow-hidden"
      >
        {/* Logo */}
        <div className="p-4 flex items-center gap-3 border-b border-white/5 min-h-[64px]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-matrix to-teal flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-dark" strokeWidth={3} />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="font-mono font-bold text-sm whitespace-nowrap overflow-hidden"
              >
                ZAPFLOW<span className="text-matrix">.AI</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  item.active
                    ? "bg-matrix/10 text-matrix border border-matrix/20"
                    : "text-white/40 hover:text-white/70 hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-4 border-t border-white/5 flex items-center justify-center text-white/30 hover:text-white/60 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="glass rounded-none border-b border-white/5 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-matrix transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to site</span>
            </Link>
            <div className="h-4 w-px bg-white/10 hidden sm:block" />
            <h1 className="font-mono font-semibold text-sm sm:text-base">
              AI Agent Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="pill text-[10px] !bg-yellow-500/10 !text-yellow-400 !border-yellow-500/20">
              ⚠️ Demo Data
            </span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-matrix to-teal flex items-center justify-center">
              <span className="text-xs font-bold text-dark">K</span>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="flex-1 p-4 sm:p-6 space-y-4 pb-24 lg:pb-6">
          <MetricCards />
          <Charts />
          <ActivityFeed />
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 glass rounded-none border-t border-white/5 flex items-center justify-around py-2 z-50">
          {sidebarItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] ${
                  item.active ? "text-matrix" : "text-white/30"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
