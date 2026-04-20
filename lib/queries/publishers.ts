// ============================================================
// SOKO — Requêtes : Éditeurs
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import { mapCountry } from '@/lib/mappers'
import type { Publisher } from '@/types'

interface PublisherRow extends RowDataPacket {
  id: number
  name: string
  country: string
  code: string
  series_count: number
}

export async function getPublishers(): Promise<Publisher[]> {
  const [rows] = await pool.query<PublisherRow[]>(`
    SELECT
      p.id,
      p.name,
      p.country,
      p.code,
      COUNT(DISTINCT s.id) AS series_count
    FROM publishers p
    LEFT JOIN series s ON s.publisher_id = p.id
    GROUP BY p.id, p.name, p.country, p.code
    ORDER BY p.name ASC
  `)

  return rows.map(row => ({
    id:          row.id,
    name:        row.name,
    country:     mapCountry(row.country),
    code:        row.code,
    seriesCount: Number(row.series_count),
  }))
}
