import { motion } from "framer-motion";
import { teams } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
};

export function TeamBreakdown() {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h3 className="section-title mb-4">Team Risk Overview</h3>
      <div className="space-y-3">
        {teams.map((team, i) => {
          const TrendIcon = trendIcons[team.trend];
          const riskColor = team.avgRisk >= 50 ? 'bg-destructive' : team.avgRisk >= 35 ? 'bg-warning' : 'bg-success';
          return (
            <motion.div
              key={team.name}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="w-24 text-sm font-medium truncate">{team.name}</div>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className={cn("h-full rounded-full", riskColor)}
                  initial={{ width: 0 }}
                  animate={{ width: `${team.avgRisk}%` }}
                  transition={{ duration: 0.8, delay: 0.1 * i }}
                />
              </div>
              <div className="flex items-center gap-2 w-28 justify-end">
                <span className="text-xs font-semibold w-8 text-right">{team.avgRisk}%</span>
                <span className={cn(
                  "text-[10px] flex items-center gap-0.5",
                  team.trend === 'up' ? 'text-destructive' : team.trend === 'down' ? 'text-success' : 'text-muted-foreground'
                )}>
                  <TrendIcon className="w-3 h-3" />
                </span>
                <span className="text-[10px] text-muted-foreground w-12 text-right">
                  {team.highRiskCount} high
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
