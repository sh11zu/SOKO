import { getBuyers } from '@/lib/queries/buyers'
import { BuyersDataTable } from './_BuyersDataTable'

export default async function BuyersPage() {
  const buyers = await getBuyers()
  return <BuyersDataTable data={buyers} />
}
