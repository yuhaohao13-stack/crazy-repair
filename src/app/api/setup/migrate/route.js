import { NextResponse } from 'next/server'

// 2026-12-19 已迁到自建 PostgreSQL：schema 迁移用 psql 手动执行，不再需要 Supabase exec_sql RPC
export async function GET() {
  return NextResponse.json({ ok: true, note: 'self-hosted postgres; migrations handled via psql', route: 'disabled' })
}
