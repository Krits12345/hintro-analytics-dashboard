function MetricBadge({ label, value }) {
  return (
    <div className="rounded-3xl border border-border bg-background px-4 py-3 text-sm text-text shadow-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">{label}</p>
      <p className="mt-2 text-xl font-semibold text-text">{value}</p>
    </div>
  );
}

export default MetricBadge;
