// 本地磁盘存储（替代 Supabase Storage）—— 2026-12-19 与 Supabase 切割
import fs from 'fs'
import path from 'path'

const ROOT = process.env.STORAGE_DIR || path.join(process.cwd(), 'storage')

function fullPath(bucket, p) {
  const rel = String(p || '').replace(/^\/+/, '')
  const fp = path.resolve(ROOT, bucket, rel)
  const base = path.resolve(ROOT, bucket)
  if (!fp.startsWith(base + path.sep) && fp !== base) throw new Error('invalid path')
  return fp
}

export const serverStorage = {
  from(bucket) {
    return {
      async download(p) {
        try {
          const buf = fs.readFileSync(fullPath(bucket, p))
          return {
            data: {
              text: async () => buf.toString('utf8'),
              arrayBuffer: async () => buf,
            },
            error: null,
          }
        } catch (e) {
          return { data: null, error: e }
        }
      },
      async upload(p, data) {
        try {
          const fp = fullPath(bucket, p)
          fs.mkdirSync(path.dirname(fp), { recursive: true })
          const buf = Buffer.isBuffer(data) ? data : Buffer.from(data)
          fs.writeFileSync(fp, buf)
          return { data: { path: p }, error: null }
        } catch (e) {
          return { data: null, error: e }
        }
      },
      async remove(paths) {
        for (const p of paths || []) {
          try { fs.unlinkSync(fullPath(bucket, p)) } catch {}
        }
        return { data: null, error: null }
      },
      async list(prefix) {
        try {
          const dir = fullPath(bucket, prefix || '')
          if (!fs.existsSync(dir)) return { data: [], error: null }
          const names = fs.readdirSync(dir)
          return { data: names.map(n => ({ name: n })), error: null }
        } catch (e) { return { data: [], error: e } }
      },
    }
  },
}
