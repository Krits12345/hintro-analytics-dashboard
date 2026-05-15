import { useEffect, useMemo, useState } from 'react';
import { FiClock, FiCheckCircle, FiRefreshCcw, FiShield, FiTrendingUp } from 'react-icons/fi';
import CountUp from 'react-countup';
import { useProfile } from '../hooks/useProfile';
import { useDashboard } from '../hooks/useDashboard';
import { useStats } from '../hooks/useStats';
import { useCallHistory } from '../hooks/useCallHistory';
import DashboardCard from '../components/DashboardCard';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import SkeletonCard from '../components/SkeletonCard';
import SkeletonChart from '../components/SkeletonChart';
import SkeletonTable from '../components/SkeletonTable';
import UsageBar from '../components/UsageBar';
import DashboardAnalytics from '../components/DashboardAnalytics';
import HistoryTable from '../components/HistoryTable';
import LastUpdated from '../components/LastUpdated';
import { formatTime } from '../utils/formatTime';

function Dashboard({ selectedUser }) {
  const profileQuery = useProfile(selectedUser);
  const dashboardQuery = useDashboard(selectedUser);
  const statsQuery = useStats(selectedUser);
  const historyQuery = useCallHistory(selectedUser, 10);
  const [lastRefresh, setLastRefresh] = useState(Date.now());

  useEffect(() => {
    setLastRefresh(Date.now());
  }, [selectedUser]);

  const allLoading = [profileQuery, dashboardQuery, statsQuery, historyQuery].some((query) => query.isLoading);
  const anyError = [profileQuery, dashboardQuery, statsQuery, historyQuery].some((query) => query.isError);

  const hasSessions = Array.isArray(historyQuery.data?.sessions) && historyQuery.data.sessions.length > 0;
  const hasSubscription = Boolean(dashboardQuery.data?.plan);

  const profileName = profileQuery.data?.name ?? 'Unknown user';
  const planLabel = hasSubscription ? dashboardQuery.data.plan : 'Starter';
  const usage = dashboardQuery.data?.usage ?? { kb: { used: 0, limit: 0, percentage: 0 }, vocabTerms: 0, notes: 0 };

  const handleRefresh = async () => {
    await Promise.all([
      profileQuery.refetch(),
      dashboardQuery.refetch(),
      statsQuery.refetch(),
      historyQuery.refetch(),
    ]);
    setLastRefresh(Date.now());
  };

  if (allLoading) {
    return (
      <div className="space-y-6">
        <div className="rounded-[32px] border border-border bg-surface p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-muted">Loading...</p>
              <h2 className="mt-1 text-3xl font-semibold text-text">Hintro Dashboard</h2>
            </div>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  if (anyError) {
    return <ErrorState onRetry={handleRefresh} />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-border bg-surface p-6 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted">Welcome back,</p>
            <h2 className="mt-1 text-3xl font-semibold text-text">{profileName}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Review your call metrics, usage, and notes in a responsive dashboard that updates for every user switch.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center justify-center rounded-3xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
            >
              <FiRefreshCcw className="mr-2" /> Refresh data
            </button>
            <LastUpdated timestamp={lastRefresh} />
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {allLoading ? (
          Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
        ) : (
          <> 
            <DashboardCard title="Total sessions" value={<CountUp end={statsQuery.data.totalSessions} duration={1.4} />} icon={FiTrendingUp} foot="Calls completed over time." />
            <DashboardCard title="Average duration" value={formatTime(statsQuery.data.averageDuration)} icon={FiClock} foot="Session length for the selected user." />
            <DashboardCard title="AI interactions" value={<CountUp end={statsQuery.data.totalAIInteractions} duration={1.4} />} icon={FiShield} foot="AI prompts used in calls." />
          </>
        )}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <DashboardCard title="Knowledge base usage" value={`${usage.kb.used}/${usage.kb.limit}`} foot="Storage use across your account.">
              <div className="mt-5">
                <UsageBar label="KB usage" used={usage.kb.used} limit={usage.kb.limit} percentage={usage.kb.percentage} />
              </div>
            </DashboardCard>
            <DashboardCard title="Vocabulary terms" value={usage.vocabTerms} foot="Terms stored for quick recall." />
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted">Subscription</p>
                  <h3 className="mt-2 text-2xl font-semibold text-text">{planLabel}</h3>
                </div>
                <div className="rounded-3xl bg-primary/10 px-4 py-3 text-primary">{dashboardQuery.data.status}</div>
              </div>
              <p className="mt-4 text-sm text-muted">
                {hasSubscription
                  ? `Billing cycle: ${dashboardQuery.data.billingCycle}`
                  : 'You currently have no active plan. Upgrade to unlock more sessions.'}
              </p>
            </div>

            <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="rounded-3xl bg-secondary/10 p-3 text-secondary">
                  <FiCheckCircle size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted">Notes stored</p>
                  <h3 className="mt-2 text-2xl font-semibold text-text">{usage.notes}</h3>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted">Created notes are kept with your session summaries.</p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {allLoading ? (
            <SkeletonChart />
          ) : (
            <DashboardAnalytics
              lastSessions={statsQuery.data.lastSessions}
              kbUsage={usage.kb}
              totalSessions={statsQuery.data.totalSessions}
              totalAIInteractions={statsQuery.data.totalAIInteractions}
            />
          )}

          {selectedUser === 'u1' && !hasSessions ? (
            <EmptyState
              title="No sessions yet"
              description="Start your first call to see insights, usage metrics, and AI interactions appear here."
              ctaLabel="Start a session"
              onAction={handleRefresh}
            />
          ) : null}
        </div>
      </div>

      <div>
        {allLoading ? <SkeletonTable /> : hasSessions ? <HistoryTable sessions={historyQuery.data.sessions} /> : <EmptyState title="No call history" description="Your recent sessions will appear once you start recording calls." ctaLabel="Refresh data" onAction={handleRefresh} />}
      </div>
    </div>
  );
}

export default Dashboard;
