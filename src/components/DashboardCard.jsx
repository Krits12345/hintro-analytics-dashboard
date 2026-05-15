import { motion } from 'framer-motion';

function DashboardCard({ title, icon, value, foot, children, className = '' }) {
  const Icon = icon;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`rounded-[28px] border border-border bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">{title}</p>
          {value && <h3 className="mt-3 text-3xl font-semibold text-text">{value}</h3>}
        </div>
        {Icon ? <Icon className="text-primary" size={28} /> : null}
      </div>
      {children}
      {foot ? <div className="mt-6 text-sm text-muted">{foot}</div> : null}
    </motion.div>
  );
}

export default DashboardCard;
