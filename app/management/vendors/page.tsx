import { getVendors } from '@/lib/queries/vendors'
import { VendorsDataTable } from './_VendorsDataTable'

export default async function VendorsPage() {
  const vendors = await getVendors()
  return <VendorsDataTable data={vendors} />
}
