// ============================================================
// SOKO — Requêtes : Auteurs
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import { mapAuthorRole } from '@/lib/mappers'
import type { Author, AuthorRole } from '@/types'

interface AuthorRow extends RowDataPacket {
  id: number
  name: string
  series_count: number
  roles: string | null // GROUP_CONCAT des noms de rôles
}

export async function getAuthors(): Promise<Author[]> {
  const [rows] = await pool.query<AuthorRow[]>(`
    SELECT
      a.id,
      a.name,
      COUNT(DISTINCT sa.series_id) AS series_count,
      GROUP_CONCAT(DISTINCT ar.name ORDER BY ar.id SEPARATOR '||') AS roles
    FROM authors a
    LEFT JOIN series_authors sa ON sa.author_id = a.id
    LEFT JOIN author_roles ar   ON ar.id = sa.author_role_id
    GROUP BY a.id, a.name
    ORDER BY a.name ASC
  `)

  return rows.map(row => {
    const roles: AuthorRole[] = row.roles
      ? row.roles.split('||').map(r => mapAuthorRole(r.trim()))
      : []

    return {
      id:          row.id,
      name:        row.name,
      roles,
      seriesCount: Number(row.series_count),
    }
  })
}
