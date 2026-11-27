import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useAuth } from '@/hooks/useAuth'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import Toast from '@/components/Toast'
import { SHEET_CONFIG } from '@/lib/sheets'

const lines = [...Array(32)].map((_, i) => 'B' + (i + 1 < 10 ? '0' + (i + 1) : i + 1))

export default function Dashboard() {
  const { user, loading, signOut } = useAuth()
  const [stats, setStats] = useState({
    total3D: 0,
    approvedAtt: 0,
    totalBalance: 0,
    activePOs: 0,
    totalDefects: 0,
    balancingCount: 0,
  });
  const [sheetsData, setSheetsData] = useState({})
  const [toast, setToast] = useState({ message: '', visible: false })

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    const results = {}
    await Promise.all(
      Object.keys(SHEET_CONFIG).map(async (key) => {
        const { data, error } = await supabase
          .from(key)
          .select('*')
        if (!error) results[key] = data ?? []
      })
    )
    setSheetsData(results)

    setStats({
      total3D: (results['3d_attachment'] ?? []).reduce((s, r) => s + Number(r.qty || 0), 0),
      approvedAtt: (results['attachment_monitoring'] ?? []).filter((r) => String(r.opini_technisi || '').toLowerCase().includes('ok')).length,
      totalBalance: (results['balance_hangtag'] ?? []).reduce((s, r) => s + Number(r.balance || 0), 0),
      activePOs: (results['balance_hangtag'] ?? []).filter((r) => Number(r.balance || 0) > 0).length,
      totalDefects: (results['defect_monitoring'] ?? []).reduce((s, r) => s + Number(r.jumlah_defect || 0), 0),
      balancingCount: (results['line_balancing'] ?? []).length,
    })
  }

  const badges = {
    '3d_attachment': (sheetsData['3d_attachment'] ?? []).length,
    'attachment_monitoring': (sheetsData['attachment_monitoring'] ?? []).length,
    'balance_hangtag': (sheetsData['balance_hangtag'] ?? []).length,
    'line_balancing': (sheetsData['line_balancing'] ?? []).length,
    'defect_monitoring': (sheetsData['defect_monitoring'] ?? []).length,
  }

  if (loading) return <div className="flex h-screen items-center justify-center">Memuat...</div>
  if (!user) return <div className="flex h-screen items-center justify-center">Sesi tidak valid. Silakan login.</div>

  return (
    <div className="bg-slate-100 text-slate-800 font-sans antialiased min-h-screen flex overflow-x-hidden">
      <Sidebar
        badges={badges}
        onSwitchTab={() => {}}
        activeTab="overview"
        onSync={() => setToast({ message: 'Sinkronisasi akan diarahkan ke Google Apps Script (manual)', visible: true })}
        onReset={() => setToast({ message: 'Reset data hanya berlaku untuk mode lokal (Demo).', visible: true })}
        user={user}
      />
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header
          onToggleSidebar={() => {}}
          breadcrumb="Executive Summary"
          title="Overview Dashboard"
          onFilterChange={() => {}}
          searchQuery=""
          clearSearch={() => {}}
          selectedLine="ALL"
          lines={lines}
          onExport={() => setToast({ message: 'Export CSV dari halaman sheet masing-masing', visible: true })}
          onAdd={() => {}}
          showAdd={false}
        />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
          <div id="kpi-cards-container" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">3D Attachment Req</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{stats.total3D}</span>
                <span className="text-xs font-medium text-slate-500">pcs ({badges['3d_attachment']} item)</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Attachment Evaluasi</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{stats.approvedAtt}</span>
                <span className="text-xs font-semibold text-slate-400">/{badges['attachment_monitoring']}</span>
              </div>
              <span className="text-xs font-semibold text-emerald-600 mt-2 block">Approved</span>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Sisa Balance Hangtag</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{stats.totalBalance.toLocaleString('id-ID')}</span>
                <span className="text-xs font-medium text-slate-500">pcs ({stats.activePOs} PO aktif)</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Line Balancing Issues</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{stats.balancingCount}</span>
                <span className="text-xs font-semibold text-amber-600">Action Plan</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Total Defect Tercatat</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-rose-600">{stats.totalDefects}</span>
                <span className="text-xs font-medium text-slate-500">pcs ({badges['defect_monitoring']} kasus)</span>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Aksi Cepat</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[...Object.keys(SHEET_CONFIG)].map((key) => (
                  <Link
                    key={key}
                    href={`/sheets/${key}`}
                    className="p-4 rounded-lg border border-slate-200 hover:border-blue-400 transition flex flex-col gap-2"
                  >
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{SHEET_CONFIG[key].title}</span>
                    <span className="text-xs font-medium text-slate-700">Lihat dan kelola data {SHEET_CONFIG[key].sheetName.toLowerCase()}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
        <footer className="bg-white border-t border-slate-200 py-3.5 px-4 sm:px-6 mt-auto">
          <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <div>
              <span className="font-semibold text-slate-700">HOGA B Production & Industrial Engineering</span> &bull; Action Plan Monitoring System (Supabase + Vercel)
            </div>
            <div id="last-updated-text">Terakhir diperbarui: Supabase Live</div>
          </div>
        </footer>
      </div>
      <Toast message={toast.message} visible={toast.visible} onHide={() => setToast({ message: '', visible: false })} />
    </div>
  )
}
