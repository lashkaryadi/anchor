import { motion } from "framer-motion";
import { Employee, RiskLevel } from "@/data/mockData";
import { AlertTriangle, TrendingDown, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const riskConfig: Record<RiskLevel, { badge: string; dot: string }> = {
  critical: { badge: 'risk-badge-critical', dot: 'bg-risk-critical' },
  high: { badge: 'risk-badge-high', dot: 'bg-risk-high' },
  medium: { badge: 'risk-badge-medium', dot: 'bg-risk-medium' },
  low: { badge: 'risk-badge-low', dot: 'bg-risk-low' },
};

interface FlightRiskAlertsProps {
  employees: Employee[];
}

export function FlightRiskAlerts({ employees }: FlightRiskAlertsProps) {
  const atRisk = employees.filter(e => e.riskLevel === 'critical' || e.riskLevel === 'high');

  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          Flight Risk Alerts
        </h3>
        <span className="text-xs text-muted-foreground">{atRisk.length} requiring attention</span>
      </div>
      <div className="space-y-3">
        {atRisk.map((emp, i) => (
          <motion.div
            key={emp.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={cn("w-2 h-2 rounded-full flex-shrink-0", riskConfig[emp.riskLevel].dot, emp.riskLevel === 'critical' && "pulse-dot")} />
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
              {emp.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{emp.name}</p>
              <p className="text-xs text-muted-foreground">{emp.role} · {emp.department}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={riskConfig[emp.riskLevel].badge}>{emp.riskScore}%</span>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <TrendingDown className="w-3 h-3" />
                <span>{emp.factors[0]?.label}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
