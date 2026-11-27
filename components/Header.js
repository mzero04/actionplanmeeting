import { PanelLeft, ChevronRight, Layers, Search, Download, Plus, X } from 'lucide-react'

export default function Header({ onToggleSidebar, breadcrumb, title, onFilterChange, searchQuery, clearSearch, selectedLine, lines, onExport, onAdd, showAdd }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
      <div className="px-4 sm:px-6 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button id="sidebarToggle" onClick={onToggleSidebar} title="Sembunyikan / Tampilkan Sidebar" className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80 transition shrink-0">
            <PanelLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <span>HOGA B</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-blue-600 font-semibold">{breadcrumb}</span>
            </div>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight truncate">{title}</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[145px]">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <select id="line-filter" onChange={onFilterChange} className="w-full pl-8 pr-7 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 text-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
              <option value="ALL">All Lines (B1-B32)</option>
              {lines.map((l) => (
                <option key={l} value={l}>{`Line ${l}`}</option>
              ))}
            </select>
          </div>

          <div className="relative flex-1 sm:w-56 md:w-64 min-w-[180px]">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
              <Search className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <input
              type="text"
              id="search-input"
              onInput={onFilterChange}
              placeholder="Cari Style, Buyer, NIK, Proses..."
              value={searchQuery}
              className="w-full pl-8 pr-7 py-2 text-xs bg-slate-50 border border-slate-300 text-slate-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            {searchQuery.length > 0 && (
              <button id="clear-search-btn" onClick={clearSearch} className="hidden absolute inset-y-0 right-0 pr-2 flex items-center text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button onClick={onExport} className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg shadow-2xs transition">
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export CSV</span>
          </button>

          {showAdd && (
            <button id="add-row-btn" onClick={onAdd} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs transition">
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Data</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
