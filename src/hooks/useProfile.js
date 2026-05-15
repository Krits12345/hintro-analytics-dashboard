import { useQuery } from '@tanstack/react-query';
import { getProfile } from '../services/api';

export function useProfile(userId) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => getProfile(userId),
    enabled: Boolean(userId),
    retry: 2,
    select: (data) => ({
      id: data?.id ?? 'unknown',
      name: `${data?.firstName ?? 'Unknown'} ${data?.lastName ?? ''}`.trim() || 'Unknown',
      email: data?.email ?? 'unknown@example.com',
      createdAt: data?.createdAt || null,
    }),
  });
}
