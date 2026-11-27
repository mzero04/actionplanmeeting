import { createServerClient } from '@/lib/supabaseServer'

const TABLES = {
  '3d_attachment': 'sheet_3d_attachment',
  'attachment_monitoring': 'sheet_attachment_monitoring',
  'balance_hangtag': 'sheet_balance_hangtag',
  'line_balancing': 'sheet_line_balancing',
  'defect_monitoring': 'sheet_defect_monitoring',
}

export default async function handler(req, res) {
  const { sheet } = req.query
  const table = TABLES[sheet]

  if (!table) {
    return res.status(400).json({ error: 'Sheet tidak valid' })
  }

  const supabase = createServerClient()

  try {
    switch (req.method) {
      case 'GET': {
        const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false })
        if (error) throw error
        return res.status(200).json({ status: 'success', data: data || [] })
      }

      case 'POST': {
        const { row } = req.body
        if (!row) return res.status(400).json({ error: 'Data baris diperlukan' })
        const { data, error } = await supabase.from(table).insert([row]).select().single()
        if (error) throw error
        return res.status(201).json({ status: 'success', data })
      }

      case 'PUT': {
        const { id, ...updates } = req.body
        if (!id) return res.status(400).json({ error: 'ID diperlukan' })
        const { data, error } = await supabase.from(table).update(updates).eq('id', id).select().single()
        if (error) throw error
        return res.status(200).json({ status: 'success', data })
      }

      case 'DELETE': {
        const { id } = req.query
        if (!id) return res.status(400).json({ error: 'ID diperlukan' })
        const { error } = await supabase.from(table).delete().eq('id', id)
        if (error) throw error
        return res.status(200).json({ status: 'success' })
      }

      default:
        return res.status(405).json({ error: 'Method tidak diizinkan' })
    }
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message })
  }
}
