import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCallHistory } from '../services/api';

export function useCallHistory(userId, limit = 10) {
  const query = useQuery({
    queryKey: ['callHistory', userId, limit],
    queryFn: () => getCallHistory(userId, limit),
    enabled: Boolean(userId),
    retry: 2,
    select: (data) => ({
      sessions: Array.isArray(data?.callSessions) ? data.callSessions : [],
      pagination: data?.pagination ?? {},
    }),
  });

  const enriched = useMemo(() => {
    const sessions = query.data?.sessions ?? [];
    return sessions.map((session) => ({
      id: session?._id ?? `${session?.started_at ?? ''}-${Math.random()}`,
      client: session?.client ?? 'Unknown client',
      participants: Array.isArray(session?.participants)
        ? session.participants.map((participant) => participant?.name ?? 'Guest')
        : [],
      description: session?.description ?? 'No description provided',
      duration: session?.total_duration_seconds ?? 0,
      startedAt: session?.started_at ?? session?.createdAt ?? null,
      status: session?.status ?? 'unknown',
    }));
  }, [query.data]);

  return { ...query, data: { ...query.data, sessions: enriched } };
}
