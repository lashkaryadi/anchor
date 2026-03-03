import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { employees, RiskLevel } from "@/data/mockData";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Search, Filter, TrendingDown, TrendingUp, ChevronRight } from "lucide-react";
import { useState } from "react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const riskBadge: Record<RiskLevel, string> = {
  critical: 'risk-badge-critical',
  high: 'risk-badge-high',
  medium: 'risk-badge-medium',
  low: 'risk-badge-low',
};

const EmployeesPage = () => {
  const [selectedId, setSelectedId] = useState<string | null>(employees[0].id);
  const selected = employees.find(e => e.id === selectedId);

  return (
    <DashboardLayout title="Employee Risk Profiles" subtitle="AI-powered flight risk assessment">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-130px)]">
        {/* Employee List */}
        <div className="metric-card flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input className="w-full h-9 pl-9 pr-3 rounded-lg bg-secondary/50 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Search..." />
            </div>
            <button className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors">
              <Filter className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 -mx-1 px-1">
            {employees.map((emp, i) => (
              <motion.div
                key={emp.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all",
                  selectedId === emp.id ? "bg-primary/5 border border-primary/20" : "hover:bg-secondary/50"
                )}
                onClick={() => setSelectedId(emp.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                  {emp.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{emp.name}</p>
                  <p className="text-xs text-muted-foreground">{emp.role}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={riskBadge[emp.riskLevel]}>{emp.riskScore}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Employee Detail */}
        {selected && (
          <div className="lg:col-span-2 space-y-4 overflow-y-auto">
            {/* Header */}
            <motion.div className="metric-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={selected.id}>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-xl font-bold text-primary-foreground">
                  {selected.avatar}
                </div>
                <div className="flex-1">
                  <h2 className="font-display font-bold text-xl">{selected.name}</h2>
                  <p className="text-sm text-muted-foreground">{selected.role} · {selected.department} · {selected.tenure}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={riskBadge[selected.riskLevel]}>Risk: {selected.riskScore}%</span>
                    <span className="text-xs text-muted-foreground">Confidence: {selected.confidence}%</span>
                    <span className="text-xs text-muted-foreground">Last engagement: {selected.lastEngagement}</span>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                  Create Intervention
                </button>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Risk Factors */}
              <motion.div className="metric-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h3 className="section-title mb-3">Contributing Factors</h3>
                <div className="space-y-3">
                  {selected.factors.map((f, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5">
                          {f.direction === 'up' ? <TrendingUp className="w-3 h-3 text-destructive" /> : <TrendingDown className="w-3 h-3 text-success" />}
                          {f.label}
                        </span>
                        <span className="font-semibold">{f.impact}%</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className={cn("h-full rounded-full", f.direction === 'up' ? 'bg-destructive' : 'bg-success')}
                          initial={{ width: 0 }}
                          animate={{ width: `${f.impact}%` }}
                          transition={{ duration: 0.6, delay: 0.1 * i }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Engagement Trend */}
              <motion.div className="metric-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h3 className="section-title mb-3">Engagement Trend</h3>
                <div className="h-[140px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={selected.engagementTrend.map((v, i) => ({ i, v }))}>
                      <defs>
                        <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="v" stroke="hsl(217, 91%, 53%)" strokeWidth={2} fill="url(#engGrad)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-muted-foreground mt-2">7-month trend · Current: {selected.engagementTrend[selected.engagementTrend.length - 1]}%</p>
              </motion.div>

              {/* Compensation */}
              <motion.div className="metric-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h3 className="section-title mb-3">Compensation vs Market</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Current Salary</p>
                    <p className="stat-value text-2xl">${(selected.salary / 1000).toFixed(0)}K</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Market Rate</p>
                    <p className="text-lg font-bold">${(selected.marketRate / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="h-2 bg-secondary rounded-full relative">
                    <motion.div
                      className={cn("h-full rounded-full", selected.salary >= selected.marketRate ? 'bg-success' : 'bg-destructive')}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((selected.salary / selected.marketRate) * 100, 100)}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                  <p className={cn("text-xs font-medium", selected.salary >= selected.marketRate ? 'text-success' : 'text-destructive')}>
                    {selected.salary >= selected.marketRate
                      ? `${((selected.salary / selected.marketRate - 1) * 100).toFixed(0)}% above market`
                      : `${((1 - selected.salary / selected.marketRate) * 100).toFixed(0)}% below market`
                    }
                  </p>
                </div>
              </motion.div>

              {/* Recent Changes */}
              <motion.div className="metric-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h3 className="section-title mb-3">Recent Behavioral Changes</h3>
                {selected.recentChanges.length > 0 ? (
                  <div className="space-y-2">
                    {selected.recentChanges.map((change, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-destructive/5 text-sm">
                        <ChevronRight className="w-3 h-3 text-destructive flex-shrink-0" />
                        <span>{change}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-4 text-center">No concerning changes detected</p>
                )}
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Manager Score</span>
                    <span className="font-semibold">{selected.managerScore}/10</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-muted-foreground">Last Promotion</span>
                    <span className="font-semibold">{selected.lastPromotion}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmployeesPage;
