import { motion } from "framer-motion";
import { turnoverCostData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function TurnoverCostChart() {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title">Turnover Cost Analysis</h3>
        <span className="text-xs text-success font-semibold">$950K saved YTD</span>
      </div>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={turnoverCostData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} tickFormatter={(v) => `$${v/1000}k`} />
            <Tooltip
              contentStyle={{
                background: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(220, 13%, 91%)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px -2px rgba(0,0,0,0.08)',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`$${(value/1000).toFixed(0)}k`, '']}
            />
            <Bar dataKey="actual" name="Turnover Cost" fill="hsl(0, 84%, 50%)" radius={[4, 4, 0, 0]} opacity={0.8} />
            <Bar dataKey="prevented" name="Cost Prevented" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
