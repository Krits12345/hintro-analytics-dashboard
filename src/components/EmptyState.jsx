import { motion } from 'framer-motion';
import { FiSmile, FiTrendingUp } from 'react-icons/fi';

function EmptyState({ title, description, ctaLabel, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="rounded-[28px] border border-border bg-surface p-8 text-center shadow-soft"
    >
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
        <FiSmile size={32} />
      </div>
      <h3 className="text-2xl font-semibold text-text">{title}</h3>
      <p className="mt-3 text-sm text-muted">{description}</p>
      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center rounded-3xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
        >
          <FiTrendingUp className="mr-2" /> {ctaLabel}
        </button>
      ) : null}
    </motion.div>
  );
}

export default EmptyState;
