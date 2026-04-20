import { getSeries } from '@/lib/queries/series'
import { SeriesDataTable } from './_SeriesDataTable'

export default async function SeriesPage() {
  const series = await getSeries()
  return <SeriesDataTable data={series} />
}
