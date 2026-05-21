import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Activity,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Bell,
  Settings,
  LogOut,
  Clock,
  LayoutDashboard,
  LineChart,
  Database,
  FileText,
  ChevronRight,
  Brain,
} from "lucide-react";

import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";
import { AnalyticsTab } from "./dashboard/AnalyticsTab";
import { MachinesTab } from "./dashboard/MachinesTab";
import { ReportsTab } from "./dashboard/ReportsTab";

// ─── Palette ────────────────────────────────────────────────────────────────
// Moon      #F7F2EB  warm cream — page bg, card surfaces
// China     #7096D1  periwinkle — primary, active nav, KPI hero
// china-dk  #5578B8  hover / pressed
// china-lt  #EEF2FB  tinted bg for secondary KPIs, highlights
// ink       #2C2C3A  headings, primary text
// slate     #7B7B91  muted / secondary text
// border    #DDD8D0  dividers, card borders
// status-g  #6AB187  machine ok
// status-y  #C9A96E  machine warning
// status-r  #C96B55  machine critical
// ─────────────────────────────────────────────────────────────────────────────

interface MachineData {
  name: string;
  status: "green" | "yellow" | "red";
  vibration: number;
  temperature: number;
  current: number;
  rul: number;
  image: string;
}

interface Alert {
  id: string;
  machine: string;
  severity: "high" | "medium" | "resolved";
  cause: string;
  timestamp: string;
}

interface AIModel {
  name: string;
  accuracy: number;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeNav, setActiveNav] = useState("overview");

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const machines: MachineData[] = [
    {
      name: "Centrifugal Pump P-101",
      status: "green",
      vibration: 3.2,
      temperature: 68,
      current: 42,
      rul: 87,
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1200",
    },
    {
      name: "High-Speed Mixer M-202",
      status: "yellow",
      vibration: 7.8,
      temperature: 78,
      current: 51,
      rul: 42,
      image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1200",
    },
    {
      name: "Spray Dryer SD-301",
      status: "red",
      vibration: 9.4,
      temperature: 86,
      current: 57,
      rul: 12,
      image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200",
    },
    {
      name: "Air Compressor C-401",
      status: "green",
      vibration: 2.9,
      temperature: 65,
      current: 38,
      rul: 91,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200",
    },
  ];

  const alerts: Alert[] = [
    {
      id: "A001",
      machine: "Spray Dryer SD-301",
      severity: "high",
      cause: "Bearing wear detected (XGBoost: 94.2% confidence)",
      timestamp: "14:32:18",
    },
    {
      id: "A002",
      machine: "High-Speed Mixer M-202",
      severity: "medium",
      cause: "Temperature trending upward (LSTM prediction)",
      timestamp: "13:15:42",
    },
    {
      id: "A003",
      machine: "Centrifugal Pump P-101",
      severity: "resolved",
      cause: "Scheduled maintenance completed",
      timestamp: "11:08:21",
    },
  ];

  const oeeData = [
    { machine: "Pump P-101",       oee: 94 },
    { machine: "Mixer M-202",      oee: 78 },
    { machine: "Dryer SD-301",     oee: 65 },
    { machine: "Compressor C-401", oee: 96 },
  ];

  const aiModels: AIModel[] = [
    { name: "Isolation Forest",  accuracy: 94.2 },
    { name: "LSTM Predictor",    accuracy: 91.7 },
    { name: "XGBoost + SHAP",    accuracy: 88.9 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "green":  return "#6AB187";
      case "yellow": return "#C9A96E";
      case "red":    return "#C96B55";
      default:       return "#7B7B91";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":     return "#C96B55";
      case "medium":   return "#C9A96E";
      case "resolved": return "#6AB187";
      default:         return "#7B7B91";
    }
  };

  const navItems = [
    { id: "overview",  label: "Overview",  icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: "analytics", label: "Analytics", icon: <LineChart className="w-5 h-5" /> },
    { id: "machines",  label: "Machines",  icon: <Database className="w-5 h-5" /> },
    { id: "reports",   label: "Reports",   icon: <FileText className="w-5 h-5" /> },
  ];

  return (
    <div
      className="min-h-screen flex overflow-hidden"
      style={{
        background: "#F7F2EB",
        color: "#2C2C3A",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >

      {/* ── SIDEBAR ──────────────────────────────────────────────────────── */}
      <aside
        className="w-64 flex flex-col"
        style={{
          background: "rgba(247,242,235,0.92)",
          backdropFilter: "blur(24px)",
          borderRight: "1px solid #DDD8D0",
        }}
      >
        {/* Logo */}
        <div
          className="p-6"
          style={{ borderBottom: "1px solid #DDD8D0" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #7096D1 0%, #A0B8E3 100%)",
                boxShadow: "0 6px 18px rgba(112,150,209,0.30)",
              }}
            >
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1
                className="text-xl tracking-widest uppercase"
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontWeight: 400,
                  color: "#2C2C3A",
                  letterSpacing: "0.18em",
                }}
              >
                PRISM
              </h1>
              <p className="text-xs" style={{ color: "#7B7B91" }}>
                Kerry Group Cikarang
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 overflow-y-auto min-h-0">
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200"
                style={{
                  background: active
                    ? "linear-gradient(135deg, #7096D1 0%, #A0B8E3 100%)"
                    : "transparent",
                  color: active ? "#FFFFFF" : "#7B7B91",
                  boxShadow: active ? "0 6px 18px rgba(112,150,209,0.25)" : "none",
                  fontWeight: 600,
                  fontSize: 14,
                  border: "none",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(112,150,209,0.08)";
                    (e.currentTarget as HTMLButtonElement).style.color = "#2C2C3A";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = "#7B7B91";
                  }
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4" style={{ borderTop: "1px solid #DDD8D0" }}>
          <div
            className="flex items-center justify-between p-3 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid #DDD8D0",
            }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
                style={{ background: "#EEF2FB", color: "#7096D1" }}
              >
                {user?.name?.charAt(0) || "U"}
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "#2C2C3A" }}>
                  {user?.name || "Plant Operator"}
                </p>
                <p className="text-xs" style={{ color: "#7B7B91", fontSize: 10 }}>
                  {user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: "#7B7B91" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(112,150,209,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "#7096D1";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#7B7B91";
              }}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ── MAIN ─────────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* Topbar */}
        <div
          className="sticky top-0 z-20 px-8 py-5 flex items-center justify-between"
          style={{
            background: "rgba(247,242,235,0.80)",
            backdropFilter: "blur(24px)",
            borderBottom: "1px solid #DDD8D0",
          }}
        >
          <div>
            <h1
              className="text-3xl mb-1"
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontWeight: 400,
                color: "#2C2C3A",
              }}
            >
              Dashboard Overview
            </h1>
            <div className="flex items-center gap-3 text-sm" style={{ color: "#7B7B91" }}>
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "#6AB187" }}
                />
                <span>Live Monitoring</span>
              </div>
              <span>·</span>
              <span className="font-mono text-xs">
                {currentTime.toLocaleTimeString("id-ID")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[Bell, Settings].map((Icon, i) => (
              <button
                key={i}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #DDD8D0",
                  color: "#7096D1",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#EEF2FB";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#7096D1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#FFFFFF";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#DDD8D0";
                }}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto px-8 py-6">

          {activeNav === "analytics" ? (
            <AnalyticsTab />
          ) : activeNav === "machines" ? (
            <MachinesTab />
          ) : activeNav === "reports" ? (
            <ReportsTab />
          ) : (
            <>
              {/* ── KPI CARDS ── */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

                {/* KPI 1 — Overall OEE */}
                <div
                  className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #DDD8D0",
                    boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-3" style={{ color: "#7B7B91" }}>
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-xs font-medium">Overall OEE</span>
                  </div>
                  <h2 className="text-4xl mb-1" style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400, color: "#2C2C3A" }}>
                    83.2%
                  </h2>
                  <p className="text-xs" style={{ color: "#6AB187" }}>
                    ↑ 5.2% from last week
                  </p>
                </div>

                {/* KPI 2 — Downtime */}
                <div
                  className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #DDD8D0",
                    boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-3" style={{ color: "#7B7B91" }}>
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-medium">Downtime</span>
                  </div>
                  <h2 className="text-4xl mb-1" style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400, color: "#2C2C3A" }}>
                    3.2 hrs
                  </h2>
                  <p className="text-xs" style={{ color: "#7B7B91" }}>This week (↓ 45% vs. baseline)</p>
                </div>

                {/* KPI 3 — Active Alerts */}
                <div
                  className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #DDD8D0",
                    boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-3" style={{ color: "#7B7B91" }}>
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-medium">Active Alerts</span>
                  </div>
                  <h2 className="text-4xl mb-1" style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400, color: "#2C2C3A" }}>
                    2
                  </h2>
                  <p className="text-xs">
                    <span style={{ color: "#C96B55" }}>1 High</span>
                    {" · "}
                    <span style={{ color: "#C9A96E" }}>1 Medium</span>
                  </p>
                </div>

                {/* KPI 4 — Cost Saved */}
                <div
                  className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #DDD8D0",
                    boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-3" style={{ color: "#7B7B91" }}>
                    <DollarSign className="w-4 h-4" />
                    <span className="text-xs font-medium">Cost Saved (YTD)</span>
                  </div>
                  <h2 className="text-4xl mb-1" style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400, color: "#2C2C3A" }}>
                    $2.3M
                  </h2>
                  <p className="text-xs" style={{ color: "#7B7B91" }}>vs. reactive maintenance</p>
                </div>
              </div>

              {/* ── MACHINE CARDS ── */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2
                    className="text-xl"
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontWeight: 400,
                      color: "#2C2C3A",
                    }}
                  >
                    Critical Asset Health
                  </h2>
                  <button
                    className="flex items-center gap-1 text-xs font-semibold transition-all"
                    style={{ color: "#7096D1" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#5578B8")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#7096D1")}
                  >
                    View all <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

                {/* 4-column grid for machine cards */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                  {machines.map((machine, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #DDD8D0",
                        boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                      }}
                    >
                      {/* Image */}
                      <div className="relative h-44 overflow-hidden">
                        <ImageWithFallback
                          src={machine.image}
                          alt={machine.name}
                          className="w-full h-full object-cover grayscale hover:scale-105 transition-transform duration-500"
                        />
                        {/* Status dot */}
                        <div className="absolute top-3 right-3">
                          <span
                            className="w-2.5 h-2.5 rounded-full block"
                            style={{
                              background: getStatusColor(machine.status),
                              boxShadow: `0 0 6px ${getStatusColor(machine.status)}`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="p-4">
                        <h3
                          className="text-sm font-semibold mb-3"
                          style={{ color: "#2C2C3A" }}
                        >
                          {machine.name}
                        </h3>

                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {[
                            { label: "Vibration", value: `${machine.vibration} mm/s` },
                            { label: "Temp",      value: `${machine.temperature}°C` },
                            { label: "Current",   value: `${machine.current}A` },
                          ].map(({ label, value }) => (
                            <div key={label}>
                              <p className="text-xs mb-0.5" style={{ color: "#7B7B91" }}>{label}</p>
                              <p className="text-sm font-bold" style={{ color: "#2C2C3A" }}>{value}</p>
                            </div>
                          ))}
                        </div>

                        <div
                          className="pt-3 flex items-center justify-between"
                          style={{ borderTop: "1px solid #DDD8D0" }}
                        >
                          <span className="text-xs" style={{ color: "#7B7B91" }}>RUL</span>
                          <span
                            className="text-sm font-bold"
                            style={{
                              color:
                                machine.rul < 30 ? "#C96B55"
                                : machine.rul < 60 ? "#C9A96E"
                                : "#6AB187",
                            }}
                          >
                            {machine.rul} days
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── BOTTOM ROW ── */}
              <div className="grid lg:grid-cols-3 gap-4">

                {/* Alerts */}
                <div
                  className="lg:col-span-2 rounded-2xl p-6"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #DDD8D0",
                    boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                  }}
                >
                  <h2
                    className="text-lg mb-5"
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontWeight: 400,
                      color: "#2C2C3A",
                    }}
                  >
                    Active Alerts
                  </h2>
                  <div className="space-y-2">
                    {alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-center gap-3 p-3 rounded-xl transition-all"
                        style={{ background: "#F7F2EB" }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLDivElement).style.background = "#EEF2FB")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLDivElement).style.background = "#F7F2EB")
                        }
                      >
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: getSeverityColor(alert.severity) }}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold mb-0.5" style={{ color: "#2C2C3A" }}>
                            {alert.machine}
                          </p>
                          <p className="text-xs" style={{ color: "#7B7B91" }}>
                            {alert.cause}
                          </p>
                        </div>
                        <span
                          className="text-xs font-mono flex-shrink-0"
                          style={{ color: "#7B7B91" }}
                        >
                          {alert.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right column — OEE + AI Models */}
                <div className="flex flex-col gap-4">

                  {/* OEE Performance */}
                  <div
                    className="rounded-2xl p-6"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #DDD8D0",
                      boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                    }}
                  >
                    <h2
                      className="text-lg mb-4"
                      style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontWeight: 400,
                        color: "#2C2C3A",
                      }}
                    >
                      OEE Performance
                    </h2>
                    <div className="space-y-3">
                      {oeeData.map((item, idx) => (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs" style={{ color: "#7B7B91" }}>
                              {item.machine}
                            </span>
                            <span className="text-xs font-bold" style={{ color: "#2C2C3A" }}>
                              {item.oee}%
                            </span>
                          </div>
                          <div
                            className="h-2 rounded-full overflow-hidden"
                            style={{ background: "#EEF2FB" }}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${item.oee}%`,
                                background: "linear-gradient(90deg, #A0B8E3 0%, #7096D1 100%)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Models */}
                  <div
                    className="rounded-2xl p-6"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #DDD8D0",
                      boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Brain className="w-4 h-4" style={{ color: "#7096D1" }} />
                      <h2
                        className="text-lg"
                        style={{
                          fontFamily: "'DM Serif Display', Georgia, serif",
                          fontWeight: 400,
                          color: "#2C2C3A",
                        }}
                      >
                        AI Models
                      </h2>
                    </div>
                    <div className="space-y-3">
                      {aiModels.map((model, idx) => (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs" style={{ color: "#7B7B91" }}>
                              {model.name}
                            </span>
                            <span className="text-xs font-bold" style={{ color: "#2C2C3A" }}>
                              {model.accuracy}%
                            </span>
                          </div>
                          <div
                            className="h-2 rounded-full overflow-hidden"
                            style={{ background: "#EEF2FB" }}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${model.accuracy}%`,
                                background: "linear-gradient(90deg, #A0B8E3 0%, #5578B8 100%)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
