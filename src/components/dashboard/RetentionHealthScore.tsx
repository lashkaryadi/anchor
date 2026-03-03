import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RetentionHealthScoreProps {
  score: number;
  change: number;
}

export function RetentionHealthScore({ score, change }: RetentionHealthScoreProps) {
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const getColor = (s: number) => {
    if (s >= 80) return 'text-success';
    if (s >= 60) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="metric-card flex flex-col items-center justify-center py-6">
      <p className="text-xs font-medium text-muted-foreground mb-4 uppercase tracking-wider">Retention Health</p>
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
          <motion.circle
            cx="60" cy="60" r="54" fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={getColor(score)}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={cn("stat-value", getColor(score))}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {score}
          </motion.span>
          <span className="text-xs text-muted-foreground">/ 100</span>
        </div>
      </div>
      <div className={cn("mt-3 text-xs font-medium flex items-center gap-1", change >= 0 ? "text-success" : "text-destructive")}>
        {change >= 0 ? "↑" : "↓"} {Math.abs(change)}% from last month
      </div>
    </div>
  );
}
