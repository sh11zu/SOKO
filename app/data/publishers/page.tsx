import { getPublishers } from '@/lib/queries/publishers'
import { PublishersDataTable } from './_PublishersDataTable'

export default async function PublishersPage() {
  const publishers = await getPublishers()
  return <PublishersDataTable data={publishers} />
}
