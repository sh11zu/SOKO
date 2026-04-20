// ============================================================
// SOKO — Requêtes : Volumes
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import {
  mapCountry, mapSeriesStatus, mapAudience, mapAuthorRole,
  mapReleaseStatus, mapOwnershipStatus,
  buildSeriesReference, buildVolumeIdsk,
} from '@/lib/mappers'
import type { VolumeRow, Publisher, Edition, Location, AuthorRef } from '@/types'

interface VolumeDbRow extends RowDataPacket {
  id: number
  volume_number: number
  isbn: string | null
  title: string | null
  release_status: string
  ownership_status: string
  cover_url: string | null
  // Série
  series_id: number
  series_title: string
  series_ids: string
  series_publication_status: string
  series_publisher_price: string | null
  series_audience_id: number
  series_audience_name: string
  // Éditeur
  publisher_id: number
  publisher_name: string
  publisher_country: string
  publisher_code: string
  // Édition
  edition_id: number
  edition_name: string
  edition_type: string
  // Emplacement
  location_id: number | null
  location_name: string | null
  // Facture
  invoice_number: string | null
  purchase_price: string | null
}

interface VolumeAuthorRow extends RowDataPacket {
  volume_id: number
  author_id: number
  author_name: string
  role_name: string
  display_order: number
}

export async function getVolumes(): Promise<VolumeRow[]> {
  const [rows] = await pool.query<VolumeDbRow[]>(`
    SELECT
      v.id,
      v.volume_number,
      v.isbn,
      v.title,
      v.release_status,
      v.ownership_status,
      v.cover_url,
      -- Série
      s.id                   AS series_id,
      s.title                AS series_title,
      s.ids                  AS series_ids,
      s.publication_status   AS series_publication_status,
      s.publisher_price      AS series_publisher_price,
      s.audience_id          AS series_audience_id,
      au.name                AS series_audience_name,
      -- Éditeur
      p.id                   AS publisher_id,
      p.name                 AS publisher_name,
      p.country              AS publisher_country,
      p.code                 AS publisher_code,
      -- Édition
      e.id                   AS edition_id,
      e.name                 AS edition_name,
      e.type                 AS edition_type,
      -- Emplacement
      sl.id                  AS location_id,
      sl.name                AS location_name,
      -- Facture
      i.invoice_number,
      ii.purchase_price
    FROM volumes v
    JOIN series          s  ON s.id  = v.series_id
    JOIN audiences       au ON au.id = s.audience_id
    JOIN publishers      p  ON p.id  = s.publisher_id
    JOIN editions        e  ON e.id  = v.edition_id
    LEFT JOIN storage_locations sl ON sl.id = v.storage_location_id
    LEFT JOIN invoice_items     ii ON ii.volume_id  = v.id
    LEFT JOIN invoices          i  ON i.id = ii.invoice_id
    ORDER BY s.ids ASC, v.volume_number ASC
  `)

  const [authorRows] = await pool.query<VolumeAuthorRow[]>(`
    SELECT
      v.id           AS volume_id,
      a.id           AS author_id,
      a.name         AS author_name,
      ar.name        AS role_name,
      sa.display_order
    FROM volumes v
    JOIN series_authors sa ON sa.series_id = v.series_id
    JOIN authors        a  ON a.id  = sa.author_id
    JOIN author_roles   ar ON ar.id = sa.author_role_id
    ORDER BY v.id, sa.display_order
  `)

  const authorsByVolume = new Map<number, AuthorRef[]>()
  for (const ar of authorRows) {
    if (!authorsByVolume.has(ar.volume_id)) {
      authorsByVolume.set(ar.volume_id, [])
    }
    authorsByVolume.get(ar.volume_id)!.push({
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
      seriesCount: 0,
    }

    const edition: Edition = {
      id:          row.edition_id,
      name:        row.edition_name,
      type:        row.edition_type as 'REG' | 'SPE',
      volumeCount: 0,
    }

    const location: Location | null = row.location_id
      ? { id: row.location_id, name: row.location_name!, description: null, volumeCount: 0 }
      : null

    const seriesRef = buildSeriesReference(row.publisher_code, row.series_audience_id, row.series_ids)
    const idsk      = buildVolumeIdsk(seriesRef, row.volume_number)

    return {
      id:              row.id,
      idsk,
      isbn:            row.isbn,
      seriesName:      row.series_title,
      seriesId:        row.series_id,
      volumeNumber:    row.volume_number,
      edition,
      publisher,
      audience:        mapAudience(row.series_audience_name),
      seriesStatus:    mapSeriesStatus(row.series_publication_status),
      authors:         authorsByVolume.get(row.id) ?? [],
      invoiceNumber:   row.invoice_number,
      publisherPrice:  row.series_publisher_price != null ? Number(row.series_publisher_price) : null,
      purchasePrice:   row.purchase_price != null ? Number(row.purchase_price) : null,
      title:           row.title,
      location,
      releaseStatus:   mapReleaseStatus(row.release_status),
      ownershipStatus: mapOwnershipStatus(row.ownership_status),
    }
  })
}
