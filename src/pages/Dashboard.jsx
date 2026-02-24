import { useState, useEffect } from 'react'
import { Mail, Trash2, LogOut, MessageSquare } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'

const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:3001' : '')

export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState(() => localStorage.getItem('dashboard_token'))

  useEffect(() => {
    if (token) {
      fetchMessages()
    }
  }, [token])

  const fetchMessages = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        const data = await res.json()
        setMessages(data)
      } else {
        setToken(null)
        localStorage.removeItem('dashboard_token')
      }
    } catch (err) {
      setError('فشل الاتصال بالخادم')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json()
      if (data.success) {
        setToken(data.token)
        localStorage.setItem('dashboard_token', data.token)
        setIsLoggedIn(true)
        fetchMessages()
      } else {
        setError('كلمة المرور غير صحيحة')
      }
    } catch (err) {
      setError('فشل الاتصال بالخادم. تأكد أن الـ Backend يعمل.')
    }
  }

  const handleLogout = () => {
    setToken(null)
    setPassword('')
    setIsLoggedIn(false)
    localStorage.removeItem('dashboard_token')
  }

  const handleDelete = async (id) => {
    if (!confirm('هل تريد حذف هذه الرسالة؟')) return
    try {
      const res = await fetch(`${API_URL}/api/messages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        setMessages(messages.filter(m => m.id !== id))
      }
    } catch (err) {
      setError('فشل الحذف')
    }
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50 dark:bg-sky-950/20 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              تسجيل الدخول للداشبورد
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">كلمة المرور</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="أدخل كلمة المرور"
                  required
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full bg-sky-500 hover:bg-sky-600">
                دخول
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sky-50/50 dark:bg-sky-950/10 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Mail className="h-6 w-6" />
            رسائل التواصل ({messages.length})
          </h1>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            خروج
          </Button>
        </div>

        {loading ? (
          <p className="text-center text-muted-foreground">جاري التحميل...</p>
        ) : messages.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              لا توجد رسائل حتى الآن
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <Card key={msg.id} className="border-sky-100 dark:border-sky-900/50">
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg">{msg.name}</CardTitle>
                    <p className="text-sm text-sky-600 dark:text-sky-400">{msg.email}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(msg.created_at).toLocaleString('ar')}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(msg.id)}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{msg.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
