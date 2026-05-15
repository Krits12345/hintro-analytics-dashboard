import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FiBarChart2, FiMessageSquare, FiMoon, FiSun, FiUser, FiShield, FiStar } from 'react-icons/fi';
import { useProfile } from '../hooks/useProfile';
import { useDashboard } from '../hooks/useDashboard';
import UserSwitcher from './UserSwitcher';

const navItems = [
  { label: 'Dashboard', path: '/', icon: FiBarChart2 },
  { label: 'Feedback history', path: '/feedback', icon: FiMessageSquare },
];

function Sidebar({ selectedUser, onSelectUser, theme, onToggleTheme, onOpenFeedback }) {
  const location = useLocation();
  const profileQuery = useProfile(selectedUser);
  const dashboardQuery = useDashboard(selectedUser);

  const name = profileQuery.data?.name ?? 'Unknown user';
  const plan = dashboardQuery.data?.plan ? `${dashboardQuery.data.plan} plan` : 'Starter plan';
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-full border-b border-border bg-surface px-4 py-5 shadow-soft sm:w-80 sm:border-r sm:border-b-0 lg:min-h-screen lg:pb-10"
    >
      <div className="mx-auto flex max-w-md flex-col gap-5 lg:max-w-none">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-muted">Hintro</p>
            <h1 className="text-2xl font-semibold text-text">Agent Hub</h1>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-2xl bg-primary/10 p-3 text-primary transition hover:bg-primary/20"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>

        <div className="rounded-[28px] border border-border bg-background p-5 shadow-soft">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-2xl font-semibold text-primary">
              {initials || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Signed in as</p>
              <h2 className="truncate text-lg font-semibold text-text">{name}</h2>
              <p className="mt-1 text-sm text-muted">{plan}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 rounded-[24px] bg-slate-950/5 p-4 text-sm text-muted">
            <div className="flex items-center gap-2">
              <FiUser className="text-primary" />
              Profile connected
            </div>
            <div className="flex items-center gap-2">
              <FiShield className="text-primary" />
              Secure local preferences
            </div>
            <div className="flex items-center gap-2">
              <FiStar className="text-primary" />
              Personalized insights
            </div>
          </div>
        </div>

        <UserSwitcher selectedUser={selectedUser} onSelectUser={onSelectUser} />

        <div className="space-y-3 rounded-[28px] border border-border bg-background p-4 shadow-soft">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition duration-300 ${
                  active
                    ? 'bg-primary text-white shadow-[0_20px_50px_rgba(79,70,229,0.15)]'
                    : 'text-text hover:-translate-y-1 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="rounded-[28px] border border-border bg-background p-6 shadow-soft">
          <p className="mb-3 text-sm font-medium text-text">Send feedback</p>
          <p className="mb-4 text-sm text-muted">Saved locally and independent of your dashboard data.</p>
          <button
            type="button"
            onClick={onOpenFeedback}
            className="inline-flex w-full items-center justify-center rounded-3xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-secondary"
          >
            <FiMessageSquare className="mr-2" /> Share feedback
          </button>
        </div>

        <div className="rounded-[28px] border border-border bg-background p-5 text-sm text-muted shadow-soft">
          <p className="text-xs uppercase tracking-[0.24em] text-muted">Pro tip</p>
          <p className="mt-2 leading-6 text-text/80">Switch users to compare a fresh account and a live activity feed instantly.</p>
        </div>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
