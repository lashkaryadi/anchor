export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
  tenure: string;
  lastEngagement: string;
  factors: { label: string; impact: number; direction: 'up' | 'down' }[];
  engagementTrend: number[];
  salary: number;
  marketRate: number;
  managerScore: number;
  lastPromotion: string;
  recentChanges: string[];
}

export interface TeamData {
  name: string;
  headcount: number;
  avgRisk: number;
  highRiskCount: number;
  turnoverRate: number;
  trend: 'up' | 'down' | 'stable';
}

export interface Intervention {
  id: string;
  employeeName: string;
  type: string;
  status: 'pending' | 'in_progress' | 'completed' | 'expired';
  priority: RiskLevel;
  assignedTo: string;
  createdAt: string;
  dueDate: string;
  effectiveness?: number;
}

export const employees: Employee[] = [
  {
    id: '1', name: 'Sarah Chen', role: 'Senior Engineer', department: 'Engineering',
    avatar: 'SC', riskScore: 87, riskLevel: 'critical', confidence: 92, tenure: '3.2 yrs',
    lastEngagement: '2 days ago',
    factors: [
      { label: 'Compensation below market', impact: 34, direction: 'up' },
      { label: 'No promotion in 18 months', impact: 28, direction: 'up' },
      { label: 'Decreased PR activity', impact: 22, direction: 'up' },
      { label: 'Manager relationship', impact: 16, direction: 'down' },
    ],
    engagementTrend: [82, 78, 72, 65, 58, 52, 48],
    salary: 145000, marketRate: 172000, managerScore: 6.2,
    lastPromotion: '18 months ago',
    recentChanges: ['Declined team offsite', 'Updated LinkedIn', 'Reduced Slack activity'],
  },
  {
    id: '2', name: 'Marcus Johnson', role: 'Product Manager', department: 'Product',
    avatar: 'MJ', riskScore: 73, riskLevel: 'high', confidence: 85, tenure: '2.1 yrs',
    lastEngagement: '1 week ago',
    factors: [
      { label: 'Team restructuring impact', impact: 38, direction: 'up' },
      { label: 'Career growth stagnation', impact: 30, direction: 'up' },
      { label: 'Engagement score decline', impact: 20, direction: 'up' },
      { label: 'Strong peer relationships', impact: 12, direction: 'down' },
    ],
    engagementTrend: [90, 85, 80, 74, 68, 64, 60],
    salary: 135000, marketRate: 148000, managerScore: 7.1,
    lastPromotion: '14 months ago',
    recentChanges: ['Skipped last 2 all-hands', 'Reduced meeting participation'],
  },
  {
    id: '3', name: 'Emily Rodriguez', role: 'Design Lead', department: 'Design',
    avatar: 'ER', riskScore: 62, riskLevel: 'medium', confidence: 78, tenure: '4.5 yrs',
    lastEngagement: '3 days ago',
    factors: [
      { label: 'Limited advancement path', impact: 35, direction: 'up' },
      { label: 'Workload concerns', impact: 25, direction: 'up' },
      { label: 'Strong company alignment', impact: 20, direction: 'down' },
      { label: 'Recent recognition', impact: 20, direction: 'down' },
    ],
    engagementTrend: [88, 85, 82, 78, 75, 70, 68],
    salary: 128000, marketRate: 135000, managerScore: 8.4,
    lastPromotion: '8 months ago',
    recentChanges: ['Requested role clarity meeting'],
  },
  {
    id: '4', name: 'James Park', role: 'Data Scientist', department: 'Engineering',
    avatar: 'JP', riskScore: 45, riskLevel: 'medium', confidence: 72, tenure: '1.8 yrs',
    lastEngagement: '1 day ago',
    factors: [
      { label: 'Competitive offers likely', impact: 30, direction: 'up' },
      { label: 'Strong project engagement', impact: 30, direction: 'down' },
      { label: 'Good manager relationship', impact: 25, direction: 'down' },
      { label: 'Commute concerns', impact: 15, direction: 'up' },
    ],
    engagementTrend: [75, 78, 80, 77, 74, 72, 70],
    salary: 155000, marketRate: 165000, managerScore: 8.8,
    lastPromotion: '6 months ago',
    recentChanges: [],
  },
  {
    id: '5', name: 'Aisha Patel', role: 'Marketing Director', department: 'Marketing',
    avatar: 'AP', riskScore: 28, riskLevel: 'low', confidence: 88, tenure: '5.3 yrs',
    lastEngagement: 'Today',
    factors: [
      { label: 'Strong leadership role', impact: 35, direction: 'down' },
      { label: 'Recent promotion', impact: 30, direction: 'down' },
      { label: 'High compensation', impact: 25, direction: 'down' },
      { label: 'Industry networking', impact: 10, direction: 'up' },
    ],
    engagementTrend: [85, 87, 88, 90, 91, 92, 93],
    salary: 168000, marketRate: 162000, managerScore: 9.1,
    lastPromotion: '3 months ago',
    recentChanges: ['Volunteered for mentorship program'],
  },
  {
    id: '6', name: 'David Kim', role: 'VP of Sales', department: 'Sales',
    avatar: 'DK', riskScore: 15, riskLevel: 'low', confidence: 94, tenure: '6.1 yrs',
    lastEngagement: 'Today',
    factors: [
      { label: 'Executive track', impact: 40, direction: 'down' },
      { label: 'Equity vesting', impact: 30, direction: 'down' },
      { label: 'Team loyalty', impact: 20, direction: 'down' },
      { label: 'Market demand', impact: 10, direction: 'up' },
    ],
    engagementTrend: [90, 91, 92, 93, 94, 94, 95],
    salary: 210000, marketRate: 195000, managerScore: 9.5,
    lastPromotion: '5 months ago',
    recentChanges: [],
  },
];

export const teams: TeamData[] = [
  { name: 'Engineering', headcount: 48, avgRisk: 52, highRiskCount: 8, turnoverRate: 14.2, trend: 'up' },
  { name: 'Product', headcount: 22, avgRisk: 44, highRiskCount: 4, turnoverRate: 11.5, trend: 'up' },
  { name: 'Design', headcount: 15, avgRisk: 38, highRiskCount: 2, turnoverRate: 8.3, trend: 'stable' },
  { name: 'Marketing', headcount: 28, avgRisk: 25, highRiskCount: 1, turnoverRate: 6.1, trend: 'down' },
  { name: 'Sales', headcount: 35, avgRisk: 31, highRiskCount: 3, turnoverRate: 9.8, trend: 'stable' },
  { name: 'Operations', headcount: 18, avgRisk: 22, highRiskCount: 0, turnoverRate: 4.2, trend: 'down' },
];

export const interventions: Intervention[] = [
  { id: '1', employeeName: 'Sarah Chen', type: 'Compensation Review', status: 'pending', priority: 'critical', assignedTo: 'VP Engineering', createdAt: '2026-02-28', dueDate: '2026-03-07', },
  { id: '2', employeeName: 'Sarah Chen', type: 'Career Path Discussion', status: 'in_progress', priority: 'critical', assignedTo: 'Engineering Manager', createdAt: '2026-02-25', dueDate: '2026-03-05', },
  { id: '3', employeeName: 'Marcus Johnson', type: 'Stay Interview', status: 'pending', priority: 'high', assignedTo: 'Product Director', createdAt: '2026-03-01', dueDate: '2026-03-10', },
  { id: '4', employeeName: 'Emily Rodriguez', type: 'Role Expansion', status: 'in_progress', priority: 'medium', assignedTo: 'Design Director', createdAt: '2026-02-20', dueDate: '2026-03-15', effectiveness: 45 },
  { id: '5', employeeName: 'James Park', type: 'Mentorship Pairing', status: 'completed', priority: 'medium', assignedTo: 'Data Lead', createdAt: '2026-02-10', dueDate: '2026-02-28', effectiveness: 72 },
  { id: '6', employeeName: 'Alex Turner', type: 'Flexible Work Arrangement', status: 'completed', priority: 'high', assignedTo: 'HR Manager', createdAt: '2026-01-15', dueDate: '2026-02-01', effectiveness: 88 },
];

export const retentionTrendData = [
  { month: 'Sep', retained: 96.2, target: 95, atRisk: 12 },
  { month: 'Oct', retained: 95.8, target: 95, atRisk: 15 },
  { month: 'Nov', retained: 94.5, target: 95, atRisk: 18 },
  { month: 'Dec', retained: 93.1, target: 95, atRisk: 22 },
  { month: 'Jan', retained: 94.2, target: 95, atRisk: 19 },
  { month: 'Feb', retained: 94.8, target: 95, atRisk: 17 },
];

export const departmentRiskDistribution = [
  { department: 'Engineering', critical: 3, high: 5, medium: 12, low: 28 },
  { department: 'Product', critical: 1, high: 3, medium: 6, low: 12 },
  { department: 'Design', critical: 0, high: 2, medium: 4, low: 9 },
  { department: 'Marketing', critical: 0, high: 1, medium: 5, low: 22 },
  { department: 'Sales', critical: 1, high: 2, medium: 8, low: 24 },
  { department: 'Operations', critical: 0, high: 0, medium: 3, low: 15 },
];

export const turnoverCostData = [
  { month: 'Sep', actual: 45000, prevented: 120000 },
  { month: 'Oct', actual: 68000, prevented: 95000 },
  { month: 'Nov', actual: 92000, prevented: 180000 },
  { month: 'Dec', actual: 55000, prevented: 210000 },
  { month: 'Jan', actual: 38000, prevented: 155000 },
  { month: 'Feb', actual: 42000, prevented: 190000 },
];
