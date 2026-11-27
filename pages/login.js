import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Mail, User, ShieldCheck, AlertTriangle } from 'lucide-react'

export default function Login() {
  const { signIn, signUp, loading } = useAuth()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      if (mode === 'login') {
        const { error: err } = await signIn(email, password)
        if (err) throw err
        router.push('/')
      } else {
        const { error: err } = await signUp(email, password)
        if (err) throw err
        setSuccess('Akun berhasil dibuat. Silakan cek email untuk konfirmasi, lalu login.')
        setMode('login')
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan')
    }
  }

  return (
    <div className="bg-slate-100 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 sm:p-12">
        <div className="flex items-center justify-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-extrabold">HB</div>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 text-center mb-2">HOGA B</h1>
        <p className="text-center text-slate-500 text-sm mb-8">
          {mode === 'login' ? 'Masuk ke Action Plan Monitoring System' : 'Buat akun baru'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs border border-rose-200">{error}</div>
          )}
          {success && (
            <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-xs border border-emerald-200">{success}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition disabled:opacity-50"
          >
            {loading ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          {mode === 'login'
            ? 'Belum punya akun? '
            : 'Sudah punya akun? '}
          <button
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="text-blue-600 font-semibold hover:underline"
          >
            {mode === 'login' ? 'Daftar di sini' : 'Masuk di sini'}
          </button>
        </p>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <p className="text-[10px] text-slate-400 text-center uppercase tracking-wider mb-4">Fitur Keamanan</p>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Supabase Auth</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <User className="w-4 h-4 text-blue-500" />
              <span>Session-based</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-4 h-4 text-purple-500" />
              <span>Email Verifikasi</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Row Level Security</span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-[10px] text-slate-400">
          PT HOGA Industrial Engineering &bull; Internal Use Only
        </p>
      </div>
    </div>
  )
}
