import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Box, Wrench, Tag, GitMerge, AlertTriangle, ChevronRight, X, RefreshCw, ExternalLink, RotateCcw } from 'lucide-react'

const sheets = [
  { key: '3d_attachment', label: '3D Attachment', icon: 'box', color: 'text-purple-400' },
  { key: 'attachment_monitoring', label: 'Attachment Monitoring', icon: 'wrench', color: 'text-cyan-400' },
  { key: 'balance_hangtag', label: 'Balance Hangtag', icon: 'tag', color: 'text-emerald-400' },
  { key: 'line_balancing', label: 'Line Balancing', icon: 'git-merge', color: 'text-amber-400' },
  { key: 'defect_monitoring', label: 'Defect Monitoring', icon: 'alert-triangle', color: 'text-rose-400' },
]

const iconMap = {
  box: Box,
  wrench: Wrench,
  tag: Tag,
  'git-merge': GitMerge,
  'alert-triangle': AlertTriangle,
}

export default function Sidebar({ badges, onSwitchTab, activeTab, onSync, onReset, user }) {
  const pathname = usePathname()
  const isOverview = pathname === '/' || pathname === '/index'

  return (
    <aside className="fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-slate-200 border-r border-slate-800 flex flex-col shrink-0 transition-all duration-300 -translate-x-full lg:translate-x-0 shadow-xl lg:shadow-none">
      <div className="h-16 px-4 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25 shrink-0 font-extrabold text-white text-sm tracking-tight">HB</div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-white text-base tracking-tight leading-none">HOGA B</span>
              <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30 rounded">IE</span>
            </div>
            <p className="text-[11px] text-slate-400 truncate mt-1">Production & Action Plan</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500 font-medium hidden sm:block">{user?.email || 'Guest'}</span>
          <button onClick={onSync} className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" title="Sinkronisasi Google Sheet">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-5">
        <div className="space-y-1">
          <div className="sidebar-section-label px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">Executive Summary</div>
          <button
            onClick={() => onSwitchTab('overview')}
            className={`tab-btn relative w-full group flex items-center justify-between px-3 py-2.5 text-xs sm:text-[13px] font-semibold rounded-xl transition ${
              isOverview
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <LayoutDashboard className="w-4 h-4 shrink-0 text-white" />
              <span className="sidebar-text truncate">Overview Dashboard</span>
            </div>
          </button>
        </div>

        <div className="space-y-1">
          <div className="sidebar-section-label px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">Monitoring Sheets (5)</div>
          {sheets.map((s) => {
            const Icon = iconMap[s.icon]
            const active = activeTab === s.key
            return (
              <button
                key={s.key}
                onClick={() => onSwitchTab(s.key)}
                className={`tab-btn relative w-full group flex items-center justify-between px-3 py-2.5 text-xs sm:text-[13px] font-medium rounded-xl transition ${
                  active
                    ? 'bg-blue-600 text-white font-semibold shadow-sm shadow-blue-600/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${s.color}`} />
                  <span className="sidebar-text truncate">{s.label}</span>
                </div>
                <span className={`sidebar-badge px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-800 text-slate-300 border border-slate-700`}>
                  {badges[s.key] ?? 0}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="p-3 border-t border-slate-800 space-y-2 shrink-0 bg-slate-950/40">
        <div className="flex items-center gap-2 px-3 py-2 text-[11px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-400/20 rounded-xl">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0"></span>
          <span className="truncate">Supabase + Vercel</span>
        </div>
        <button onClick={onSync} className="sidebar-footer-btn relative w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-sm shadow-blue-600/20 transition">
          <RefreshCw className="w-4 h-4 shrink-0" />
          <span className="sidebar-text truncate">Sync Google Sheet</span>
        </button>
        <div className="flex items-center gap-1.5">
          <a
            href="https://docs.google.com/spreadsheets/d/1z5tV8Krh0YcM1yMh8Vglln6PEGrXlpQ-xBtfT48WSxc/edit?usp=sharing"
            target="_blank" rel="noopener noreferrer"
            className="sidebar-footer-btn relative flex-1 flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg transition"
          >
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="sidebar-text truncate">Google Sheet</span>
          </a>
          <button onClick={onReset} className="sidebar-footer-info p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition" title="Reset ke data awal">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  )
}
