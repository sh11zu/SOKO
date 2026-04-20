import { getAuthors } from '@/lib/queries/authors'
import { AuthorsDataTable } from './_AuthorsDataTable'

export default async function AuthorsPage() {
  const authors = await getAuthors()
  return <AuthorsDataTable data={authors} />
}
