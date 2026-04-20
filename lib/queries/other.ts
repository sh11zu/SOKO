// ============================================================
// SOKO — Requêtes : Autres données (emplacements, éditions, genres)
// ============================================================

import type { RowDataPacket } from 'mysql2'
import pool from '@/lib/db'
import type { Location, Edition, Genre, AudienceData, EditionType } from '@/types'

// ---- Emplacements ----

interface LocationRow extends RowDataPacket {
  id: number
  name: string
  description: string | null
  volume_count: number
}

export async function getLocations(): Promise<Location[]> {
  const [rows] = await pool.query<LocationRow[]>(`
    SELECT
      sl.id,
      sl.name,
      sl.description,
      COUNT(v.id) AS volume_count
    FROM storage_locations sl
    LEFT JOIN volumes v ON v.storage_location_id = sl.id
    GROUP BY sl.id, sl.name, sl.description
    ORDER BY sl.name ASC
  `)

  return rows.map(row => ({
    id:          row.id,
    name:        row.name,
    description: row.description,
    volumeCount: Number(row.volume_count),
  }))
}

// ---- Éditions ----

interface EditionRow extends RowDataPacket {
  id: number
  name: string
  type: string
  volume_count: number
}

export async function getEditions(): Promise<Edition[]> {
  const [rows] = await pool.query<EditionRow[]>(`
    SELECT
      e.id,
      e.name,
      e.type,
      COUNT(v.id) AS volume_count
    FROM editions e
    LEFT JOIN volumes v ON v.edition_id = e.id
    GROUP BY e.id, e.name, e.type
    ORDER BY e.name ASC
  `)

  return rows.map(row => ({
    id:          row.id,
    name:        row.name,
    type:        row.type as EditionType,
    volumeCount: Number(row.volume_count),
  }))
}

// ---- Genres ----

interface GenreRow extends RowDataPacket {
  id: number
  name: string
  series_count: number
}

export async function getGenres(): Promise<Genre[]> {
  const [rows] = await pool.query<GenreRow[]>(`
    SELECT
      g.id,
      g.name,
      COUNT(DISTINCT sg.series_id) AS series_count
    FROM genres g
    LEFT JOIN series_genres sg ON sg.genre_id = g.id
    GROUP BY g.id, g.name
    ORDER BY g.name ASC
  `)

  return rows.map(row => ({
    id:          row.id,
    name:        row.name,
    seriesCount: Number(row.series_count),
  }))
}

// ---- Publics ----

interface AudienceRow extends RowDataPacket {
  id: number
  name: string
  series_count: number
}

export async function getAudiences(): Promise<AudienceData[]> {
  const [rows] = await pool.query<AudienceRow[]>(`
    SELECT
      a.id,
      a.name,
      COUNT(DISTINCT s.id) AS series_count
    FROM audiences a
    LEFT JOIN series s ON s.audience_id = a.id
    GROUP BY a.id, a.name
    ORDER BY a.name ASC
  `)

  return rows.map(row => ({
    id:          row.id,
    name:        row.name,
    seriesCount: Number(row.series_count),
  }))
}
