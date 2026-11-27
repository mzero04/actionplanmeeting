import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatNumberId(value) {
  return Number(value || 0).toLocaleString('id-ID')
}

export function statusColor(status) {
  switch (status) {
    case 'Waiting Approval': return 'bg-amber-100 text-amber-800 border-amber-200'
    case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'Done': return 'bg-emerald-100 text-emerald-800 border-emerald-200'
    default: return 'bg-slate-100 text-slate-600 border-slate-200'
  }
}

export const SHEET_CONFIG = {
  '3d_attachment': {
    sheetName: '3D Attachment',
    title: '3D Attachment Requests',
    subtitle: 'Daftar permintaan pembuatan & pencetakan 3D Attachment per Line produksi',
    icon: 'box',
    color: 'purple',
    columns: ['No', 'Line', 'Request By', 'Jenis Attachment', 'Qty', 'Status', 'Aksi'],
    fields: [
      { key: 'No', label: 'No', type: 'number', required: true },
      { key: 'Line', label: 'Line', type: 'line', required: true },
      { key: 'Request By', label: 'Request By (IE / SPV)', type: 'text', required: true },
      { key: 'Jenis Attachment', label: 'Jenis Attachment', type: 'text', required: true },
      { key: 'Qty', label: 'Qty (Pcs)', type: 'number', required: true },
      { key: 'Status', label: 'Status', type: 'select', options: ['Waiting Approval', 'In Progress', 'Done'], required: true },
    ],
  },
  'attachment_monitoring': {
    sheetName: 'Attachment Monitoring',
    title: 'Attachment Monitoring & Evaluation',
    subtitle: 'Evaluasi pemasangan attachment di line: pre-layout vs actual & opini teknisi',
    icon: 'wrench',
    color: 'cyan',
    columns: ['No', 'Module', 'Nama OP', 'Proses', 'Foto', 'Standar', 'Pre-layout', 'Actual', 'Opini Technisi', 'REMARKS', 'Aksi'],
    fields: [
      { key: 'No', label: 'No', type: 'number', required: true },
      { key: 'Module', label: 'Module / Line', type: 'text', required: true },
      { key: 'Nama OP', label: 'Nama OP', type: 'text', required: true },
      { key: 'Proses', label: 'Proses', type: 'text', required: true },
      { key: 'Foto', label: 'URL / Label Foto', type: 'text', required: false },
      { key: 'Standar', label: 'Standar (Target/Jam)', type: 'text', required: true },
      { key: 'Pre-layout', label: 'Pre-layout', type: 'text', required: true },
      { key: 'Actual', label: 'Actual', type: 'text', required: true },
      { key: 'Opini Technisi', label: 'Opini Technisi', type: 'select', options: ['OK / Approved', 'Perlu Adjustment', 'Modifikasi Guide', 'Pending Trial'], required: true },
      { key: 'REMARKS', label: 'REMARKS', type: 'text', required: false },
    ],
  },
  'balance_hangtag': {
    sheetName: 'Balance Hangtag',
    title: 'Balance Hangtag & Delivery Tracking',
    subtitle: 'Monitoring Order QTY, Output Harian, Sisa Balance Hangtag & Estimasi Finish per PO',
    icon: 'tag',
    color: 'emerald',
    columns: ['No.', 'Line', 'Buyer', 'Style', 'File Number', 'PO#', 'Order QTY', 'Prod QTY', 'Delivery Date', 'QTY Per Delivery Date', 'Total Output', 'Balance', 'Estimasi Finish', 'Remarks', 'Aksi'],
    fields: [
      { key: 'No.', label: 'No.', type: 'number', required: true },
      { key: 'Line', label: 'Line', type: 'line', required: true },
      { key: 'Buyer', label: 'Buyer', type: 'text', required: true },
      { key: 'Style', label: 'Style', type: 'text', required: true },
      { key: 'File Number', label: 'File Number', type: 'text', required: true },
      { key: 'PO#', label: 'PO#', type: 'text', required: true },
      { key: 'Order QTY', label: 'Order QTY', type: 'number', required: true },
      { key: 'Prod QTY', label: 'Prod QTY', type: 'number', required: true },
      { key: 'Delivery Date', label: 'Delivery Date', type: 'date', required: true },
      { key: 'QTY Per Delivery Date', label: 'QTY Per Delivery Date', type: 'number', required: true },
      { key: 'Total Output', label: 'Total Output', type: 'number', required: true },
      { key: 'Balance', label: 'Balance (Sisa)', type: 'number', required: true },
      { key: 'Estimasi Finish', label: 'Estimasi Finish', type: 'date', required: true },
      { key: 'Remarks', label: 'Remarks', type: 'text', required: false },
    ],
  },
  'line_balancing': {
    sheetName: 'Line Balancing Monitoring',
    title: 'Line Balancing Monitoring',
    subtitle: 'Identifikasi bottleneck operator, output per module, issue lapangan & corrective action',
    icon: 'git-merge',
    color: 'amber',
    columns: ['No', 'Line', 'Style', 'Module', 'NIK', 'Nama', 'Process', 'Output Module', 'Issue', 'Corrective Action', 'Aksi'],
    fields: [
      { key: 'No', label: 'No', type: 'number', required: true },
      { key: 'Line', label: 'Line', type: 'line', required: true },
      { key: 'Style', label: 'Style', type: 'text', required: true },
      { key: 'Module', label: 'Module', type: 'text', required: true },
      { key: 'NIK', label: 'NIK', type: 'text', required: true },
      { key: 'Nama', label: 'Nama Operator', type: 'text', required: true },
      { key: 'Process', label: 'Process', type: 'text', required: true },
      { key: 'Output Module', label: 'Output Module (Pcs/Jam)', type: 'number', required: true },
      { key: 'Issue', label: 'Issue / Bottleneck', type: 'text', required: true },
      { key: 'Corrective Action', label: 'Corrective Action', type: 'text', required: true },
    ],
  },
  'defect_monitoring': {
    sheetName: 'Defect Monitoring',
    title: 'Defect Monitoring (QC In-Line)',
    subtitle: 'Catatan temuan defect harian per Line, Style, Operator & Proses untuk tindakan preventif',
    icon: 'alert-triangle',
    color: 'rose',
    columns: ['No.', 'Tanggal', 'Line', 'Buyer', 'Style', 'NIK', 'Nama Operator', 'Proses', 'Defect', 'Jumlah Defect', 'Aksi'],
    fields: [
      { key: 'No.', label: 'No.', type: 'number', required: true },
      { key: 'Tanggal', label: 'Tanggal', type: 'date', required: true },
      { key: 'Line', label: 'Line', type: 'line', required: true },
      { key: 'Buyer', label: 'Buyer', type: 'text', required: true },
      { key: 'Style', label: 'Style', type: 'text', required: true },
      { key: 'NIK', label: 'NIK', type: 'text', required: true },
      { key: 'Nama Operator', label: 'Nama Operator', type: 'text', required: true },
      { key: 'Proses', label: 'Proses', type: 'text', required: true },
      { key: 'Defect', label: 'Jenis Defect', type: 'text', required: true },
      { key: 'Jumlah Defect', label: 'Jumlah Defect', type: 'number', required: true },
    ],
  },
}
