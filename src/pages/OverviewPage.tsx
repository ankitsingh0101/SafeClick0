import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from 'recharts';
import KpiCard from '@/components/KpiCard';
import ChartCard from '@/components/ChartCard';
import RiskBadge from '@/components/RiskBadge';
import { KpiSkeleton, ChartSkeleton, TableSkeleton } from '@/components/Skeletons';
import {
  kpiData, weeklyUserData, scamTypeData, userGroupData, recentScamReports,
} from '@/lib/mockData';

export default function OverviewPage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <KpiSkeleton key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ChartSkeleton /><ChartSkeleton />
        </div>
        <TableSkeleton />
      </div>
    );
  }

  const localizedScamTypeData = scamTypeData.map((d) => ({ ...d, typeLabel: t(`categories.${d.type}`) }));
  const localizedUserGroupData = userGroupData.map((d) => ({ ...d, groupLabel: t(`groups.${d.group}`) }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-white">{t('overview.title')}</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500">{t('overview.subtitle')}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiData.map((kpi) => <KpiCard key={kpi.id} kpi={kpi} />)}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title={t('overview.weeklyNewUsers')} subtitle={t('overview.weeklyNewUsersSub')} ariaLabel={t('overview.weeklyNewUsers')}>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={weeklyUserData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid #e5e7eb', fontSize: '0.875rem' }} />
              <Line type="monotone" dataKey="newUsers" stroke="#1E88E5" strokeWidth={2.5} dot={{ r: 4, fill: '#1E88E5' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t('overview.topScamTypes')} subtitle={t('overview.topScamTypesSub')} ariaLabel={t('overview.topScamTypes')}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={localizedScamTypeData} layout="vertical" margin={{ top: 5, right: 10, bottom: 5, left: 100 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="typeLabel" tick={{ fontSize: 11 }} width={100} />
              <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid #e5e7eb', fontSize: '0.875rem' }} />
              <Bar dataKey="count" fill="#1E88E5" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title={t('overview.usersByGroup')} subtitle={t('overview.usersByGroupSub')} ariaLabel={t('overview.usersByGroup')}>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={localizedUserGroupData} dataKey="count" nameKey="groupLabel" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3}>
                {localizedUserGroupData.map((entry) => (
                  <Cell key={entry.group} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid #e5e7eb', fontSize: '0.875rem' }} />
              <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t('overview.recentScamReports')} subtitle={t('overview.recentScamReportsSub')} ariaLabel={t('overview.recentScamReports')}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-left">
                  <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('overview.tableDate')}</th>
                  <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('overview.tableReporter')}</th>
                  <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('overview.tableType')}</th>
                  <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('overview.tableAmount')}</th>
                  <th className="pb-2 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('overview.tableRisk')}</th>
                </tr>
              </thead>
              <tbody>
                {recentScamReports.slice(0, 6).map((report) => (
                  <tr key={report.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                    <td className="py-2.5 pr-3 text-gray-500 dark:text-gray-400 whitespace-nowrap">{report.date}</td>
                    <td className="py-2.5 pr-3">
                      <p className="font-medium">{report.reporter}</p>
                      <p className="text-xs text-gray-400">{report.city}</p>
                    </td>
                    <td className="py-2.5 pr-3 text-gray-600 dark:text-gray-400">{t(`categories.${report.scamType}`)}</td>
                    <td className="py-2.5 pr-3 font-medium">{report.amountLost}</td>
                    <td className="py-2.5"><RiskBadge risk={report.risk} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
