import { motion } from 'framer-motion';
import { formatDate } from '../utils/formatDate';

function StatsChart({ lastSessions }) {
  const points = lastSessions.slice(-5).map((dateString) => {
    const date = new Date(dateString);
    return {
      key: dateString, // Use the date string as unique key
      label: formatDate(dateString).split(' ')[0],
      value: date.getDate(),
    };
  });

  const maxValue = points.length > 0 ? Math.max(...points.map((item) => item.value)) : 5;

  if (points.length === 0) {
    return (
      <div className="rounded-[28px] border border-border bg-surface p-6 text-center text-sm text-muted shadow-soft">
        No recent sessions to display yet.
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text">Recent sessions</h3>
          <p className="text-sm text-muted">A quick glance at your latest call rhythm.</p>
        </div>
      </div>
      <div className="flex items-end gap-4">
        {points.map((point) => {
          const height = Math.max(24, (point.value / maxValue) * 120);
          return (
            <motion.div
              key={point.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="relative flex h-32 w-7 items-end rounded-3xl bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full w-full rounded-3xl bg-gradient-to-t from-primary to-secondary"
                  style={{ height }}
                />
              </div>
              <span className="text-xs text-muted">{point.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default StatsChart;
