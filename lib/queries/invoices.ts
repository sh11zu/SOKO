// ============================================================
// SOKO — Requêtes : Factures
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import { mapInvoiceStatus, buildMonthLabel } from '@/lib/mappers'
import type { InvoiceRow, Buyer, Vendor } from '@/types'

interface InvoiceDbRow extends RowDataPacket {
  id: number
  invoice_number: string
  purchase_date: Date
  received_date: Date | null
  status: string
  notes: string | null
  buyer_id: number
  buyer_name: string
  vendor_location_id: number
  vendor_name: string
  location: string
  volume_count: number
  total_amount: string | null
}

export async function getInvoices(): Promise<InvoiceRow[]> {
  const [rows] = await pool.query<InvoiceDbRow[]>(`
    SELECT
      i.id,
      i.invoice_number,
      i.purchase_date,
      i.received_date,
      i.status,
      b.id           AS buyer_id,
      b.name         AS buyer_name,
      vl.id          AS vendor_location_id,
      v.name         AS vendor_name,
      l.location,
      COUNT(ii.id)                    AS volume_count,
      SUM(ii.purchase_price)          AS total_amount
    FROM invoices i
    JOIN buyers          b  ON b.id  = i.buyer_id
    JOIN vendor_locations vl ON vl.id = i.vendor_location_id
    JOIN vendors         v  ON v.id  = vl.vendor_id
    JOIN locations       l  ON l.id  = vl.location_id
    LEFT JOIN invoice_items ii ON ii.invoice_id = i.id
    GROUP BY
      i.id, i.invoice_number, i.purchase_date, i.received_date,
      i.status, b.id, b.name, vl.id, v.name, l.location
    ORDER BY i.purchase_date DESC
  `)

  return rows.map(row => {
    const buyer: Buyer = {
      id:          row.buyer_id,
      name:        row.buyer_name,
      volumeCount: 0,
    }

    const vendor: Vendor = {
      id:           row.vendor_location_id,
      name:         row.vendor_name,
      location:     row.location,
      invoiceCount: 0,
    }

    const purchaseDateStr = row.purchase_date instanceof Date
      ? row.purchase_date.toISOString().slice(0, 10)
      : String(row.purchase_date)

    const receivedDateStr = row.received_date
      ? (row.received_date instanceof Date
          ? row.received_date.toISOString().slice(0, 10)
          : String(row.received_date))
      : null

    return {
      id:             row.id,
      number:         row.invoice_number,
      monthLabel:     buildMonthLabel(purchaseDateStr),
      buyer,
      vendor,
      purchaseDate:   purchaseDateStr,
      receptionDate:  receivedDateStr,
      status:         mapInvoiceStatus(row.status),
      volumeCount:    Number(row.volume_count),
      totalAmount:    row.total_amount != null ? Number(row.total_amount) : null,
    }
  })
}
