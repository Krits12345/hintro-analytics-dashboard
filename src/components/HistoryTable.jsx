import { useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { formatTime } from '../utils/formatTime';
import { formatDate } from '../utils/formatDate';

function HistoryTable({ sessions, onRetry, isLoading, isError }) {
  const [search, setSearch] = useState('');
  const [clientFilter, setClientFilter] = useState('All');
  const [sortKey, setSortKey] = useState('startedAt');
  const [direction, setDirection] = useState('desc');

  const clients = useMemo(() => {
    const unique = new Set(sessions.map((session) => session.client));
    return ['All', ...Array.from(unique)];
  }, [sessions]);

  const sortOptions = [
    { value: 'startedAt', label: 'Date' },
    { value: 'duration', label: 'Duration' },
    { value: 'client', label: 'Client' },
  ];

  const filtered = useMemo(() => {
    return sessions
      .filter((session) => {
        const term = search.toLowerCase();
        const content = [session.client, session.description, session.participants.join(' ')].join(' ').toLowerCase();
        const matchesSearch = content.includes(term);
        const matchesClient = clientFilter === 'All' || session.client === clientFilter;
        return matchesSearch && matchesClient;
      })
      .sort((a, b) => {
        const order = direction === 'asc' ? 1 : -1;
        if (sortKey === 'duration') {
          return order * (a.duration - b.duration);
        }
        if (sortKey === 'client') {
          return order * a.client.localeCompare(b.client);
        }
        return order * (new Date(a.startedAt) - new Date(b.startedAt));
      });
  }, [clientFilter, direction, search, sessions, sortKey]);

  const toggleSort = (key) => {
    if (sortKey === key) {
      setDirection(direction === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setDirection('desc');
    }
  };

  if (isError) {
    return (
      <div className="rounded-[28px] border border-border bg-rose-50 p-6 shadow-soft">
        <p className="text-sm text-rose-700">Unable to load call history.</p>
        <button
          onClick={onRetry}
          className="mt-4 rounded-3xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text">Call history</h3>
          <p className="text-sm text-muted">Search, filter, and sort sessions from the last 10 calls.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 rounded-3xl border border-border bg-background px-4 py-2 shadow-sm">
            <FiSearch className="text-muted" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search client, participants, or notes"
              className="w-48 bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </div>
          <select
            value={clientFilter}
            onChange={(event) => setClientFilter(event.target.value)}
            className="rounded-3xl border border-border bg-background px-4 py-2 text-sm outline-none"
          >
            {clients.map((client) => (
              <option key={client} value={client}>
                {client}
              </option>
            ))}
          </select>
          <select
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value)}
            className="rounded-3xl border border-border bg-background px-4 py-2 text-sm outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                Sort by {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[28px] border border-border bg-background">
        <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr className="bg-surface text-muted">
              <th className="px-5 py-4">Client</th>
              <th className="px-5 py-4">Participants</th>
              <th className="px-5 py-4">Notes</th>
              <th className="px-5 py-4">Duration</th>
              <th className="px-5 py-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-5 py-8 text-center text-sm text-muted">
                  No sessions match your query. Try a different filter.
                </td>
              </tr>
            ) : (
              filtered.map((session) => (
                <tr key={session.id} className="border-t border-border hover:bg-primary/5">
                  <td className="px-5 py-4 font-medium text-text">{session.client}</td>
                  <td className="px-5 py-4 text-muted max-w-[160px] overflow-hidden text-ellipsis whitespace-nowrap">{session.participants.join(', ')}</td>
                  <td className="px-5 py-4 text-muted line-clamp-2">{session.description}</td>
                  <td className="px-5 py-4 text-text">{formatTime(session.duration)}</td>
                  <td className="px-5 py-4 text-muted">{formatDate(session.startedAt)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HistoryTable;
