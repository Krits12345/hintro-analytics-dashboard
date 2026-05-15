import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, BarChart, Bar, CartesianGrid, Legend } from 'recharts';
import { motion } from 'framer-motion';
import EmptyState from './EmptyState';
import { formatDate } from '../utils/formatDate';

const ringColors = ['#8b5cf6', '#4f46e5', '#c084fc'];

function DashboardAnalytics({ lastSessions, kbUsage, totalSessions, totalAIInteractions }) {
  const lineData = lastSessions.slice(-6).map((dateString, index) => ({
    label: formatDate(dateString).split(' ')[0],
    value: index + 1,
  }));

  const donutData = [
    { name: 'Used', value: kbUsage.used },
    { name: 'Remaining', value: Math.max(kbUsage.limit - kbUsage.used, 0) },
  ];

  const barData = [
    { name: 'Sessions', value: totalSessions },
    { name: 'AI interactions', value: totalAIInteractions },
  ];

  if (!lastSessions.length) {
    return (
      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
          <EmptyState
            title="No activity yet"
            description="Your recent session trend will appear here after the first call."
          />
        </div>
        <div className="space-y-5">
          <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
            <EmptyState title="KB usage" description="Track storage usage once you add knowledge files." />
          </div>
          <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
            <EmptyState title="Call comparison" description="See how sessions compare with AI interactions here." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[28px] border border-border bg-surface p-6 shadow-soft"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">Call trend</p>
            <h3 className="mt-2 text-2xl font-semibold text-text">Recent session activity</h3>
          </div>
          <p className="text-sm text-muted">Last 6 sessions</p>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={lineData} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)' }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)' }} />
            <Tooltip cursor={{ stroke: '#a78bfa', strokeDasharray: '3 3' }} />
            <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 5, fill: '#4f46e5' }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[28px] border border-border bg-surface p-6 shadow-soft"
        >
          <div className="mb-5">
            <p className="text-sm uppercase tracking-[0.2em] text-muted">KB usage</p>
            <h3 className="mt-2 text-2xl font-semibold text-text">Storage health</h3>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={donutData} dataKey="value" nameKey="name" innerRadius={64} outerRadius={88} paddingAngle={4}>
                {donutData.map((entry, index) => (
                  <Cell key={entry.name} fill={ringColors[index % ringColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 text-center text-sm text-muted">
            {Math.round((kbUsage.used / Math.max(kbUsage.limit, 1)) * 100)}% used of {kbUsage.limit} KB
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[28px] border border-border bg-surface p-6 shadow-soft"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Compare</p>
              <h3 className="mt-2 text-2xl font-semibold text-text">Sessions vs AI prompts</h3>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)' }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}

export default DashboardAnalytics;
