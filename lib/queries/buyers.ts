// ============================================================
// SOKO — Requêtes : Acheteurs
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import type { Buyer } from '@/types'

interface BuyerRow extends RowDataPacket {
  id: number
  name: string
  volume_count: number
}

export async function getBuyers(): Promise<Buyer[]> {
  const [rows] = await pool.query<BuyerRow[]>(`
    SELECT
      b.id,
      b.name,
      COUNT(DISTINCT ii.volume_id) AS volume_count
    FROM buyers b
    LEFT JOIN invoices      i  ON i.buyer_id  = b.id
    LEFT JOIN invoice_items ii ON ii.invoice_id = i.id
    GROUP BY b.id, b.name
    ORDER BY b.name ASC
  `)

  return rows.map(row => ({
    id:          row.id,
    name:        row.name,
    volumeCount: Number(row.volume_count),
  }))
}
