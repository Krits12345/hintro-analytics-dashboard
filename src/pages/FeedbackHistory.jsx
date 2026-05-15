import { useEffect, useMemo, useState } from 'react';
import { FiCheckCircle, FiClock, FiInbox, FiShare2, FiTrash2, FiUser } from 'react-icons/fi';
import { formatDate } from '../utils/formatDate';

const STORAGE_KEY = 'hintro-feedback';

function loadFeedback() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function saveFeedback(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function FeedbackHistory({ selectedUser, onOpenFeedback }) {
  const [entries, setEntries] = useState([]);
  const [showMine, setShowMine] = useState(true);

  useEffect(() => {
    setEntries(loadFeedback());
  }, []);

  const filtered = useMemo(() => {
    return entries.filter((entry) => (showMine ? entry.user === selectedUser : true));
  }, [entries, selectedUser, showMine]);

  const clearEntries = () => {
    saveFeedback([]);
    setEntries([]);
  };

  const deleteEntry = (id) => {
    const updated = entries.filter((entry) => entry.id !== id);
    saveFeedback(updated);
    setEntries(updated);
  };

  const totalEntries = entries.length;

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-border bg-surface p-6 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">Feedback center</p>
            <h2 className="mt-1 text-3xl font-semibold text-text">Stored feedback</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              All local feedback entries are kept in-browser and shown independently of dashboard API data.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setShowMine(!showMine)}
              className="rounded-3xl border border-border bg-background px-5 py-3 text-sm font-medium text-text transition hover:border-primary"
            >
              {showMine ? 'Show all users' : `Show ${selectedUser}`}
            </button>
            <button
              type="button"
              onClick={clearEntries}
              className="rounded-3xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              <FiTrash2 className="mr-2 inline" /> Clear all
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_0.7fr]">
        <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Local storage</p>
              <h3 className="mt-2 text-2xl font-semibold text-text">Saved feedback entries</h3>
            </div>
            <div className="rounded-3xl bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              Stored locally
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-[24px] border border-dashed border-border bg-background p-10 text-center">
              <FiInbox className="h-14 w-14 text-muted" />
              <h3 className="text-xl font-semibold text-text">No feedback saved yet</h3>
              <p className="max-w-md text-sm text-muted">Use the sidebar feedback flow to record notes without affecting the dashboard API data.</p>
              <button
                type="button"
                onClick={onOpenFeedback}
                className="inline-flex items-center gap-2 rounded-3xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
              >
                <FiShare2 /> Share feedback
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((entry) => (
                <div key={entry.id} className="group rounded-[24px] border border-border bg-background p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <FiUser />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-text">{entry.user.toUpperCase()}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                          <FiClock />
                          <span>{formatDate(entry.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-text">{entry.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Summary</p>
              <h3 className="mt-2 text-2xl font-semibold text-text">Feedback overview</h3>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-background p-4">
              <p className="text-sm text-muted">Total entries</p>
              <p className="mt-2 text-3xl font-semibold text-text">{totalEntries}</p>
            </div>
            <div className="rounded-3xl bg-background p-4">
              <p className="text-sm text-muted">Visible entries</p>
              <p className="mt-2 text-3xl font-semibold text-text">{filtered.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeedbackHistory;
