import { SquarePen, X } from 'lucide-react'

export default function RowModal({ isOpen, onClose, config, onSave, onDelete, editingRow, saving }) {
  const fields = config.fields
  const nextNo = editingRow ? -1 : 1

  return (
    <div className="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4" style={{ display: isOpen ? 'flex' : 'none' }}>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <SquarePen className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold">{editingRow ? `Edit Data — ${config.sheetName}` : `Tambah Data Baru — ${config.sheetName}`}</h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSave} className="p-6 overflow-y-auto space-y-4">
          <input type="hidden" name="editingId" value={editingRow?.id ?? ''} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="row-form-fields">
            {fields.map((field) => {
              const isWide = ['Issue', 'Corrective Action', 'REMARKS', 'Remarks', 'Jenis Attachment', 'Foto', 'Style'].includes(field.key)
              const defaultVal = editingRow ? (editingRow[field.key] ?? '') : ''
              return (
                <div key={field.key} className={`${isWide ? 'sm:col-span-2' : ''}`}>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {field.label} {field.required && <span className="text-rose-500">*</span>}
                  </label>
                  {field.type === 'line' ? (
                    <select name={field.key} className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required={field.required}>
                      {[...Array(32)].map((_, i) => {
                        const code = 'B' + (i + 1 < 10 ? '0' + (i + 1) : i + 1)
                        return (
                          <option key={code} value={code} selected={defaultVal === code}>
                            {code}
                          </option>
                        )
                      })}
                    </select>
                  ) : field.type === 'select' ? (
                    <select name={field.key} className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required={field.required}>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt} selected={defaultVal === opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      name={field.key}
                      defaultValue={defaultVal}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      required={field.required}
                      min={field.type === 'number' ? 0 : undefined}
                      step={field.type === 'number' ? 'any' : undefined}
                    />
                  )}
                </div>
              )
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition">Batal</button>
            <button type="submit" disabled={saving} className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition disabled:opacity-50">
              {saving ? 'Menyimpan...' : 'Simpan Data'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
