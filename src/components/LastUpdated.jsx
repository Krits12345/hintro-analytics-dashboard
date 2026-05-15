import { useEffect, useMemo, useState } from 'react';

function LastUpdated({ timestamp }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const label = useMemo(() => {
    if (!timestamp) return 'Not updated yet';
    const diff = Math.max(0, Math.floor((now - new Date(timestamp).getTime()) / 1000));
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  }, [now, timestamp]);

  return <p className="text-sm text-muted">Last updated: {label}</p>;
}

export default LastUpdated;
