import { motion } from 'framer-motion';
import { FiCheckCircle, FiUsers } from 'react-icons/fi';

function UserSwitcher({ selectedUser, onSelectUser }) {
  return (
    <div className="space-y-4 rounded-[28px] border border-border bg-background p-4 shadow-soft">
      <div className="flex items-center gap-3 rounded-3xl border border-border bg-surface px-4 py-3">
        <FiUsers className="text-primary" size={22} />
        <div>
          <p className="text-sm font-medium text-text">Switch user</p>
          <p className="text-sm text-muted">Choose between U1 and U2 for the dashboard.</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {['u1', 'u2'].map((user) => {
          const active = selectedUser === user;
          return (
            <motion.button
              key={user}
              type="button"
              onClick={() => onSelectUser(user)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-3xl border px-4 py-4 text-left text-sm font-semibold transition duration-300 ${
                active
                  ? 'border-primary bg-gradient-to-br from-primary to-violet-600 text-white shadow-[0_0_0_8px_rgba(124,58,237,0.18)]'
                  : 'border-border bg-surface text-text hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span>{user.toUpperCase()}</span>
                {active ? (
                  <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    <FiCheckCircle className="mr-1 text-[10px]" /> Current
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-xs font-normal text-muted">{user === 'u1' ? 'New user view' : 'Active user view'}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default UserSwitcher;
