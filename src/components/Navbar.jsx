import { motion } from 'framer-motion';
import { FiRefreshCcw, FiBell, FiSearch } from 'react-icons/fi';
import { useMemo, useState } from 'react';
import UserSwitcher from './UserSwitcher';

function Navbar({ selectedUser, onOpenFeedback }) {
  const [search, setSearch] = useState('');

  const subtitle = useMemo(
    () => (selectedUser === 'u1' ? 'New user mode — empty dashboard loaded' : 'Active user mode — randomized data loaded'),
    [selectedUser]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col gap-5 rounded-[28px] border border-border bg-surface p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="text-sm text-muted">Welcome back</p>
        <h2 className="text-2xl font-semibold text-text">Your Hintro dashboard</h2>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex w-full items-center gap-3 rounded-[28px] border border-border bg-background px-4 py-3 text-sm text-text shadow-sm transition duration-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:w-auto">
          <FiSearch className="text-muted" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search notes or sessions"
            className="w-full bg-transparent outline-none placeholder:text-muted"
          />
        </div>

        <button
          type="button"
          onClick={onOpenFeedback}
          className="inline-flex items-center justify-center rounded-3xl bg-primary px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-secondary"
        >
          <FiBell className="mr-2" /> Feedback
        </button>
      </div>
    </motion.div>
  );
}

export default Navbar;
