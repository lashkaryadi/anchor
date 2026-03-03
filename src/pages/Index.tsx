import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { RetentionHealthScore } from "@/components/dashboard/RetentionHealthScore";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { FlightRiskAlerts } from "@/components/dashboard/FlightRiskAlerts";
import { RetentionTrendChart } from "@/components/dashboard/RetentionTrendChart";
import { TeamBreakdown } from "@/components/dashboard/TeamBreakdown";
import { TurnoverCostChart } from "@/components/dashboard/TurnoverCostChart";
import { RiskDistributionChart } from "@/components/dashboard/RiskDistributionChart";
import { RecentInterventions } from "@/components/dashboard/RecentInterventions";
import { employees } from "@/data/mockData";
import { Users, AlertTriangle, DollarSign, Target } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout title="Executive Dashboard" subtitle="Monday, March 3, 2026 · Last updated 5 min ago">
      <div className="space-y-6">
        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <RetentionHealthScore score={74} change={2.3} />
          <MetricCard label="Total Employees" value="166" change="3.6% from Q4" changeDirection="up" icon={Users} delay={0.1} />
          <MetricCard label="At-Risk Employees" value="18" change="2 new this week" changeDirection="down" icon={AlertTriangle} variant="danger" delay={0.2} />
          <MetricCard label="Cost Prevented" value="$950K" change="vs $340K actual cost" changeDirection="up" icon={DollarSign} variant="success" delay={0.3} />
          <MetricCard label="Intervention Rate" value="78%" change="5% improvement" changeDirection="up" icon={Target} delay={0.4} />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RetentionTrendChart />
          <TurnoverCostChart />
        </div>

        {/* Alerts and Team Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <FlightRiskAlerts employees={employees} />
          </div>
          <TeamBreakdown />
        </div>

        {/* Risk Distribution and Interventions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RiskDistributionChart />
          <RecentInterventions />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
