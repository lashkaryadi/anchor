import { motion } from "framer-motion";
import { retentionTrendData } from "@/data/mockData";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

export function RetentionTrendChart() {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title">Retention Rate Trend</h3>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 rounded-full bg-primary" />
            Retained
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 rounded-full bg-muted-foreground/40 border border-dashed border-muted-foreground/60" />
            Target
          </span>
        </div>
      </div>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={retentionTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="retentionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} />
            <YAxis domain={[90, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} tickFormatter={(v) => `${v}%`} />
            <Tooltip
              contentStyle={{
                background: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(220, 13%, 91%)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px -2px rgba(0,0,0,0.08)',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`${value}%`, '']}
            />
            <ReferenceLine y={95} stroke="hsl(220, 10%, 46%)" strokeDasharray="4 4" strokeOpacity={0.4} />
            <Area
              type="monotone"
              dataKey="retained"
              stroke="hsl(217, 91%, 53%)"
              strokeWidth={2.5}
              fill="url(#retentionGradient)"
              dot={{ r: 4, fill: 'hsl(0, 0%, 100%)', stroke: 'hsl(217, 91%, 53%)', strokeWidth: 2 }}
              activeDot={{ r: 6, fill: 'hsl(217, 91%, 53%)', stroke: 'hsl(0, 0%, 100%)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
