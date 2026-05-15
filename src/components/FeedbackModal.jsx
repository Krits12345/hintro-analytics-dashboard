import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'hintro-feedback';

function loadFeedback() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function saveFeedback(entry) {
  const entries = loadFeedback();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...entries]));
}

function FeedbackModal({ isOpen, onClose, selectedUser }) {
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setMessage('');
    }
  }, [isOpen]);

  const canSubmit = useMemo(() => message.trim().length >= 10, [message]);

  const handleSubmit = () => {
    if (!canSubmit) return;
    const entry = {
      id: `${Date.now()}-${selectedUser}`,
      user: selectedUser,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    saveFeedback(entry);
    setMessage('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-2xl rounded-[32px] border border-border bg-surface p-8 shadow-soft"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-muted">Feedback</p>
                <h2 className="mt-2 text-2xl font-semibold text-text">Share your thoughts</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-slate-100 px-3 py-2 text-sm text-muted transition hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-text">Feedback for {selectedUser}</label>
              <textarea
                rows="5"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Describe what you liked, what you’d improve, or what new features you want..."
                className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">Feedback is stored locally and can be reviewed anytime.</p>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className="inline-flex items-center justify-center rounded-3xl bg-primary px-6 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-slate-300 hover:bg-secondary"
                >
                  Submit feedback
                </button>
              </div>
              {submitted ? (
                <p className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Thanks! Your note is saved locally.</p>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default FeedbackModal;
