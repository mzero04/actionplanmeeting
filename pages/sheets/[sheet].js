import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabaseClient'
import { SHEET_CONFIG } from '@/lib/sheets'
import SheetTable from '@/components/SheetTable'
import RowModal from '@/components/RowModal'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import StatusBadge from '@/components/StatusBadge'
import { Plus, LayoutDashboard, Box, Wrench, Tag, GitMerge, AlertTriangle, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const iconMap = {
  box: Box,
  wrench: Wrench,
  tag: Tag,
  'git-merge': GitMerge,
  'alert-triangle': AlertTriangle,
}

const lines = [...Array(32)].map((_, i) => 'B' + (i + 1 < 10 ? '0' + (i + 1) : i + 1))

export default function SheetPage({ params = {} }) {
  const sheet = params.sheet
  const config = SHEET_CONFIG[sheet]
  const { user, signOut } = useAuth()
  const router = useRouter()

  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingRow, setEditingRow] = useState(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState({ message: '', visible: false })
  const [selectedLine, setSelectedLine] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')

  if (!sheet) return <div>Memuat data...</div>

  useEffect(() => {
    loadData()
  }, [sheet])

  async function loadData() {
    const { data, error } = await supabase.from(config.sheetName.toLowerCase().replace(' ', '_')).select('*').order('created_at', { ascending: false })
    if (!error) setRows(data || [])
    setLoading(false)
  }

  function filteredRows() {
    return rows.filter((row) => {
      if (selectedLine !== 'ALL') {
        const lineVal = sheet === 'attachment_monitoring' ? (row.module || '') : (row.line || '')
        if (!String(lineVal).toUpperCase().includes(selectedLine)) return false
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        return Object.values(row).some((v) => String(v || '').toLowerCase().includes(q))
      }
      return true
    })
  }

  async function handleSave(formData) {
    const newRow = {}
    config.fields.forEach((field) => {
      const val = formData.get(field.key)
      newRow[field.key] = field.type === 'number' ? (Number(val) || 0) : (val || '')
    })
    newRow.created_by = user?.id

    if (editingRow) {
      const { id, ...rest } = newRow
      const { error } = await supabase.from(config.sheetName.toLowerCase().replace(' ', '_')).update(rest).eq('id', editingRow.id)
      if (!error) setToast({ message: 'Baris data berhasil diperbarui.', visible: true })
    } else {
      const { error } = await supabase.from(config.sheetName.toLowerCase().replace(' ', '_')).insert([newRow])
      if (!error) setToast({ message: 'Baris data baru berhasil ditambahkan.', visible: true })
    }
    setModalOpen(false)
    setEditingRow(null)
    loadData()
  }

  async function handleDelete(id) {
    if (!window.confirm('Hapus baris data ini?')) return
    const { error } = await supabase.from(config.sheetName.toLowerCase().replace(' ', '_')).delete().eq('id', id)
    if (!error) {
      setToast({ message: 'Baris data telah dihapus.', visible: true })
      loadData()
    }
  }

  return (
    <div className="bg-slate-100 text-slate-800 font-sans antialiased min-h-screen flex overflow-x-hidden">
      <Sidebar
        badges={{ [sheet]: rows.length }}
        onSwitchTab={() => router.push('/sheets/' + sheet)}
        activeTab={sheet}
        onSync={() => setToast({ message: 'Sinkronisasi Google Sheet dilakukan melalui Apps Script terpisah.', visible: true })}
        onReset={() => setToast({ message: 'Data diatur ulang melalui Supabase Dashboard.', visible: true })}
        user={user}
      />
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header
          onToggleSidebar={() => {}}
          breadcrumb={config.sheetName}
          title={config.title}
          onFilterChange={() => {}}
          searchQuery={searchQuery}
          clearSearch={() => setSearchQuery('')}
          selectedLine={selectedLine}
          lines={lines}
          onExport={() => setToast({ message: 'Export CSV dari browser (client-side).', visible: true })}
          onAdd={() => setModalOpen(true)}
          showAdd={true}
        />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <Link href="/" className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1">
                <ChevronRight className="w-3 h-3" /> Kembali ke Dashboard
              </Link>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setSelectedLine('ALL')
                  setSearchQuery('')
                }}
                className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition"
              >
                Reset Filter
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="px-3.5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Data</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex h-[400px] items-center justify-center">Memuat data...</div>
          ) : (
            <SheetTable
              config={config}
              rows={filteredRows()}
              onEdit={(row) => {
                setEditingRow(row)
                setModalOpen(true)
              }}
              onDelete={handleDelete}
              selectedLine={selectedLine}
              searchQuery={searchQuery}
            />
          )}

          <RowModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setEditingRow(null) }}
            config={config}
            onSave={handleSave}
            onDelete={handleDelete}
            editingRow={editingRow}
            saving={saving}
          />
        </main>
        <footer className="bg-white border-t border-slate-200 py-3.5 px-4 sm:px-6 mt-auto">
          <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <div>
              <span className="font-semibold text-slate-700">HOGA B Production & Industrial Engineering</span> &bull; {config.title} (Supabase + Vercel)
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => router.push('/')} className="hover:text-blue-600">Kembali ke Dashboard</button>
              <button onClick={() => signOut()} className="hover:text-rose-600">Keluar</button>
            </div>
          </div>
        </footer>
      </div>
      <div className="fixed bottom-5 right-5 z-[60]">
        {toast.visible && (
          <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-medium animate-in fade-in slide-in-from-right-2 duration-300">
            <span className="w-4 h-4 text-emerald-400 shrink-0">✓</span>
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </div>
  )
}
