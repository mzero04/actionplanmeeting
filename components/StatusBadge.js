export default function StatusBadge({ status }) {
  const config = {
    'Waiting Approval': { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' },
    'In Progress': { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
    'Done': { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-200' },
  }[status] || { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200' }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-bold border rounded-full whitespace-nowrap ${config.bg} ${config.text} ${config.border}`}>
      {status}
    </span>
  )
}
