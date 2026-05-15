import { FiBarChart2 } from 'react-icons/fi';

function EmptyChart({ title, description }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-[28px] border border-border bg-background p-6 text-center shadow-soft">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
        <FiBarChart2 size={24} />
      </div>
      <h3 className="text-lg font-semibold text-text">{title}</h3>
      <p className="max-w-sm text-sm text-muted">{description}</p>
    </div>
  );
}

export default EmptyChart;
