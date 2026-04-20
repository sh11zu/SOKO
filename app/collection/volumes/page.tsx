import { getVolumes } from '@/lib/queries/volumes'
import { VolumesDataTable } from './_VolumesDataTable'

export default async function VolumesPage() {
  const volumes = await getVolumes()
  return <VolumesDataTable data={volumes} />
}
