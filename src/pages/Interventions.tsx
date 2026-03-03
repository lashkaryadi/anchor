import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { interventions, RiskLevel } from "@/data/mockData";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, AlertCircle, Plus, Filter } from "lucide-react";

const statusConfig = {
  pending: { icon: Clock, color: 'text-warning', bg: 'bg-warning/10', label: 'Pending' },
  in_progress: { icon: AlertCircle, color: 'text-primary', bg: 'bg-primary/10', label: 'In Progress' },
  completed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10', label: 'Completed' },
  expired: { icon: Clock, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Expired' },
};

const riskBadge: Record<RiskLevel, string> = {
  critical: 'risk-badge-critical',
  high: 'risk-badge-high',
  medium: 'risk-badge-medium',
  low: 'risk-badge-low',
};

const stats = [
  { label: 'Active', value: 3, color: 'text-primary' },
  { label: 'Completed', value: 12, color: 'text-success' },
  { label: 'Success Rate', value: '73%', color: 'text-success' },
  { label: 'Avg. Effectiveness', value: '68%', color: 'text-primary' },
];

const InterventionsPage = () => {
  return (
    <DashboardLayout title="Intervention Engine" subtitle="Retention playbooks and action tracking">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={i} className="metric-card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</p>
              <p className={cn("stat-value mt-1", s.color)}>{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {['All', 'Pending', 'In Progress', 'Completed'].map((tab, i) => (
              <button key={tab} className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"
              )}>{tab}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="h-9 px-3 rounded-lg border border-border flex items-center gap-2 text-sm hover:bg-secondary transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="h-9 px-4 rounded-lg gradient-primary text-primary-foreground flex items-center gap-2 text-sm font-medium hover:opacity-90 transition-opacity">
              <Plus className="w-4 h-4" /> New Intervention
            </button>
          </div>
        </div>

        {/* Interventions List */}
        <div className="space-y-3">
          {interventions.map((item, i) => {
            const config = statusConfig[item.status];
            const StatusIcon = config.icon;
            return (
              <motion.div
                key={item.id}
                className="metric-card flex items-center gap-4 cursor-pointer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", config.bg)}>
                  <StatusIcon className={cn("w-5 h-5", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{item.type}</p>
                    <span className={riskBadge[item.priority]}>{item.priority}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.employeeName} · Assigned to {item.assignedTo}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-muted-foreground">Due {item.dueDate}</p>
                  {item.effectiveness !== undefined && (
                    <p className="text-xs font-semibold text-success mt-0.5">{item.effectiveness}% effective</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InterventionsPage;
