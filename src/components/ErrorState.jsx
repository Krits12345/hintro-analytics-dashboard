import { motion } from 'framer-motion';
import { FiAlertTriangle, FiRefreshCcw } from 'react-icons/fi';

function ErrorState({ message = 'Oops, something went wrong.', onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="rounded-[28px] border border-rose-300 bg-rose-50 p-7 text-center shadow-soft"
    >
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-rose-100 text-rose-600">
        <FiAlertTriangle size={28} />
      </div>
      <h3 className="text-xl font-semibold text-rose-900">{message}</h3>
      <p className="mt-2 text-sm text-rose-700">Please try again or refresh the page.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center justify-center rounded-3xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
      >
        <FiRefreshCcw className="mr-2" /> Retry
      </button>
    </motion.div>
  );
}

export default ErrorState;
