import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { RiskDistributionChart } from "@/components/dashboard/RiskDistributionChart";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

const turnoverReasons = [
  { name: 'Compensation', value: 32, color: 'hsl(0, 84%, 50%)' },
  { name: 'Career Growth', value: 28, color: 'hsl(25, 95%, 53%)' },
  { name: 'Management', value: 18, color: 'hsl(38, 92%, 50%)' },
  { name: 'Work-Life Balance', value: 12, color: 'hsl(217, 91%, 53%)' },
  { name: 'Culture', value: 10, color: 'hsl(160, 84%, 39%)' },
];

const radarData = [
  { factor: 'Compensation', current: 65, benchmark: 80 },
  { factor: 'Growth', current: 55, benchmark: 75 },
  { factor: 'Culture', current: 78, benchmark: 72 },
  { factor: 'Management', current: 70, benchmark: 74 },
  { factor: 'Benefits', current: 82, benchmark: 78 },
  { factor: 'Flexibility', current: 60, benchmark: 85 },
];

const predictions = [
  { segment: 'Engineering < 2yr', probability: 34, count: 12, trend: 'increasing' },
  { segment: 'Mid-level Managers', probability: 28, count: 8, trend: 'stable' },
  { segment: 'Remote Workers', probability: 22, count: 15, trend: 'decreasing' },
  { segment: 'Recent Promotions', probability: 12, count: 6, trend: 'stable' },
  { segment: 'Senior Leadership', probability: 8, count: 3, trend: 'decreasing' },
];

const AnalyticsPage = () => {
  return (
    <DashboardLayout title="Predictive Analytics" subtitle="ML-powered insights and forecasting">
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Turnover Reasons */}
          <motion.div className="metric-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="section-title mb-4">Top Turnover Drivers</h3>
            <div className="flex items-center gap-6">
              <div className="w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={turnoverReasons} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                      {turnoverReasons.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => [`${v}%`, '']} contentStyle={{ background: 'hsl(0, 0%, 100%)', border: '1px solid hsl(220, 13%, 91%)', borderRadius: '8px', fontSize: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2">
                {turnoverReasons.map((r, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: r.color }} />
                    <span className="flex-1">{r.name}</span>
                    <span className="font-semibold">{r.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Radar */}
          <motion.div className="metric-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="section-title mb-4">Organization Health Radar</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%">
                  <PolarGrid stroke="hsl(220, 13%, 91%)" />
                  <PolarAngleAxis dataKey="factor" tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} />
                  <Radar name="Current" dataKey="current" stroke="hsl(217, 91%, 53%)" fill="hsl(217, 91%, 53%)" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="Benchmark" dataKey="benchmark" stroke="hsl(160, 84%, 39%)" fill="hsl(160, 84%, 39%)" fillOpacity={0.1} strokeWidth={2} strokeDasharray="4 4" />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Predictions Table */}
        <motion.div className="metric-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="section-title mb-4">Turnover Probability by Segment</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-3 font-medium text-muted-foreground">Segment</th>
                  <th className="text-left py-3 px-3 font-medium text-muted-foreground">Probability</th>
                  <th className="text-left py-3 px-3 font-medium text-muted-foreground">At-Risk Count</th>
                  <th className="text-left py-3 px-3 font-medium text-muted-foreground">Trend</th>
                  <th className="text-left py-3 px-3 font-medium text-muted-foreground">Est. Cost Impact</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((p, i) => (
                  <motion.tr
                    key={i}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <td className="py-3 px-3 font-medium">{p.segment}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${p.probability >= 30 ? 'bg-destructive' : p.probability >= 20 ? 'bg-warning' : 'bg-success'}`}
                            style={{ width: `${p.probability}%` }}
                          />
                        </div>
                        <span className="font-semibold">{p.probability}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">{p.count} employees</td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        p.trend === 'increasing' ? 'bg-destructive/10 text-destructive' :
                        p.trend === 'decreasing' ? 'bg-success/10 text-success' :
                        'bg-secondary text-muted-foreground'
                      }`}>{p.trend}</span>
                    </td>
                    <td className="py-3 px-3 font-semibold">${(p.count * 16500).toLocaleString()}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <RiskDistributionChart />
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
