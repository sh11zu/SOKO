import { getLocations, getEditions, getGenres, getAudiences } from '@/lib/queries/other'
import { OtherDataPage } from './_OtherDataPage'

export default async function OtherPage() {
  const [locations, editions, genres, audiences] = await Promise.all([
    getLocations(),
    getEditions(),
    getGenres(),
    getAudiences(),
  ])
  return <OtherDataPage locations={locations} editions={editions} genres={genres} audiences={audiences} />
}
