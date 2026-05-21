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
  Zap,
  Thermometer,
  LayoutDashboard,
  LineChart,
  Database,
  FileText,
  ChevronRight,
  Circle,
  Search,
  Filter,
  Download,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";
import { AnalyticsTab } from "./dashboard/AnalyticsTab";
import { MachinesTab } from "./dashboard/MachinesTab";
import { ReportsTab } from "./dashboard/ReportsTab";

interface MachineData {
  name: string;
  status: "green" | "yellow" | "red";
  vibration: number;
  vibrationMax: number;
  temperature: number;
  temperatureMax: number;
  current: number;
  currentMax: number;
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

export function DashboardPage() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeNav, setActiveNav] = useState("overview");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const machines: MachineData[] = [
    {
      name: "Centrifugal Pump P-101",
      status: "green",
      vibration: 3.2,
      vibrationMax: 10,
      temperature: 68,
      temperatureMax: 90,
      current: 42,
      currentMax: 60,
      rul: 87,
      image: "https://images.unsplash.com/photo-1765218933298-dc55fdfb517a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
    },
    {
      name: "High-Speed Mixer M-202",
      status: "yellow",
      vibration: 7.8,
      vibrationMax: 10,
      temperature: 78,
      temperatureMax: 90,
      current: 51,
      currentMax: 60,
      rul: 42,
      image: "https://images.unsplash.com/photo-1764114235916-74de69e6851f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
    },
    {
      name: "Spray Dryer SD-301",
      status: "red",
      vibration: 9.4,
      vibrationMax: 10,
      temperature: 86,
      temperatureMax: 90,
      current: 57,
      currentMax: 60,
      rul: 12,
      image: "https://images.unsplash.com/photo-1717386255773-1e3037c81788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
    },
    {
      name: "Air Compressor C-401",
      status: "green",
      vibration: 2.9,
      vibrationMax: 10,
      temperature: 65,
      temperatureMax: 90,
      current: 38,
      currentMax: 60,
      rul: 91,
      image: "https://images.unsplash.com/photo-1717386255785-59c670564341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
    },
  ];

  const alerts: Alert[] = [
    {
      id: "A001",
      machine: "Spray Dryer SD-301",
      severity: "high",
      cause: "Bearing wear detected (XGBoost: 94.2% confidence)",
      timestamp: "2026-04-28 14:32:18"
    },
    {
      id: "A002",
      machine: "High-Speed Mixer M-202",
      severity: "medium",
      cause: "Temperature trending upward (LSTM prediction)",
      timestamp: "2026-04-28 13:15:42"
    },
    {
      id: "A003",
      machine: "Centrifugal Pump P-101",
      severity: "resolved",
      cause: "Scheduled maintenance completed",
      timestamp: "2026-04-28 11:08:21"
    },
  ];

  const oeeData = [
    { machine: "Pump P-101", oee: 94 },
    { machine: "Mixer M-202", oee: 78 },
    { machine: "Dryer SD-301", oee: 65 },
    { machine: "Compressor C-401", oee: 96 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "green": return "var(--teal)";
      case "yellow": return "var(--amber)";
      case "red": return "#EF4444";
      default: return "var(--muted-gray)";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "#EF4444";
      case "medium": return "var(--amber)";
      case "resolved": return "var(--teal)";
      default: return "var(--muted-gray)";
    }
  };

  return (
    <div className="min-h-screen bg-white flex" style={{ fontFamily: 'var(--font-body)' }}>
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-[var(--border-gray)] flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-[var(--border-gray)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--teal)] rounded flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
              PRISM
            </span>
          </div>
          <div className="mt-2 text-xs" style={{ color: 'var(--muted-gray)' }}>
            Kerry Group Cikarang
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          {[
            { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-5 h-5" /> },
            { id: "analytics", label: "Analytics", icon: <LineChart className="w-5 h-5" /> },
            { id: "machines", label: "Machines", icon: <Database className="w-5 h-5" /> },
            { id: "reports", label: "Reports", icon: <FileText className="w-5 h-5" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                activeNav === item.id
                  ? "bg-[var(--electric-blue)]/10 text-[var(--electric-blue)]"
                  : "text-[var(--muted-gray)] hover:bg-[var(--off-white)] hover:text-[var(--near-black)]"
              }`}
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-[var(--border-gray)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--electric-blue)]/10 flex items-center justify-center text-[var(--electric-blue)]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <div className="text-sm" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, color: 'var(--near-black)' }}>
                  {user?.name || 'User'}
                </div>
                <div className="text-xs" style={{ color: 'var(--muted-gray)' }}>
                  {user?.email || ''}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-[var(--off-white)] rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4 text-[var(--muted-gray)]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-[var(--border-gray)] px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
              Dashboard Overview
            </h1>
            <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--muted-gray)' }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--teal)] animate-pulse"></div>
                <span>Live monitoring</span>
              </div>
              <span>•</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {currentTime.toLocaleString('id-ID', { timeStyle: 'medium' })}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-[var(--off-white)] rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-[var(--muted-gray)]" />
            </button>
            <button className="p-2 hover:bg-[var(--off-white)] rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-[var(--muted-gray)]" />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto bg-[var(--off-white)] p-8">
          {/* Render different content based on activeNav */}
          {activeNav === "analytics" ? (
            <AnalyticsTab />
          ) : activeNav === "machines" ? (
            <MachinesTab />
          ) : activeNav === "reports" ? (
            <ReportsTab />
          ) : (
            /* Overview Tab - Default */
            <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-[var(--muted-gray)]" />
                <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  Overall OEE
                </div>
              </div>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
                83.2%
              </div>
              <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--teal)' }}>
                ↑ 5.2% from last week
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-[var(--muted-gray)]" />
                <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  Downtime
                </div>
              </div>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
                3.2 hrs
              </div>
              <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                This week (↓ 45% vs. baseline)
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-[var(--muted-gray)]" />
                <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  Active Alerts
                </div>
              </div>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
                2
              </div>
              <div className="text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                <span className="text-red-500">1 High</span> · <span className="text-[var(--amber)]">1 Medium</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-[var(--muted-gray)]" />
                <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  Cost Saved (YTD)
                </div>
              </div>
              <div className="text-3xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
                $2.3M
              </div>
              <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                vs. reactive maintenance
              </div>
            </div>
          </div>

          {/* Critical Asset Health */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                Critical Asset Health
              </h3>
              <button className="text-sm text-[var(--electric-blue)] hover:underline flex items-center gap-1" style={{ fontFamily: 'var(--font-body)' }}>
                View all
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Horizontal Scrolling Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              {machines.map((machine, idx) => (
                <div key={idx} className="bg-white rounded-lg border border-[var(--border-gray)] overflow-hidden flex-shrink-0 w-80">
                  <div className="relative h-40">
                    <ImageWithFallback
                      src={machine.image}
                      alt={machine.name}
                      className="w-full h-full object-cover grayscale"
                    />
                    <div className="absolute top-3 right-3">
                      <Circle
                        className="w-3 h-3"
                        fill={getStatusColor(machine.status)}
                        stroke="none"
                      />
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm mb-3" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--near-black)' }}>
                      {machine.name}
                    </h4>

                    <div className="grid grid-cols-3 gap-3 text-xs mb-3">
                      <div>
                        <div style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>Vibration</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                          {machine.vibration} mm/s
                        </div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>Temp</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                          {machine.temperature}°C
                        </div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>Current</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                          {machine.current}A
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-gray)] flex items-center justify-between">
                      <span className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                        RUL
                      </span>
                      <span
                        className="text-sm"
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 700,
                          color: machine.rul < 30 ? '#EF4444' : machine.rul < 60 ? 'var(--amber)' : 'var(--teal)'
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

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-3 gap-6">
            {/* Active Alerts */}
            <div className="lg:col-span-2 bg-white rounded-lg p-5 border border-[var(--border-gray)]">
              <h3 className="text-base mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                Active Alerts
              </h3>
              <div className="space-y-2">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--off-white)] transition-colors cursor-pointer"
                  >
                    <Circle
                      className="w-2 h-2 flex-shrink-0"
                      fill={getSeverityColor(alert.severity)}
                      stroke="none"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm mb-0.5" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, color: 'var(--near-black)' }}>
                        {alert.machine}
                      </div>
                      <p className="text-xs truncate" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                        {alert.cause}
                      </p>
                    </div>
                    <div className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted-gray)' }}>
                      {alert.timestamp.split(' ')[1]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* OEE & AI Models */}
            <div className="space-y-4">
              {/* OEE Breakdown */}
              <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
                <h3 className="text-base mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                  OEE Performance
                </h3>
                <div className="space-y-3">
                  {oeeData.map((item, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                          {item.machine}
                        </span>
                        <span className="text-sm" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                          {item.oee}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--electric-blue)]"
                          style={{ width: `${item.oee}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Model Accuracy */}
              <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
                <h3 className="text-base mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                  AI Models
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Isolation Forest", accuracy: 94.2, color: "var(--electric-blue)" },
                    { name: "LSTM Predictor", accuracy: 91.7, color: "var(--samsara-purple)" },
                    { name: "XGBoost + SHAP", accuracy: 88.9, color: "var(--teal)" },
                  ].map((model, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                          {model.name}
                        </span>
                        <span className="text-sm" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                          {model.accuracy}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${model.accuracy}%`,
                            backgroundColor: model.color
                          }}
                        ></div>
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
      </div>
    </div>
  );
}
