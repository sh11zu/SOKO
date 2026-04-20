import { getLocations, getEditions, getGenres } from '@/lib/queries/other'
import { OtherDataPage } from './_OtherDataPage'

export default async function OtherPage() {
  const [locations, editions, genres] = await Promise.all([
    getLocations(),
    getEditions(),
    getGenres(),
  ])
  return <OtherDataPage locations={locations} editions={editions} genres={genres} />
}
