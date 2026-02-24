import express from 'express'
import cors from 'cors'
import { existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import db from './db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// كلمة مرور الداشبورد - غيّرها في production عبر متغير البيئة
const DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || 'admin123'

app.use(cors())
app.use(express.json())

// حفظ رسالة جديدة
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'جميع الحقول مطلوبة' })
    }
    const stmt = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)')
    const result = stmt.run(name.trim(), email.trim(), message.trim())
    res.status(201).json({ success: true, id: result.lastInsertRowid })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'حدث خطأ في الخادم' })
  }
})

// جلب جميع الرسائل (يتطلب تسجيل دخول)
app.get('/api/messages', (req, res) => {
  const authHeader = req.headers.authorization
  if (authHeader !== `Bearer ${DASHBOARD_PASSWORD}`) {
    return res.status(401).json({ error: 'غير مصرح' })
  }
  try {
    const messages = db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all()
    res.json(messages)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'حدث خطأ في الخادم' })
  }
})

// حذف رسالة
app.delete('/api/messages/:id', (req, res) => {
  const authHeader = req.headers.authorization
  if (authHeader !== `Bearer ${DASHBOARD_PASSWORD}`) {
    return res.status(401).json({ error: 'غير مصرح' })
  }
  try {
    const stmt = db.prepare('DELETE FROM messages WHERE id = ?')
    const result = stmt.run(req.params.id)
    if (result.changes === 0) {
      return res.status(404).json({ error: 'الرسالة غير موجودة' })
    }
    res.json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'حدث خطأ في الخادم' })
  }
})

// التحقق من كلمة المرور
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body
  if (password === DASHBOARD_PASSWORD) {
    res.json({ success: true, token: DASHBOARD_PASSWORD })
  } else {
    res.status(401).json({ error: 'كلمة المرور غير صحيحة' })
  }
})

// تقديم الملفات الثابتة للـ React عند وجود dist (بعد npm run build)
const distPath = join(__dirname, '..', 'dist')
if (existsSync(distPath)) {
  app.use(express.static(distPath))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.sendFile(join(distPath, 'index.html'), (err) => {
      if (err) next()
    })
  })
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
