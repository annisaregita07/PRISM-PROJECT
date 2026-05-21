import { TrendingUp, TrendingDown, Activity, Zap } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function AnalyticsTab() {
  const trendData = [
    { month: 'Jan', oee: 78, downtime: 8.2, alerts: 12 },
    { month: 'Feb', oee: 81, downtime: 6.5, alerts: 9 },
    { month: 'Mar', oee: 83, downtime: 5.1, alerts: 7 },
    { month: 'Apr', oee: 83.2, downtime: 3.2, alerts: 4 },
  ];

  const machinePerformance = [
    { name: 'Pump P-101', uptime: 97.2, mtbf: 720, mttr: 2.1 },
    { name: 'Mixer M-202', uptime: 89.5, mtbf: 580, mttr: 3.8 },
    { name: 'Dryer SD-301', uptime: 85.3, mtbf: 450, mttr: 5.2 },
    { name: 'Compressor C-401', uptime: 98.1, mtbf: 850, mttr: 1.5 },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
              Avg OEE Trend
            </div>
            <TrendingUp className="w-4 h-4 text-[var(--teal)]" />
          </div>
          <div className="text-2xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
            +5.2%
          </div>
          <div className="text-xs text-[var(--teal)]" style={{ fontFamily: 'var(--font-body)' }}>
            Last 3 months
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
              Downtime Reduction
            </div>
            <TrendingDown className="w-4 h-4 text-[var(--teal)]" />
          </div>
          <div className="text-2xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
            -61%
          </div>
          <div className="text-xs text-[var(--teal)]" style={{ fontFamily: 'var(--font-body)' }}>
            vs. Jan 2026
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
              Alert Volume
            </div>
            <Activity className="w-4 h-4 text-[var(--electric-blue)]" />
          </div>
          <div className="text-2xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
            -67%
          </div>
          <div className="text-xs text-[var(--teal)]" style={{ fontFamily: 'var(--font-body)' }}>
            Fewer incidents
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-[var(--border-gray)]">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
              Avg MTBF
            </div>
            <Zap className="w-4 h-4 text-[var(--samsara-purple)]" />
          </div>
          <div className="text-2xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
            650 hrs
          </div>
          <div className="text-xs text-[var(--muted-gray)]" style={{ fontFamily: 'var(--font-body)' }}>
            Mean time between failures
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* OEE & Downtime Trend */}
        <div className="bg-white rounded-lg p-6 border border-[var(--border-gray)]">
          <h3 className="text-base mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
            OEE & Downtime Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" style={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <YAxis style={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <Tooltip contentStyle={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <Line type="monotone" dataKey="oee" stroke="var(--electric-blue)" strokeWidth={2} name="OEE (%)" />
              <Line type="monotone" dataKey="downtime" stroke="var(--amber)" strokeWidth={2} name="Downtime (hrs)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Alert Volume */}
        <div className="bg-white rounded-lg p-6 border border-[var(--border-gray)]">
          <h3 className="text-base mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
            Alert Volume Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" style={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <YAxis style={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <Tooltip contentStyle={{ fontFamily: 'var(--font-body)', fontSize: '12px' }} />
              <Bar dataKey="alerts" fill="var(--samsara-purple)" name="Alerts" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Machine Performance Table */}
      <div className="bg-white rounded-lg border border-[var(--border-gray)] overflow-hidden">
        <div className="p-6 border-b border-[var(--border-gray)]">
          <h3 className="text-base" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
            Machine Performance Metrics
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[var(--off-white)]">
              <tr>
                <th className="px-6 py-3 text-left text-xs" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--muted-gray)' }}>
                  Machine
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--muted-gray)' }}>
                  Uptime (%)
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--muted-gray)' }}>
                  MTBF (hrs)
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--muted-gray)' }}>
                  MTTR (hrs)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-gray)]">
              {machinePerformance.map((machine, idx) => (
                <tr key={idx} className="hover:bg-[var(--off-white)] transition-colors">
                  <td className="px-6 py-4 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--near-black)' }}>
                    {machine.name}
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                    {machine.uptime}%
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
                    {machine.mtbf}
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--near-black)' }}>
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
