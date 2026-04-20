// ============================================================
// SOKO — Connexion base de données (mysql2, pool de connexions)
// Compatible MariaDB / MySQL (XAMPP en dev local)
// ============================================================

import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host:     process.env.DB_HOST     ?? 'localhost',
  port:     Number(process.env.DB_PORT ?? 3306),
  database: process.env.DB_NAME     ?? 'soko',
  user:     process.env.DB_USER     ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  charset:            'utf8mb4',
  timezone:           '+00:00',
})

export default pool
