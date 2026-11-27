export default function Toast({ message, visible, onHide }) {
  if (!visible) return null
  return (
    <div className="fixed bottom-5 right-5 z-[60] bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-medium animate-in fade-in slide-in-from-right-2 duration-300">
      <span className="w-4 h-4 text-emerald-400 shrink-0">✓</span>
      <span>{message}</span>
    </div>
  )
}
