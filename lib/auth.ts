import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import pool from '@/lib/db'
import type { RowDataPacket } from 'mysql2'
import crypto from 'crypto'

interface UserRow extends RowDataPacket {
  id: number
  username: string
  password_hash: string
  display_name: string
}

// Vérifie un mot de passe contre son hash SHA-256 stocké en base
// (pour une production sérieuse, utiliser bcrypt)
function verifyPassword(plain: string, hash: string): boolean {
  const computed = crypto.createHash('sha256').update(plain).digest('hex')
  return computed === hash
}

async function findUser(username: string, password: string): Promise<{ id: string; name: string; email: string } | null> {
  try {
    const [rows] = await pool.query<UserRow[]>(
      'SELECT id, username, password_hash, display_name FROM users WHERE username = ? LIMIT 1',
      [username],
    )

    if (rows.length === 0) return null

    const user = rows[0]

    // Compatibilité transition : vérification directe si pas encore hashé
    const passwordOk = verifyPassword(password, user.password_hash) || password === user.password_hash

    if (!passwordOk) return null

    return {
      id:    String(user.id),
      name:  user.display_name,
      email: `${user.username}@soko.local`,
    }
  } catch {
    // Si la DB n'est pas disponible, retomber sur les variables d'env (dev)
    const validUsername = process.env.SOKO_USERNAME ?? 'admin'
    const validPassword = process.env.SOKO_PASSWORD ?? 'soko2026'

    if (username === validUsername && password === validPassword) {
      return { id: '1', name: 'Admin', email: 'admin@soko.local' }
    }
    return null
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Identifiant', type: 'text' },
        password: { label: 'Mot de passe', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null
        return findUser(credentials.username, credentials.password)
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  pages: {
    signIn: '/login',
    error:  '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as Record<string, unknown>).id = token.id
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
