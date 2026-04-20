import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { KPIGrid } from '@/components/dashboard/KPIGrid'
import {
  MonthlyPurchasesChart,
  PublisherChart,
  AudienceChart,
  GenreChart,
} from '@/components/dashboard/ChartCard'
import { DASHBOARD_STATS } from '@/lib/mock-data'

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="page-enter">
        <PageHeader
          title="Tableau de bord"
          description="Vue d'ensemble · Avril 2026"
        />
        <KPIGrid stats={DASHBOARD_STATS} />
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <MonthlyPurchasesChart data={DASHBOARD_STATS.monthlyPurchases} />
          <PublisherChart data={DASHBOARD_STATS.publisherDistribution} />
          <AudienceChart data={DASHBOARD_STATS.audienceDistribution} />
          <GenreChart data={DASHBOARD_STATS.genreDistribution} />
        </div>
      </div>
    </AppShell>
  )
}
