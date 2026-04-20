'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, Area, AreaChart,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/layout/PageHeader'
import type { DashboardStats } from '@/types'

// Tooltip custom
function CustomTooltip({ active, payload, label, formatter }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-elevated border border-bg-border rounded-lg px-3 py-2 shadow-card text-xs">
      {label && <p className="text-text-muted mb-1">{label}</p>}
      {payload.map((entry: any, i: number) => (
        <p key={i} className="font-medium" style={{ color: entry.color ?? '#f0f0f4' }}>
          {formatter ? formatter(entry.value, entry.name) : `${entry.name}: ${entry.value}`}
        </p>
      ))}
    </div>
  )
}

// ---- Achats mensuels ----
export function MonthlyPurchasesChart({ data }: { data: DashboardStats['monthlyPurchases'] }) {
  return (
    <Card className="col-span-2">
      <SectionHeader title="Achats mensuels" description="Volumes commandés et dépenses par mois" />
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c6af7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c6af7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a38" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#5e5e72', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5e5e72', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip formatter={(v: number) => `${v} vol.`} />} />
          <Area
            type="monotone"
            dataKey="count"
            name="Volumes"
            stroke="#7c6af7"
            strokeWidth={2}
            fill="url(#colorCount)"
            dot={{ fill: '#7c6af7', strokeWidth: 0, r: 3 }}
            activeDot={{ r: 5, fill: '#7c6af7' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}

// ---- Répartition éditeurs ----
export function PublisherChart({ data }: { data: DashboardStats['publisherDistribution'] }) {
  return (
    <Card>
      <SectionHeader title="Éditeurs" description="Volumes par maison d'édition" />
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ color: '#9898ac', fontSize: 11 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}

// ---- Répartition audience ----
export function AudienceChart({ data }: { data: DashboardStats['audienceDistribution'] }) {
  return (
    <Card>
      <SectionHeader title="Audience" description="Répartition par public cible" />
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a38" horizontal={false} />
          <XAxis type="number" tick={{ fill: '#5e5e72', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fill: '#9898ac', fontSize: 11 }} axisLine={false} tickLine={false} width={60} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" name="Volumes" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

// ---- Genres ----
export function GenreChart({ data }: { data: DashboardStats['genreDistribution'] }) {
  return (
    <Card>
      <SectionHeader title="Genres" description="Top genres de la collection" />
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a38" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#5e5e72', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#5e5e72', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" name="Séries" fill="#7c6af7" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
