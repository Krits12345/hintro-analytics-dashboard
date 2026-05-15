import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import FeedbackHistory from './pages/FeedbackHistory';
import FeedbackModal from './components/FeedbackModal';

const STORAGE_USER = 'hintro-selected-user';
const STORAGE_THEME = 'hintro-theme';

function App() {
  const [selectedUser, setSelectedUser] = useState(() => {
    return localStorage.getItem(STORAGE_USER) || 'u2';
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(STORAGE_THEME) || 'light';
  });
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    localStorage.setItem(STORAGE_USER, selectedUser);
  }, [selectedUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_THEME, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const pageMotion = useMemo(
    () => ({
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.35, ease: 'easeOut' },
    }),
    []
  );

  return (
    <div className="min-h-screen bg-background text-text">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <Sidebar
          selectedUser={selectedUser}
          onSelectUser={setSelectedUser}
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          onOpenFeedback={() => setFeedbackOpen(true)}
        />
        <div className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <Navbar
            selectedUser={selectedUser}
            onSelectUser={setSelectedUser}
            onOpenFeedback={() => setFeedbackOpen(true)}
          />
          <motion.div key={location.pathname} {...pageMotion} className="mt-6">
            <Routes>
              <Route path="/" element={<Dashboard selectedUser={selectedUser} />} />
              <Route
                path="/feedback"
                element={<FeedbackHistory selectedUser={selectedUser} onOpenFeedback={() => setFeedbackOpen(true)} />}
              />
            </Routes>
          </motion.div>
        </div>
      </div>
      <FeedbackModal
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        selectedUser={selectedUser}
      />
    </div>
  );
}

export default App;
