// ─────────────────────────────────────────────────────────────
// SafeClick — Mock Data
// All data is mocked here so it can later be swapped for a FastAPI backend.
// Display strings live in src/locales/en.json and src/locales/hi.json.
// ─────────────────────────────────────────────────────────────

// ── Types ──────────────────────────────────────────────────────

export type RiskLevel = 'safe' | 'suspicious' | 'scam';
export type UserGroup = 'Senior Citizens' | 'Small Merchants' | 'Digital Service Users' | 'Local Community';
export type ScamCategory =
  | 'UPI Fraud'
  | 'OTP Scam'
  | 'Fake KYC'
  | 'Lottery/Prize'
  | 'Phishing Link'
  | 'Fake Customer Care';

export interface KpiData {
  id: string;
  labelKey: string;
  sublabelKey: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: string;
  accent: 'blue' | 'green' | 'amber' | 'red';
}

export interface WeeklyUserData {
  week: string;
  newUsers: number;
}

export interface ScamTypeData {
  type: ScamCategory;
  count: number;
}

export interface UserGroupData {
  group: UserGroup;
  count: number;
  color: string;
}

export interface ScamReport {
  id: string;
  date: string;
  reporter: string;
  city: string;
  scamType: ScamCategory;
  amountLost: string;
  status: 'Reported' | 'Under Review' | 'Resolved';
  risk: RiskLevel;
}

export interface ScamEntry {
  id: string;
  category: ScamCategory;
  risk: RiskLevel;
}

export interface LearnModule {
  id: string;
  lessons: number;
  completed: number;
  progress: number;
  icon: string;
}

export interface QuizResult {
  id: string;
  user: string;
  group: UserGroup;
  moduleKey: string;
  scoreBefore: number;
  scoreAfter: number;
  date: string;
}

export interface BeneficiaryGroup {
  id: string;
  group: UserGroup;
  icon: string;
  count: number;
  completionRate: number;
}

export interface FeedbackEntry {
  id: string;
  name: string;
  group: UserGroup;
  rating: number;
  date: string;
  city: string;
}

export interface TopScamMonth {
  id: string;
  type: ScamCategory;
  reports: number;
  trend: string;
  trendUp: boolean;
}

export interface QuizScoreComparison {
  moduleKey: string;
  before: number;
  after: number;
}

export type EventAudience = 'Senior Citizens' | 'Small Merchants' | 'Digital Service Users' | 'Local Community';
export type EventLanguage = 'English' | 'Hindi' | 'English & Hindi';

export interface CommunityEvent {
  id: string;
  titleKey: string;
  date: string;
  city: string;
  language: EventLanguage;
  audience: EventAudience;
  organiserKey: string;
  seatsLeft: number;
}

export interface ToolkitItem {
  id: string;
  icon: string;
  titleKey: string;
  descriptionKey: string;
}

export interface PastCommunityEvent {
  id: string;
  titleKey: string;
  date: string;
  city: string;
  attendees: number;
  improvement: number;
}

// ── Overview KPIs ──────────────────────────────────────────────

export const kpiData: KpiData[] = [
  { id: 'total-users', labelKey: 'kpi.totalUsers.label', sublabelKey: 'kpi.totalUsers.sublabel', value: '12,847', trend: '+8.2%', trendUp: true, icon: 'Users', accent: 'blue' },
  { id: 'active-week', labelKey: 'kpi.activeWeek.label', sublabelKey: 'kpi.activeWeek.sublabel', value: '3,215', trend: '+12.4%', trendUp: true, icon: 'Activity', accent: 'green' },
  { id: 'avg-quiz', labelKey: 'kpi.avgQuiz.label', sublabelKey: 'kpi.avgQuiz.sublabel', value: '78%', trend: '+14%', trendUp: true, icon: 'GraduationCap', accent: 'blue' },
  { id: 'scams-reported', labelKey: 'kpi.scamsReported.label', sublabelKey: 'kpi.scamsReported.sublabel', value: '1,432', trend: '+23%', trendUp: true, icon: 'ShieldAlert', accent: 'red' },
  { id: 'engagement', labelKey: 'kpi.engagement.label', sublabelKey: 'kpi.engagement.sublabel', value: '64%', trend: '+5.1%', trendUp: true, icon: 'TrendingUp', accent: 'amber' },
  { id: 'platform-completion', labelKey: 'kpi.platformCompletion.label', sublabelKey: 'kpi.platformCompletion.sublabel', value: 'Week 4 / 8', trend: 'On track', trendUp: true, icon: 'Target', accent: 'green' },
];

// ── Weekly New Users (line chart) ──────────────────────────────

export const weeklyUserData: WeeklyUserData[] = [
  { week: 'W1', newUsers: 420 },
  { week: 'W2', newUsers: 680 },
  { week: 'W3', newUsers: 950 },
  { week: 'W4', newUsers: 1120 },
  { week: 'W5', newUsers: 1380 },
  { week: 'W6', newUsers: 1650 },
  { week: 'W7', newUsers: 1820 },
  { week: 'W8', newUsers: 2100 },
];

// ── Top Scam Types (bar chart) ─────────────────────────────────

export const scamTypeData: ScamTypeData[] = [
  { type: 'UPI Fraud', count: 387 },
  { type: 'OTP Scam', count: 312 },
  { type: 'Fake KYC', count: 256 },
  { type: 'Lottery/Prize', count: 198 },
  { type: 'Phishing Link', count: 174 },
  { type: 'Fake Customer Care', count: 105 },
];

// ── Users by Group (donut chart) ───────────────────────────────

export const userGroupData: UserGroupData[] = [
  { group: 'Senior Citizens', count: 4120, color: '#1E88E5' },
  { group: 'Small Merchants', count: 3480, color: '#43A047' },
  { group: 'Digital Service Users', count: 3640, color: '#FB8C00' },
  { group: 'Local Community', count: 1607, color: '#E53935' },
];

// ── Recent Scam Reports (table) ───────────────────────────────

export const recentScamReports: ScamReport[] = [
  { id: 'RPT-001', date: '2026-09-28', reporter: 'Ramesh K.', city: 'Pune', scamType: 'UPI Fraud', amountLost: '₹15,000', status: 'Reported', risk: 'scam' },
  { id: 'RPT-002', date: '2026-09-27', reporter: 'Lakshmi D.', city: 'Chennai', scamType: 'OTP Scam', amountLost: '₹8,500', status: 'Under Review', risk: 'scam' },
  { id: 'RPT-003', date: '2026-09-26', reporter: 'Arjun S.', city: 'Jaipur', scamType: 'Fake KYC', amountLost: '₹0', status: 'Resolved', risk: 'suspicious' },
  { id: 'RPT-004', date: '2026-09-25', reporter: 'Fatima B.', city: 'Hyderabad', scamType: 'Lottery/Prize', amountLost: '₹25,000', status: 'Reported', risk: 'scam' },
  { id: 'RPT-005', date: '2026-09-24', reporter: 'Vikram R.', city: 'Bengaluru', scamType: 'Phishing Link', amountLost: '₹0', status: 'Resolved', risk: 'suspicious' },
  { id: 'RPT-006', date: '2026-09-23', reporter: 'Sunita P.', city: 'Lucknow', scamType: 'Fake Customer Care', amountLost: '₹3,200', status: 'Under Review', risk: 'scam' },
  { id: 'RPT-007', date: '2026-09-22', reporter: 'Mohan L.', city: 'Patna', scamType: 'UPI Fraud', amountLost: '₹12,000', status: 'Reported', risk: 'scam' },
];

// ── Scam Library ───────────────────────────────────────────────

export const scamLibrary: ScamEntry[] = [
  { id: 'scam-01', category: 'UPI Fraud', risk: 'scam' },
  { id: 'scam-02', category: 'OTP Scam', risk: 'scam' },
  { id: 'scam-03', category: 'Fake KYC', risk: 'scam' },
  { id: 'scam-04', category: 'Lottery/Prize', risk: 'scam' },
  { id: 'scam-05', category: 'Phishing Link', risk: 'suspicious' },
  { id: 'scam-06', category: 'Fake Customer Care', risk: 'scam' },
  { id: 'scam-07', category: 'Phishing Link', risk: 'suspicious' },
  { id: 'scam-08', category: 'UPI Fraud', risk: 'scam' },
  { id: 'scam-09', category: 'Lottery/Prize', risk: 'scam' },
  { id: 'scam-10', category: 'OTP Scam', risk: 'suspicious' },
  { id: 'scam-11', category: 'Phishing Link', risk: 'suspicious' },
  { id: 'scam-12', category: 'Fake Customer Care', risk: 'scam' },
];

// ── Link Checker Mock Results ─────────────────────────────────

export interface LinkCheckResult {
  risk: RiskLevel;
  resultKey: string;
}

export function checkLink(input: string): LinkCheckResult {
  const text = input.toLowerCase().trim();
  if (!text) return { risk: 'safe', resultKey: 'linkChecker.results.empty' };

  const safeKeywords = ['https://safeclick', 'https://www.gov.in', 'https://cybercrime.gov.in'];
  for (const kw of safeKeywords) {
    if (text.includes(kw)) return { risk: 'safe', resultKey: 'linkChecker.results.trustedSafe' };
  }

  const scamKeywords = ['lottery', 'winner', 'kyc update', 'verify your account', 'processing fee', 'free data', 'claim now', 'urgent', 'your account will be blocked', 'click here to activate'];
  const suspiciousKeywords = ['http://', 'bit.ly', 'tinyurl', 'shortlink', 'free', 'offer', 'limited time'];

  const scamHits = scamKeywords.filter((k) => text.includes(k));
  if (scamHits.length >= 2) return { risk: 'scam', resultKey: 'linkChecker.results.scam' };

  const suspiciousHits = suspiciousKeywords.filter((k) => text.includes(k));
  if (scamHits.length === 1 || suspiciousHits.length >= 1) return { risk: 'suspicious', resultKey: 'linkChecker.results.suspicious' };

  return { risk: 'safe', resultKey: 'linkChecker.results.safe' };
}

// ── Learn & Quizzes ───────────────────────────────────────────

export const learnModules: LearnModule[] = [
  { id: 'mod-01', lessons: 6, completed: 4, progress: 67, icon: 'Smartphone' },
  { id: 'mod-02', lessons: 5, completed: 5, progress: 100, icon: 'ShieldCheck' },
  { id: 'mod-03', lessons: 4, completed: 2, progress: 50, icon: 'KeyRound' },
  { id: 'mod-04', lessons: 5, completed: 1, progress: 20, icon: 'ShoppingCart' },
  { id: 'mod-05', lessons: 3, completed: 0, progress: 0, icon: 'PhoneCall' },
  { id: 'mod-06', lessons: 4, completed: 3, progress: 75, icon: 'MessageCircle' },
];

export const quizResults: QuizResult[] = [
  { id: 'Q1', user: 'Ramesh K.', group: 'Senior Citizens', moduleKey: 'mod-01', scoreBefore: 35, scoreAfter: 80, date: '2026-09-28' },
  { id: 'Q2', user: 'Lakshmi D.', group: 'Digital Service Users', moduleKey: 'mod-02', scoreBefore: 50, scoreAfter: 90, date: '2026-09-27' },
  { id: 'Q3', user: 'Arjun S.', group: 'Small Merchants', moduleKey: 'mod-03', scoreBefore: 40, scoreAfter: 75, date: '2026-09-26' },
  { id: 'Q4', user: 'Fatima B.', group: 'Local Community', moduleKey: 'mod-04', scoreBefore: 30, scoreAfter: 70, date: '2026-09-25' },
  { id: 'Q5', user: 'Vikram R.', group: 'Digital Service Users', moduleKey: 'mod-05', scoreBefore: 45, scoreAfter: 85, date: '2026-09-24' },
  { id: 'Q6', user: 'Sunita P.', group: 'Senior Citizens', moduleKey: 'mod-06', scoreBefore: 25, scoreAfter: 65, date: '2026-09-23' },
  { id: 'Q7', user: 'Mohan L.', group: 'Small Merchants', moduleKey: 'mod-01', scoreBefore: 38, scoreAfter: 82, date: '2026-09-22' },
];

export const quizScoreComparison: QuizScoreComparison[] = [
  { moduleKey: 'Digital Payments', before: 35, after: 80 },
  { moduleKey: 'Phishing & Scams', before: 50, after: 90 },
  { moduleKey: 'OTP Security', before: 40, after: 75 },
  { moduleKey: 'Online Shopping', before: 30, after: 70 },
  { moduleKey: 'Reporting', before: 45, after: 85 },
  { moduleKey: 'Social Media', before: 25, after: 65 },
];

// ── Community Impact ──────────────────────────────────────────

export const beneficiaryGroups: BeneficiaryGroup[] = [
  { id: 'bg-01', group: 'Senior Citizens', icon: 'Users', count: 4120, completionRate: 72 },
  { id: 'bg-02', group: 'Small Merchants', icon: 'Store', count: 3480, completionRate: 65 },
  { id: 'bg-03', group: 'Digital Service Users', icon: 'Smartphone', count: 3640, completionRate: 78 },
  { id: 'bg-04', group: 'Local Community', icon: 'HeartHandshake', count: 1607, completionRate: 60 },
];

export const feedbackFeed: FeedbackEntry[] = [
  { id: 'F1', name: 'Ramesh K.', group: 'Senior Citizens', rating: 5, date: '2026-09-28', city: 'Pune' },
  { id: 'F2', name: 'Lakshmi D.', group: 'Digital Service Users', rating: 5, date: '2026-09-27', city: 'Chennai' },
  { id: 'F3', name: 'Arjun S.', group: 'Small Merchants', rating: 4, date: '2026-09-26', city: 'Jaipur' },
  { id: 'F4', name: 'Fatima B.', group: 'Local Community', rating: 5, date: '2026-09-25', city: 'Hyderabad' },
  { id: 'F5', name: 'Vikram R.', group: 'Digital Service Users', rating: 4, date: '2026-09-24', city: 'Bengaluru' },
  { id: 'F6', name: 'Sunita P.', group: 'Senior Citizens', rating: 5, date: '2026-09-23', city: 'Lucknow' },
];

export const topScamsMonth: TopScamMonth[] = [
  { id: 'TM1', type: 'UPI Fraud', reports: 387, trend: '+18%', trendUp: true },
  { id: 'TM2', type: 'OTP Scam', reports: 312, trend: '+12%', trendUp: true },
  { id: 'TM3', type: 'Fake KYC', reports: 256, trend: '+8%', trendUp: true },
  { id: 'TM4', type: 'Lottery/Prize', reports: 198, trend: '-5%', trendUp: false },
  { id: 'TM5', type: 'Phishing Link', reports: 174, trend: '+3%', trendUp: true },
  { id: 'TM6', type: 'Fake Customer Care', reports: 105, trend: '-2%', trendUp: false },
];

export const communityEvents: CommunityEvent[] = [
  { id: 'EV-01', titleKey: 'events.eventTitles.safeUpi', date: '2026-10-08', city: 'Pune', language: 'English & Hindi', audience: 'Senior Citizens', organiserKey: 'events.organisers.puneDigital', seatsLeft: 28 },
  { id: 'EV-02', titleKey: 'events.eventTitles.merchantShield', date: '2026-10-12', city: 'Jaipur', language: 'Hindi', audience: 'Small Merchants', organiserKey: 'events.organisers.jaipurBazaar', seatsLeft: 14 },
  { id: 'EV-03', titleKey: 'events.eventTitles.phishingSmart', date: '2026-10-18', city: 'Bengaluru', language: 'English', audience: 'Digital Service Users', organiserKey: 'events.organisers.cyberCollective', seatsLeft: 42 },
  { id: 'EV-04', titleKey: 'events.eventTitles.communitySafety', date: '2026-10-23', city: 'Lucknow', language: 'Hindi', audience: 'Local Community', organiserKey: 'events.organisers.awarenessNetwork', seatsLeft: 19 },
  { id: 'EV-05', titleKey: 'events.eventTitles.safeFestiveShopping', date: '2026-10-30', city: 'Chennai', language: 'English & Hindi', audience: 'Local Community', organiserKey: 'events.organisers.chennaiCivic', seatsLeft: 35 },
  { id: 'EV-06', titleKey: 'events.eventTitles.digitalPayments', date: '2026-11-05', city: 'Hyderabad', language: 'English', audience: 'Small Merchants', organiserKey: 'events.organisers.hyderabadConnect', seatsLeft: 11 },
];

export const eventToolkit: ToolkitItem[] = [
  { id: 'slides', icon: 'Presentation', titleKey: 'events.toolkit.slides.title', descriptionKey: 'events.toolkit.slides.description' },
  { id: 'poster', icon: 'Image', titleKey: 'events.toolkit.poster.title', descriptionKey: 'events.toolkit.poster.description' },
  { id: 'quiz', icon: 'ClipboardCheck', titleKey: 'events.toolkit.quiz.title', descriptionKey: 'events.toolkit.quiz.description' },
  { id: 'scammed', icon: 'ShieldAlert', titleKey: 'events.toolkit.scammed.title', descriptionKey: 'events.toolkit.scammed.description' },
];

export const pastCommunityEvents: PastCommunityEvent[] = [
  { id: 'PAST-01', titleKey: 'events.pastTitles.safeDigitalDiwali', date: '2026-09-12', city: 'Mumbai', attendees: 186, improvement: 32 },
  { id: 'PAST-02', titleKey: 'events.pastTitles.shopSafe', date: '2026-08-28', city: 'Kolkata', attendees: 124, improvement: 27 },
  { id: 'PAST-03', titleKey: 'events.pastTitles.familyCyberHour', date: '2026-08-15', city: 'Delhi', attendees: 241, improvement: 38 },
];
