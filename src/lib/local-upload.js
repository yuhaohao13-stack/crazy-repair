import fs from 'fs/promises'
import path from 'path'

const ROOT = process.env.UPLOAD_DIR || '/var/www/uploads'

// 把上传的图片写入本机磁盘（/var/www/uploads/<subdir>/<file>），返回可通过 nginx /uploads/ 访问的 URL
export async function saveLocalUpload(subdir, buffer, ext) {
  const safeExt = String(ext || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'jpg'
  const dir = path.join(ROOT, subdir)
  await fs.mkdir(dir, { recursive: true })
  const name = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${safeExt}`
  await fs.writeFile(path.join(dir, name), buffer, { mode: 0o644 })
  return `/uploads/${subdir}/${name}`
}

// 删除本地 /uploads/... 文件（用于删除案例/评价时清理图片）
export async function deleteLocalUploadByUrl(url) {
  if (!url || !url.startsWith('/uploads/')) return false
  const p = path.join(ROOT, url.slice('/uploads/'.length))
  if (!p.startsWith(ROOT)) return false
  try { await fs.unlink(p); return true } catch { return false }
}
