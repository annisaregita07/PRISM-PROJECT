import {
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
} from "lucide-react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export function AnalyticsTab() {
  const trendData = [
    { month: "Jan", oee: 78, downtime: 8.2, alerts: 12 },
    { month: "Feb", oee: 81, downtime: 6.5, alerts: 9 },
    { month: "Mar", oee: 83, downtime: 5.1, alerts: 7 },
    { month: "Apr", oee: 83.2, downtime: 3.2, alerts: 4 },
  ];

  const machinePerformance = [
    { name: "Pump P-101", uptime: 97.2, mtbf: 720, mttr: 2.1 },
    { name: "Mixer M-202", uptime: 89.5, mtbf: 580, mttr: 3.8 },
    { name: "Dryer SD-301", uptime: 85.3, mtbf: 450, mttr: 5.2 },
    { name: "Compressor C-401", uptime: 98.1, mtbf: 850, mttr: 1.5 },
  ];

  return (
    <div className="space-y-6">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* CARD 1 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div
              className="text-xs tracking-wide"
              style={{
                fontFamily: "var(--font-body)",
                color: "#8B8B8B",
              }}
            >
              Avg OEE Trend
            </div>

            <div className="w-9 h-9 rounded-2xl bg-[#E6F4EC] flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-[#5FA777]" />
            </div>
          </div>

          <div
            className="text-3xl tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            +5.2%
          </div>

          <div
            className="text-xs mt-2 text-[#5FA777]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Last 3 months
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div
              className="text-xs tracking-wide"
              style={{
                fontFamily: "var(--font-body)",
                color: "#8B8B8B",
              }}
            >
              Downtime Reduction
            </div>

            <div className="w-9 h-9 rounded-2xl bg-[#EEF5E8] flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-[#7E9B76]" />
            </div>
          </div>

          <div
            className="text-3xl tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            -61%
          </div>

          <div
            className="text-xs mt-2 text-[#7E9B76]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            vs. Jan 2026
          </div>
        </div>

        {/* CARD 3 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div
              className="text-xs tracking-wide"
              style={{
                fontFamily: "var(--font-body)",
                color: "#8B8B8B",
              }}
            >
              Alert Volume
            </div>

            <div className="w-9 h-9 rounded-2xl bg-[#EEF1FA] flex items-center justify-center">
              <Activity className="w-4 h-4 text-[#7F93C9]" />
            </div>
          </div>

          <div
            className="text-3xl tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            -67%
          </div>

          <div
            className="text-xs mt-2 text-[#7F93C9]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Fewer incidents
          </div>
        </div>

        {/* CARD 4 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div
              className="text-xs tracking-wide"
              style={{
                fontFamily: "var(--font-body)",
                color: "#8B8B8B",
              }}
            >
              Avg MTBF
            </div>

            <div className="w-9 h-9 rounded-2xl bg-[#F2EEF9] flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#8B7BA8]" />
            </div>
          </div>

          <div
            className="text-3xl tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            650 hrs
          </div>

          <div
            className="text-xs mt-2"
            style={{
              fontFamily: "var(--font-body)",
              color: "#8B8B8B",
            }}
          >
            Mean time between failures
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* LINE CHART */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <h3
            className="text-lg mb-5 tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            OEE & Downtime Trend
          </h3>

          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={trendData}>
              <CartesianGrid
                strokeDasharray="2 6"
                stroke="rgba(120,120,120,0.12)"
              />

              <XAxis
                dataKey="month"
                tick={{
                  fontSize: 12,
                  fill: "#8B8B8B",
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{
                  fontSize: 12,
                  fill: "#8B8B8B",
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: "18px",
                  border: "none",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  fontSize: "12px",
                  fontFamily: "var(--font-body)",
                }}
              />

              <Legend
                wrapperStyle={{
                  fontSize: "12px",
                  fontFamily: "var(--font-body)",
                }}
              />

              {/* OEE */}
              <Line
                type="monotone"
                dataKey="oee"
                stroke="#7F93C9"
                strokeWidth={3}
                name="OEE (%)"
                dot={{
                  r: 4,
                  fill: "#fff",
                  stroke: "#7F93C9",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 7,
                  fill: "#7F93C9",
                }}
              />

              {/* DOWNTIME */}
              <Line
                type="monotone"
                dataKey="downtime"
                stroke="#B8A27A"
                strokeWidth={3}
                name="Downtime (hrs)"
                dot={{
                  r: 4,
                  fill: "#fff",
                  stroke: "#B8A27A",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 7,
                  fill: "#B8A27A",
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* BAR CHART */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <h3
            className="text-lg mb-5 tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            Alert Volume Trend
          </h3>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={trendData}>
              <defs>
                <linearGradient
                  id="barGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#8DA0D6" />
                  <stop offset="100%" stopColor="#6F86C9" />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="2 6"
                stroke="rgba(120,120,120,0.12)"
              />

              <XAxis
                dataKey="month"
                tick={{
                  fontSize: 12,
                  fill: "#8B8B8B",
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{
                  fontSize: 12,
                  fill: "#8B8B8B",
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: "18px",
                  border: "none",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  fontSize: "12px",
                  fontFamily: "var(--font-body)",
                }}
              />

              <Bar
                dataKey="alerts"
                fill="url(#barGradient)"
                radius={[14, 14, 0, 0]}
                name="Alerts"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-[#E8E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-6 border-b border-[#ECE7E1]">
          <h3
            className="text-lg tracking-tight"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              color: "#2F355B",
            }}
          >
            Machine Performance Metrics
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F7F4EF]">
              <tr>
                <th
                  className="px-6 py-4 text-left text-xs uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    color: "#8B8B8B",
                  }}
                >
                  Machine
                </th>

                <th
                  className="px-6 py-4 text-left text-xs uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    color: "#8B8B8B",
                  }}
                >
                  Uptime (%)
                </th>

                <th
                  className="px-6 py-4 text-left text-xs uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    color: "#8B8B8B",
                  }}
                >
                  MTBF (hrs)
                </th>

                <th
                  className="px-6 py-4 text-left text-xs uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    color: "#8B8B8B",
                  }}
                >
                  MTTR (hrs)
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#ECE7E1]">
              {machinePerformance.map((machine, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-[#FAF7F2] transition-all duration-200"
                >
                  <td
                    className="px-6 py-5 text-sm"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 500,
                      color: "#2F355B",
                    }}
                  >
                    {machine.name}
                  </td>

                  <td
                    className="px-6 py-5 text-sm"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                      color: "#4B5563",
                    }}
                  >
                    {machine.uptime}%
                  </td>

                  <td
                    className="px-6 py-5 text-sm"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                      color: "#4B5563",
                    }}
                  >
                    {machine.mtbf}
                  </td>

                  <td
                    className="px-6 py-5 text-sm"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                      color: "#4B5563",
                    }}
                  >
                    {machine.mttr}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
