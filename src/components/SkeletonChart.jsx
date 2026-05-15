function SkeletonChart() {
  return (
    <div className="animate-pulse rounded-[28px] border border-border bg-surface p-6 shadow-soft">
      <div className="mb-4 h-6 w-32 rounded-full bg-slate-200 dark:bg-slate-700" />
      <div className="space-y-3">
        <div className="h-40 rounded-3xl bg-slate-200 dark:bg-slate-700" />
        <div className="flex gap-3">
          <div className="h-20 w-full rounded-3xl bg-slate-200 dark:bg-slate-700" />
          <div className="h-20 w-full rounded-3xl bg-slate-200 dark:bg-slate-700" />
        </div>
      </div>
    </div>
  );
}

export default SkeletonChart;
