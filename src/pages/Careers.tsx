import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Briefcase, GraduationCap, TrendingUp, Star, ChevronRight } from "lucide-react";

const careerPaths = [
  {
    employee: 'Sarah Chen',
    avatar: 'SC',
    current: 'Senior Engineer',
    next: 'Staff Engineer',
    readiness: 72,
    skills: [
      { name: 'System Design', level: 85 },
      { name: 'Leadership', level: 60 },
      { name: 'Mentorship', level: 55 },
      { name: 'Architecture', level: 78 },
    ],
    timeline: '6-9 months',
  },
  {
    employee: 'Marcus Johnson',
    avatar: 'MJ',
    current: 'Product Manager',
    next: 'Senior PM',
    readiness: 58,
    skills: [
      { name: 'Strategy', level: 70 },
      { name: 'Data Analysis', level: 65 },
      { name: 'Stakeholder Mgmt', level: 80 },
      { name: 'Technical Depth', level: 45 },
    ],
    timeline: '9-12 months',
  },
  {
    employee: 'Emily Rodriguez',
    avatar: 'ER',
    current: 'Design Lead',
    next: 'Head of Design',
    readiness: 82,
    skills: [
      { name: 'Design Systems', level: 92 },
      { name: 'Team Management', level: 75 },
      { name: 'Business Acumen', level: 68 },
      { name: 'UX Research', level: 88 },
    ],
    timeline: '3-6 months',
  },
];

const opportunities = [
  { title: 'Engineering Manager', department: 'Engineering', openSince: '2 weeks', matches: 3 },
  { title: 'Principal Designer', department: 'Design', openSince: '1 month', matches: 1 },
  { title: 'VP Product', department: 'Product', openSince: '3 weeks', matches: 2 },
];

const CareersPage = () => {
  return (
    <DashboardLayout title="Career Pathing" subtitle="Internal mobility and growth trajectories">
      <div className="space-y-6">
        {/* Career Progression Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {careerPaths.map((cp, i) => (
            <motion.div
              key={i}
              className="metric-card cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                  {cp.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{cp.employee}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    {cp.current} <ChevronRight className="w-3 h-3" /> <span className="text-primary font-medium">{cp.next}</span>
                  </p>
                </div>
              </div>

              {/* Readiness */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Promotion Readiness</span>
                  <span className={cn("font-bold", cp.readiness >= 70 ? "text-success" : cp.readiness >= 50 ? "text-warning" : "text-destructive")}>{cp.readiness}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className={cn("h-full rounded-full", cp.readiness >= 70 ? "bg-success" : cp.readiness >= 50 ? "bg-warning" : "bg-destructive")}
                    initial={{ width: 0 }}
                    animate={{ width: `${cp.readiness}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                  />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">Est. timeline: {cp.timeline}</p>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                {cp.skills.map((s, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-28 truncate">{s.name}</span>
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-primary/60" style={{ width: `${s.level}%` }} />
                    </div>
                    <span className="text-[10px] font-medium w-7 text-right">{s.level}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Internal Opportunities */}
        <motion.div className="metric-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h3 className="section-title mb-4 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            Internal Mobility Opportunities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {opportunities.map((opp, i) => (
              <div key={i} className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                <h4 className="font-semibold text-sm">{opp.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{opp.department} · Open {opp.openSince}</p>
                <div className="mt-3 flex items-center gap-1">
                  <Star className="w-3 h-3 text-primary" />
                  <span className="text-xs font-medium text-primary">{opp.matches} internal matches</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default CareersPage;
