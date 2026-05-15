import { useQuery } from '@tanstack/react-query';
import { getStats } from '../services/api';

export function useStats(userId) {
  return useQuery({
    queryKey: ['stats', userId],
    queryFn: () => getStats(userId),
    enabled: Boolean(userId),
    retry: 2,
    select: (data) => ({
      totalSessions: data?.totalSessions ?? 0,
      averageDuration: data?.averageDuration ?? 0,
      totalAIInteractions: data?.totalAIInteractions ?? 0,
      lastSessions: Array.isArray(data?.lastSession) ? data.lastSession : [],
    }),
  });
}
