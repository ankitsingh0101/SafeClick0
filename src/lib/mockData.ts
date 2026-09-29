// ─────────────────────────────────────────────────────────────
// SafeClick — Mock Data
// All data is mocked here so it can later be swapped for a FastAPI backend.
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
  label: string;
  value: string;
  sublabel: string;
  trend?: string;
  trendUp?: boolean;
  icon: string; // lucide icon name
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
  title: string;
  category: ScamCategory;
  risk: RiskLevel;
  description: string;
  steps: string[];
}

export interface LearnModule {
  id: string;
  title: string;
  description: string;
  lessons: number;
  completed: number;
  progress: number;
  icon: string;
}

export interface QuizResult {
  id: string;
  user: string;
  group: UserGroup;
  module: string;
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
  description: string;
  stat: string;
}

export interface FeedbackEntry {
  id: string;
  name: string;
  group: UserGroup;
  rating: number;
  comment: string;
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

// ── Overview KPIs ──────────────────────────────────────────────

export const kpiData: KpiData[] = [
  {
    id: 'total-users',
    label: 'Total Users',
    value: '12,847',
    sublabel: 'Registered learners',
    trend: '+8.2%',
    trendUp: true,
    icon: 'Users',
    accent: 'blue',
  },
  {
    id: 'active-week',
    label: 'Active This Week',
    value: '3,215',
    sublabel: 'Unique logins (7d)',
    trend: '+12.4%',
    trendUp: true,
    icon: 'Activity',
    accent: 'green',
  },
  {
    id: 'avg-quiz',
    label: 'Avg Quiz Score',
    value: '78%',
    sublabel: '+14% improvement',
    trend: '+14%',
    trendUp: true,
    icon: 'GraduationCap',
    accent: 'blue',
  },
  {
    id: 'scams-reported',
    label: 'Scams Reported',
    value: '1,432',
    sublabel: 'Via platform',
    trend: '+23%',
    trendUp: true,
    icon: 'ShieldAlert',
    accent: 'red',
  },
  {
    id: 'engagement',
    label: 'Content Engagement',
    value: '64%',
    sublabel: 'Avg completion rate',
    trend: '+5.1%',
    trendUp: true,
    icon: 'TrendingUp',
    accent: 'amber',
  },
  {
    id: 'platform-completion',
    label: 'Platform Completion',
    value: 'Week 4 / 8',
    sublabel: '50% milestone',
    trend: 'On track',
    trendUp: true,
    icon: 'Target',
    accent: 'green',
  },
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
  {
    id: 'RPT-001',
    date: '2026-09-28',
    reporter: 'Ramesh K.',
    city: 'Pune',
    scamType: 'UPI Fraud',
    amountLost: '₹15,000',
    status: 'Reported',
    risk: 'scam',
  },
  {
    id: 'RPT-002',
    date: '2026-09-27',
    reporter: 'Lakshmi D.',
    city: 'Chennai',
    scamType: 'OTP Scam',
    amountLost: '₹8,500',
    status: 'Under Review',
    risk: 'scam',
  },
  {
    id: 'RPT-003',
    date: '2026-09-26',
    reporter: 'Arjun S.',
    city: 'Jaipur',
    scamType: 'Fake KYC',
    amountLost: '₹0',
    status: 'Resolved',
    risk: 'suspicious',
  },
  {
    id: 'RPT-004',
    date: '2026-09-25',
    reporter: 'Fatima B.',
    city: 'Hyderabad',
    scamType: 'Lottery/Prize',
    amountLost: '₹25,000',
    status: 'Reported',
    risk: 'scam',
  },
  {
    id: 'RPT-005',
    date: '2026-09-24',
    reporter: 'Vikram R.',
    city: 'Bengaluru',
    scamType: 'Phishing Link',
    amountLost: '₹0',
    status: 'Resolved',
    risk: 'suspicious',
  },
  {
    id: 'RPT-006',
    date: '2026-09-23',
    reporter: 'Sunita P.',
    city: 'Lucknow',
    scamType: 'Fake Customer Care',
    amountLost: '₹3,200',
    status: 'Under Review',
    risk: 'scam',
  },
  {
    id: 'RPT-007',
    date: '2026-09-22',
    reporter: 'Mohan L.',
    city: 'Patna',
    scamType: 'UPI Fraud',
    amountLost: '₹12,000',
    status: 'Reported',
    risk: 'scam',
  },
];

// ── Scam Library ───────────────────────────────────────────────

export const scamLibrary: ScamEntry[] = [
  {
    id: 'scam-01',
    title: 'Fake UPI Payment Request',
    category: 'UPI Fraud',
    risk: 'scam',
    description: 'A fraudster sends a "payment request" instead of sending money, tricking you into approving a debit from your account.',
    steps: [
      'Never approve a payment request from an unknown person.',
      'Check whether money is coming IN or going OUT before entering your PIN.',
      'Block the contact and report the number on the platform.',
      'If money was debited, call 1930 immediately.',
    ],
  },
  {
    id: 'scam-02',
    title: 'Screen-Sharing OTP Theft',
    category: 'OTP Scam',
    risk: 'scam',
    description: 'Caller pretends to be from your bank and asks you to share an OTP or install a screen-sharing app to "verify" your account.',
    steps: [
      'Never share your OTP with anyone — banks never ask for it.',
      'Uninstall any screen-sharing app a stranger asked you to install.',
      'Do not give remote access to your phone.',
      'Report the caller\'s number and call your bank\'s official helpline.',
    ],
  },
  {
    id: 'scam-03',
    title: 'Fake KYC Update SMS',
    category: 'Fake KYC',
    risk: 'scam',
    description: 'SMS claims your bank account or wallet will be blocked unless you click a link and update KYC details immediately.',
    steps: [
      'Do not click any link in the SMS.',
      'Open your bank\'s official app or website directly instead.',
      'Forward the SMS to 1909 to report as spam.',
      'Delete the message and warn family members.',
    ],
  },
  {
    id: 'scam-04',
    title: 'Lottery Winner Scam',
    category: 'Lottery/Prize',
    risk: 'scam',
    description: 'You receive a call or message saying you won a lottery or prize and must pay a "processing fee" to claim it.',
    steps: [
      'Remember: real lotteries never ask for fees upfront.',
      'Do not share any personal or banking details.',
      'Do not transfer any "processing fee" or "tax".',
      'Report the number to 1930 and block it.',
    ],
  },
  {
    id: 'scam-05',
    title: 'Phishing Email Link',
    category: 'Phishing Link',
    risk: 'suspicious',
    description: 'Email looks like it is from your bank or a service, with a link that takes you to a fake login page designed to steal credentials.',
    steps: [
      'Check the sender\'s email address carefully.',
      'Do not click the link — type the official website address yourself.',
      'Look for "https" and the correct domain in the address bar.',
      'If you entered details, change your password immediately.',
    ],
  },
  {
    id: 'scam-06',
    title: 'Fake Customer Care Number',
    category: 'Fake Customer Care',
    risk: 'scam',
    description: 'Fake customer support numbers appear in search results or social media, asking for remote access or payment to "fix" a problem.',
    steps: [
      'Only use customer care numbers from the official website or app.',
      'Never pay for customer support — genuine support is free.',
      'Do not install any app they suggest.',
      'Report the fake number on the platform and to 1930.',
    ],
  },
  {
    id: 'scam-07',
    title: 'Suspicious WhatsApp Forward',
    category: 'Phishing Link',
    risk: 'suspicious',
    description: 'A forwarded message claims a free data offer or government scheme with a link that collects personal information.',
    steps: [
      'Do not click links in forwarded messages.',
      'Verify any scheme on the official government website.',
      'Ask the sender where they got the information.',
      'Report the message as spam in WhatsApp.',
    ],
  },
  {
    id: 'scam-08',
    title: 'QR Code Payment Scam',
    category: 'UPI Fraud',
    risk: 'scam',
    description: 'A merchant or stranger asks you to scan a QR code to "receive" money, but scanning it actually deducts money from your account.',
    steps: [
      'Remember: scanning a QR code never RECEIVES money — it only pays.',
      'Always check the amount before entering your PIN.',
      'Refuse to scan QR codes from unknown people.',
      'If debited, call 1930 and file a complaint immediately.',
    ],
  },
  {
    id: 'scam-09',
    title: 'Investment Scheme Fraud',
    category: 'Lottery/Prize',
    risk: 'scam',
    description: 'WhatsApp or Telegram group promises high returns on small investments, but the app or website is fake and money disappears.',
    steps: [
      'Be wary of guaranteed high returns — no genuine investment is risk-free.',
      'Check if the investment platform is SEBI-registered.',
      'Do not transfer money to unknown UPI IDs or accounts.',
      'Report the group and any links to 1930.',
    ],
  },
  {
    id: 'scam-10',
    title: 'SIM Card Upgrade Fraud',
    category: 'OTP Scam',
    risk: 'suspicious',
    description: 'Caller says your SIM will be deactivated and asks you to reply to an SMS or share an OTP, enabling SIM swap fraud.',
    steps: [
      'Do not share any OTP for SIM-related calls.',
      'Contact your telecom operator directly via their official number.',
      'Check if your phone suddenly loses signal — a sign of SIM swap.',
      'Report the incident to your operator and 1930.',
    ],
  },
  {
    id: 'scam-11',
    title: 'Fake Delivery Notification',
    category: 'Phishing Link',
    risk: 'suspicious',
    description: 'SMS about a package delivery contains a link to a fake page asking for payment or personal details for "redelivery".',
    steps: [
      'Do not click links in delivery SMS from unknown senders.',
      'Track your order on the official shopping app or website.',
      'Never pay extra for "redelivery" through a link.',
      'Delete the SMS and report it as spam.',
    ],
  },
  {
    id: 'scam-12',
    title: 'Fake Refund Customer Care',
    category: 'Fake Customer Care',
    risk: 'scam',
    description: 'Caller claims to be from a shopping app offering a refund, then asks for OTP or UPI PIN to "process" the refund.',
    steps: [
      'Refunds are automatic — no one needs your OTP or PIN.',
      'Hang up and check your order status in the official app.',
      'Never share UPI PIN or OTP for refunds.',
      'Report the number on the platform and to 1930.',
    ],
  },
];

// ── Link Checker Mock Results ─────────────────────────────────

export interface LinkCheckResult {
  risk: RiskLevel;
  reasons: string[];
  actions: string[];
}

export function checkLink(input: string): LinkCheckResult {
  const text = input.toLowerCase().trim();
  if (!text) {
    return { risk: 'safe', reasons: [], actions: ['Enter a link or message above to check it.'] };
  }

  const scamKeywords = ['lottery', 'winner', 'kyc update', 'verify your account', 'processing fee', 'free data', 'claim now', 'urgent', 'your account will be blocked', 'click here to activate'];
  const suspiciousKeywords = ['http://', 'bit.ly', 'tinyurl', 'shortlink', 'free', 'offer', 'limited time'];
  const safeKeywords = ['https://safeclick', 'https://www.gov.in', 'https://cybercrime.gov.in'];

  for (const kw of safeKeywords) {
    if (text.includes(kw)) {
      return {
        risk: 'safe',
        reasons: ['Link uses a secure HTTPS connection.', 'Domain matches a known trusted source.'],
        actions: ['This link appears safe to open.', 'Always verify you are on the correct website before entering details.'],
      };
    }
  }

  const scamHits = scamKeywords.filter((k) => text.includes(k));
  if (scamHits.length >= 2) {
    return {
      risk: 'scam',
      reasons: [
        'Multiple high-risk keywords detected (e.g. lottery, urgent, blocked account).',
        'Pressure tactics designed to make you act without thinking.',
        'Requests for personal or financial information.',
      ],
      actions: [
        'Do NOT click any links in the message.',
        'Do NOT share OTP, PIN, or personal details.',
        'Block the sender and report to 1930.',
        'Forward suspicious SMS to 1909 to report as spam.',
      ],
    };
  }

  const suspiciousHits = suspiciousKeywords.filter((k) => text.includes(k));
  if (scamHits.length === 1 || suspiciousHits.length >= 1) {
    return {
      risk: 'suspicious',
      reasons: [
        'Contains shortened or unverified URL.',
        'Uses urgent or promotional language.',
        'Cannot verify the sender or destination.',
      ],
      actions: [
        'Do NOT enter personal or banking details.',
        'Verify the source through an official app or website.',
        'If unsure, do not click — ask a family member for help.',
      ],
    };
  }

  return {
    risk: 'safe',
    reasons: ['No known scam patterns detected.', 'No suspicious keywords or shortened links found.'],
    actions: ['This message appears safe.', 'Stay alert — scammers change tactics frequently.'],
  };
}

// ── Learn & Quizzes ───────────────────────────────────────────

export const learnModules: LearnModule[] = [
  {
    id: 'mod-01',
    title: 'Digital Payments Safety',
    description: 'Learn how to use UPI, QR codes, and wallets safely.',
    lessons: 6,
    completed: 4,
    progress: 67,
    icon: 'Smartphone',
  },
  {
    id: 'mod-02',
    title: 'Spotting Phishing & Scams',
    description: 'Identify fake messages, emails, and phishing links.',
    lessons: 5,
    completed: 5,
    progress: 100,
    icon: 'ShieldCheck',
  },
  {
    id: 'mod-03',
    title: 'OTP & Password Security',
    description: 'Protect your accounts with strong passwords and OTP hygiene.',
    lessons: 4,
    completed: 2,
    progress: 50,
    icon: 'KeyRound',
  },
  {
    id: 'mod-04',
    title: 'Safe Online Shopping',
    description: 'Shop online without falling for fake offers or refund scams.',
    lessons: 5,
    completed: 1,
    progress: 20,
    icon: 'ShoppingCart',
  },
  {
    id: 'mod-05',
    title: 'Reporting Cybercrime',
    description: 'How and where to report fraud — 1930, cybercrime.gov.in.',
    lessons: 3,
    completed: 0,
    progress: 0,
    icon: 'PhoneCall',
  },
  {
    id: 'mod-06',
    title: 'Social Media Safety',
    description: 'Protect your privacy and avoid scams on WhatsApp and social apps.',
    lessons: 4,
    completed: 3,
    progress: 75,
    icon: 'MessageCircle',
  },
];

export const quizResults: QuizResult[] = [
  { id: 'Q1', user: 'Ramesh K.', group: 'Senior Citizens', module: 'Digital Payments Safety', scoreBefore: 35, scoreAfter: 80, date: '2026-09-28' },
  { id: 'Q2', user: 'Lakshmi D.', group: 'Digital Service Users', module: 'Spotting Phishing & Scams', scoreBefore: 50, scoreAfter: 90, date: '2026-09-27' },
  { id: 'Q3', user: 'Arjun S.', group: 'Small Merchants', module: 'OTP & Password Security', scoreBefore: 40, scoreAfter: 75, date: '2026-09-26' },
  { id: 'Q4', user: 'Fatima B.', group: 'Local Community', module: 'Safe Online Shopping', scoreBefore: 30, scoreAfter: 70, date: '2026-09-25' },
  { id: 'Q5', user: 'Vikram R.', group: 'Digital Service Users', module: 'Reporting Cybercrime', scoreBefore: 45, scoreAfter: 85, date: '2026-09-24' },
  { id: 'Q6', user: 'Sunita P.', group: 'Senior Citizens', module: 'Social Media Safety', scoreBefore: 25, scoreAfter: 65, date: '2026-09-23' },
  { id: 'Q7', user: 'Mohan L.', group: 'Small Merchants', module: 'Digital Payments Safety', scoreBefore: 38, scoreAfter: 82, date: '2026-09-22' },
];

export const quizScoreComparison = [
  { module: 'Digital Payments', before: 35, after: 80 },
  { module: 'Phishing & Scams', before: 50, after: 90 },
  { module: 'OTP Security', before: 40, after: 75 },
  { module: 'Online Shopping', before: 30, after: 70 },
  { module: 'Reporting', before: 45, after: 85 },
  { module: 'Social Media', before: 25, after: 65 },
];

// ── Community Impact ──────────────────────────────────────────

export const beneficiaryGroups: BeneficiaryGroup[] = [
  {
    id: 'bg-01',
    group: 'Senior Citizens',
    icon: 'Users',
    count: 4120,
    completionRate: 72,
    description: 'Special focus on OTP, UPI, and phone-call scams targeting older adults.',
    stat: '68% now recognize fake calls',
  },
  {
    id: 'bg-02',
    group: 'Small Merchants',
    icon: 'Store',
    count: 3480,
    completionRate: 65,
    description: 'Training on QR code fraud, fake payment confirmations, and refund scams.',
    stat: '₹4.2L saved from QR scams',
  },
  {
    id: 'bg-03',
    group: 'Digital Service Users',
    icon: 'Smartphone',
    count: 3640,
    completionRate: 78,
    description: 'Awareness on phishing links, fake apps, and social media fraud.',
    stat: '1,200 phishing links reported',
  },
  {
    id: 'bg-04',
    group: 'Local Community',
    icon: 'HeartHandshake',
    count: 1607,
    completionRate: 60,
    description: 'Community-led awareness drives in neighbourhoods and local groups.',
    stat: '45 awareness drives held',
  },
];

export const feedbackFeed: FeedbackEntry[] = [
  { id: 'F1', name: 'Ramesh K.', group: 'Senior Citizens', rating: 5, comment: 'I now check every payment request carefully. This training saved me from a scam.', date: '2026-09-28', city: 'Pune' },
  { id: 'F2', name: 'Lakshmi D.', group: 'Digital Service Users', rating: 5, comment: 'The phishing examples were very real. I learned to check links before clicking.', date: '2026-09-27', city: 'Chennai' },
  { id: 'F3', name: 'Arjun S.', group: 'Small Merchants', rating: 4, comment: 'Good module on QR code fraud. Helped me train my shop staff too.', date: '2026-09-26', city: 'Jaipur' },
  { id: 'F4', name: 'Fatima B.', group: 'Local Community', rating: 5, comment: 'We held an awareness drive in our colony after completing the course.', date: '2026-09-25', city: 'Hyderabad' },
  { id: 'F5', name: 'Vikram R.', group: 'Digital Service Users', rating: 4, comment: 'The reporting module showed me how to use 1930. Very helpful.', date: '2026-09-24', city: 'Bengaluru' },
  { id: 'F6', name: 'Sunita P.', group: 'Senior Citizens', rating: 5, comment: 'My grandson helped me with the quizzes. I feel much more confident now.', date: '2026-09-23', city: 'Lucknow' },
];

export const topScamsMonth: TopScamMonth[] = [
  { id: 'TM1', type: 'UPI Fraud', reports: 387, trend: '+18%', trendUp: true },
  { id: 'TM2', type: 'OTP Scam', reports: 312, trend: '+12%', trendUp: true },
  { id: 'TM3', type: 'Fake KYC', reports: 256, trend: '+8%', trendUp: true },
  { id: 'TM4', type: 'Lottery/Prize', reports: 198, trend: '-5%', trendUp: false },
  { id: 'TM5', type: 'Phishing Link', reports: 174, trend: '+3%', trendUp: true },
  { id: 'TM6', type: 'Fake Customer Care', reports: 105, trend: '-2%', trendUp: false },
];

// ── Translations (EN / HI) ─────────────────────────────────────

export const translations = {
  en: {
    overview: 'Overview',
    scamLibrary: 'Scam Library',
    linkChecker: 'Link Checker',
    learnQuizzes: 'Learn & Quizzes',
    community: 'Community Impact',
    settings: 'Settings',
    search: 'Search...',
    beenScammed: 'Been scammed? Call 1930 (National Cyber Crime Helpline) or report at cybercrime.gov.in',
    tagline: 'Making Digital Safety Simple for Everyone',
    profile: 'Profile',
    language: 'Language',
    textSize: 'Text Size',
    notifications: 'Notifications',
  },
  hi: {
    overview: 'अवलोकन',
    scamLibrary: 'घोटाला पुस्तकालय',
    linkChecker: 'लिंक चेकर',
    learnQuizzes: 'सीखें और क्विज़',
    community: 'सामुदायिक प्रभाव',
    settings: 'सेटिंग्स',
    search: 'खोजें...',
    beenScammed: 'घोटाले का शिकार? 1930 पर कॉल करें (राष्ट्रीय साइबर क्राइम हेल्पलाइन) या cybercrime.gov.in पर रिपोर्ट करें',
    tagline: 'हर किसी के लिए डिजिटल सुरक्षा आसान बनाना',
    profile: 'प्रोफ़ाइल',
    language: 'भाषा',
    textSize: 'टेक्स्ट आकार',
    notifications: 'सूचनाएं',
  },
} as const;

export type Language = keyof typeof translations;
