import { useQuery } from '@tanstack/react-query';
import { getDashboard } from '../services/api';

export function useDashboard(userId) {
  return useQuery({
    queryKey: ['dashboard', userId],
    queryFn: () => getDashboard(userId),
    enabled: Boolean(userId),
    retry: 2,
    select: (data) => ({
      plan: data?.subscription?.plan ?? null,
      billingCycle: data?.subscription?.billing_cycle ?? 'monthly',
      status: data?.subscription?.status ?? 'inactive',
      usage: {
        kb: data?.usage?.kb_files ?? { used: 0, limit: 0, percentage: 0 },
        vocabTerms: data?.usage?.vocab_terms ?? 0,
        notes: data?.usage?.notes ?? 0,
      },
    }),
  });
}
