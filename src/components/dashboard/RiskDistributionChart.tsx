import { motion } from "framer-motion";
import { departmentRiskDistribution } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function RiskDistributionChart() {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <h3 className="section-title mb-4">Risk Distribution by Department</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={departmentRiskDistribution} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" horizontal={false} />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} />
            <YAxis type="category" dataKey="department" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(220, 10%, 46%)' }} width={80} />
            <Tooltip
              contentStyle={{
                background: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(220, 13%, 91%)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px -2px rgba(0,0,0,0.08)',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="critical" name="Critical" stackId="a" fill="hsl(0, 84%, 50%)" />
            <Bar dataKey="high" name="High" stackId="a" fill="hsl(25, 95%, 53%)" />
            <Bar dataKey="medium" name="Medium" stackId="a" fill="hsl(38, 92%, 50%)" />
            <Bar dataKey="low" name="Low" stackId="a" fill="hsl(160, 84%, 39%)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
