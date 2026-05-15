function SkeletonTable() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-soft">
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="h-4 w-24 rounded-full bg-slate-200 dark:bg-slate-700" />
              <div className="h-4 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkeletonTable;
