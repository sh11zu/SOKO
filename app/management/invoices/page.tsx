import { getInvoices } from '@/lib/queries/invoices'
import { InvoicesDataTable } from './_InvoicesDataTable'

export default async function InvoicesPage() {
  const invoices = await getInvoices()
  return <InvoicesDataTable data={invoices} />
}
