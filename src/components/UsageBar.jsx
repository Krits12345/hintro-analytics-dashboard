function UsageBar({ label, used, limit, percentage }) {
  return (
    <div className="rounded-3xl border border-border bg-background p-4">
      <div className="mb-3 flex items-center justify-between text-sm text-muted">
        <span>{label}</span>
        <span>{used}/{limit}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
          style={{ width: `${Math.min(100, percentage)}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-muted">{percentage}% used</p>
    </div>
  );
}

export default UsageBar;
