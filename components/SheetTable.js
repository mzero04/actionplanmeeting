import { Box, Wrench, Tag, GitMerge, AlertTriangle, Pencil, Trash2, Image, ChevronRight } from 'lucide-react'
import { statusColor } from '@/lib/sheets'

const iconMap = {
  box: Box,
  wrench: Wrench,
  tag: Tag,
  'git-merge': GitMerge,
  'alert-triangle': AlertTriangle,
}

export default function SheetTable({ config, rows, onEdit, onDelete, selectedLine, searchQuery }) {
  const Icon = iconMap[config.icon]
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div id="sheet-header-icon" className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-slate-900 truncate">{config.title}</h2>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 rounded-full whitespace-nowrap">{rows.length} Baris</span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{config.subtitle}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2" id="sheet-quick-stats"></div>
      </div>

      <div className="overflow-auto max-h-[65vh] table-sticky-header">
        <table className="w-full text-left text-xs sm:text-[13px]">
          <thead className="bg-slate-900 text-slate-200 text-[11px] font-bold uppercase tracking-wider">
            <tr>
              {config.columns.map((col) => (
                <th key={col} className="px-3.5 py-3 whitespace-nowrap border-b border-slate-700 bg-slate-900">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length} className="px-3.5 py-6 text-center text-xs text-slate-400">Tidak ada data</td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/40 transition">
                  {config.columns.map((col) => {
                    const val = row[col] !== undefined && row[col] !== null ? row[col] : '-'
                    return (
                      <td key={col} className="px-3.5 py-3 align-middle">
                        {renderCell(config, col, val, row)}
                      </td>
                    )
                  })}
                  <td className="px-3.5 py-3 text-right whitespace-nowrap align-middle">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => onEdit(row)} title="Edit Baris" className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => onDelete(row.id)} title="Hapus Baris" className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function renderCell(config, col, val, row) {
  if (col === 'Line') {
    return <span className="inline-flex items-center px-2 py-0.5 text-xs font-bold bg-slate-800 text-white rounded-md">{val}</span>
  }
  if (col === 'No' || col === 'No.') {
    return <span className="font-semibold text-slate-500">{val}</span>
  }
  if (col === 'Foto') {
    const imgUrl = String(val).startsWith('http') ? val : `https://placehold.co/600x400/1e293b/38bdf8?text=${encodeURIComponent(row['Proses'] || 'Attachment')}`
    return (
      <button onClick={() => window.open(imgUrl, '_blank')} className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border border-cyan-200 rounded-lg transition whitespace-nowrap">
        <Image className="w-3.5 h-3.5" />
        <span>Lihat Foto</span>
      </button>
    )
  }
  if (col === 'Opini Technisi') {
    const isOk = String(val).toLowerCase().includes('ok')
    const cls = isOk ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
    return <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-bold border rounded-full whitespace-nowrap ${cls}`}>{val}</span>
  }
  if (col === 'Status') {
    const cls = statusColor(val)
    return <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-bold border rounded-full whitespace-nowrap ${cls}`}>{val}</span>
  }
  if (config.sheetName === 'Balance Hangtag') {
    if (['Order QTY', 'Prod QTY', 'QTY Per Delivery Date', 'Total Output'].includes(col)) {
      return <span className="font-semibold tabular-nums">{Number(val || 0).toLocaleString('id-ID')}</span>
    }
    if (col === 'Balance') {
      const num = Number(val) || 0
      const isShortage = String(row['Remarks'] || '').toLowerCase().includes('shortage')
      if (num === 0) return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">0 (Completed)</span>
      if (isShortage) return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 rounded-full">{num.toLocaleString('id-ID')} (Shortage)</span>
      return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 rounded-full">{num.toLocaleString('id-ID')}</span>
    }
  }
  if (col === 'Jumlah Defect') {
    const num = Number(val) || 0
    const badgeCls = num >= 8 ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-amber-50 text-amber-800 border-amber-200'
    return <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-extrabold border rounded-full ${badgeCls}`}>{num} pcs</span>
  }
  if (config.sheetName === '3D Attachment' && col === 'Qty') {
    return <span className="font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-md">{val} pcs</span>
  }
  if (col === 'Issue') return <span className="text-rose-700 font-medium block min-w-[180px]">{val}</span>
  if (col === 'Corrective Action') return <span className="text-emerald-800 font-medium block min-w-[180px]">{val}</span>

  return <span className="whitespace-nowrap">{val}</span>
}
