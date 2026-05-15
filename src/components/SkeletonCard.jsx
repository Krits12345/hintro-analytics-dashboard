function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[28px] border border-border bg-surface p-6 shadow-soft">
      <div className="h-6 w-32 rounded-full bg-slate-200 dark:bg-slate-700" />
      <div className="mt-6 h-10 w-3/4 rounded-2xl bg-slate-200 dark:bg-slate-700" />
      <div className="mt-5 grid gap-3">
        <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>
  );
}

export default SkeletonCard;
