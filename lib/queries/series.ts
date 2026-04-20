// ============================================================
// SOKO — Requêtes : Séries
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import {
  mapCountry, mapSeriesStatus, mapAudience, mapAuthorRole,
  buildSeriesReference,
} from '@/lib/mappers'
import type { SeriesRow, Publisher, AuthorRef } from '@/types'

interface SeriesDbRow extends RowDataPacket {
  id: number
  ids: string
  title: string
  audience_id: number
  audience_name: string
  publication_status: string
  publisher_price: string | null
  publisher_id: number
  publisher_name: string
  publisher_country: string
  publisher_code: string
  volume_count: number
}

interface SeriesAuthorRow extends RowDataPacket {
  series_id: number
  author_id: number
  author_name: string
  role_name: string
  display_order: number
}

export async function getSeries(): Promise<SeriesRow[]> {
  const [rows] = await pool.query<SeriesDbRow[]>(`
    SELECT
      s.id,
      s.ids,
      s.title,
      s.audience_id,
      au.name        AS audience_name,
      s.publication_status,
      s.publisher_price,
      p.id           AS publisher_id,
      p.name         AS publisher_name,
      p.country      AS publisher_country,
      p.code         AS publisher_code,
      COUNT(DISTINCT v.id) AS volume_count
    FROM series s
    JOIN audiences   au ON au.id = s.audience_id
    JOIN publishers  p  ON p.id  = s.publisher_id
    LEFT JOIN volumes v ON v.series_id = s.id
    GROUP BY
      s.id, s.ids, s.title, s.audience_id, au.name,
      s.publication_status, s.publisher_price,
      p.id, p.name, p.country, p.code
    ORDER BY s.ids ASC
  `)

  const [authorRows] = await pool.query<SeriesAuthorRow[]>(`
    SELECT
      sa.series_id,
      a.id           AS author_id,
      a.name         AS author_name,
      ar.name        AS role_name,
      sa.display_order
    FROM series_authors sa
    JOIN authors      a  ON a.id  = sa.author_id
    JOIN author_roles ar ON ar.id = sa.author_role_id
    ORDER BY sa.series_id, sa.display_order
  `)

  // Index des auteurs par série
  const authorsBySeries = new Map<number, AuthorRef[]>()
  for (const ar of authorRows) {
    if (!authorsBySeries.has(ar.series_id)) {
      authorsBySeries.set(ar.series_id, [])
    }
    authorsBySeries.get(ar.series_id)!.push({
      id:   ar.author_id,
      name: ar.author_name,
      role: mapAuthorRole(ar.role_name),
    })
  }

  return rows.map(row => {
    const publisher: Publisher = {
      id:          row.publisher_id,
      name:        row.publisher_name,
      country:     mapCountry(row.publisher_country),
      code:        row.publisher_code,
      seriesCount: 0, // non pertinent dans ce contexte
    }

    const reference = buildSeriesReference(row.publisher_code, row.audience_id, row.ids)

    return {
      id:          row.id,
      ids:         row.ids,
      name:        row.title,
      audience:    mapAudience(row.audience_name),
      publisher,
      authors:     authorsBySeries.get(row.id) ?? [],
      status:      mapSeriesStatus(row.publication_status),
      volumeCount: Number(row.volume_count),
      reference,
    }
  })
}
