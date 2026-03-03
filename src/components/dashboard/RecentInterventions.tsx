import { motion } from "framer-motion";
import { interventions } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, AlertCircle, XCircle } from "lucide-react";

const statusConfig = {
  pending: { icon: Clock, color: 'text-warning', bg: 'bg-warning/10', label: 'Pending' },
  in_progress: { icon: AlertCircle, color: 'text-primary', bg: 'bg-primary/10', label: 'In Progress' },
  completed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10', label: 'Completed' },
  expired: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Expired' },
};

export function RecentInterventions() {
  const recent = interventions.slice(0, 4);

  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title">Recent Interventions</h3>
        <span className="text-xs text-primary font-medium cursor-pointer hover:underline">View all</span>
      </div>
      <div className="space-y-3">
        {recent.map((item, i) => {
          const config = statusConfig[item.status];
          const StatusIcon = config.icon;
          return (
            <motion.div
              key={item.id}
              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", config.bg)}>
                <StatusIcon className={cn("w-4 h-4", config.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.type}</p>
                <p className="text-xs text-muted-foreground">{item.employeeName} · {item.assignedTo}</p>
              </div>
              {item.effectiveness !== undefined && (
                <span className="text-xs font-semibold text-success">{item.effectiveness}% effective</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
