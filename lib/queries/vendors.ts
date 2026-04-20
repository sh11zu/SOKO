// ============================================================
// SOKO — Requêtes : Vendeurs
// Un "vendeur" dans l'UI = une paire (vendor, location) depuis vendor_locations
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import type { Vendor } from '@/types'

interface VendorRow extends RowDataPacket {
  id: number           // vendor_locations.id
  vendor_name: string
  location: string     // locations.location
  invoice_count: number
}

export async function getVendors(): Promise<Vendor[]> {
  const [rows] = await pool.query<VendorRow[]>(`
    SELECT
      vl.id,
      v.name         AS vendor_name,
      l.location,
      COUNT(DISTINCT i.id) AS invoice_count
    FROM vendor_locations vl
    JOIN vendors   v ON v.id = vl.vendor_id
    JOIN locations l ON l.id = vl.location_id
    LEFT JOIN invoices i ON i.vendor_location_id = vl.id
    GROUP BY vl.id, v.name, l.location
    ORDER BY v.name ASC, l.location ASC
  `)

  return rows.map(row => ({
    id:           row.id,
    name:         row.vendor_name,
    location:     row.location,
    invoiceCount: Number(row.invoice_count),
  }))
}
