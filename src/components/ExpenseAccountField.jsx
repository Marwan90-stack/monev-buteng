import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

// TODO FastAPI: Atur VITE_KODE_AKUN_URL ke endpoint GET daftar kode akun di .env.local.
const endpoint = import.meta.env.VITE_KODE_AKUN_URL
const examples = ['511111', '521211', '521213', '521219', '522191', '524111', '532111']
  .map(kode_akun => ({ kode_akun }))

export const expenseCategories = ['51 - Belanja Pegawai', '52 - Belanja Barang', '53 - Belanja Modal']

export function accountCategory(code, accounts) {
  const key = String(code ?? '').trim()
  const category = String(accounts?.find(row => row.kode_akun === key)?.kategori ?? '').trim()
  const prefix = (category || key).slice(0, 2)
  return expenseCategories.find(label => label.slice(0, 2) === prefix ||
    label.slice(5).toLowerCase() === category.toLowerCase()) || category || 'Belum ditentukan'
}

export function useExpenseAccounts() {
  const [accounts, setAccounts] = useState(endpoint ? null : examples)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!endpoint) return
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal })
        if (!response.ok) throw new Error('Gagal memuat kode akun')
        // TODO FastAPI: Sesuaikan jika respons bukan array { kode_akun, nama_akun, kategori }.
        const rows = await response.json()
        const unique = new Map()
        for (const row of rows) {
          const code = String(row.kode_akun ?? '').trim()
          if (code) unique.set(code, { kode_akun: code, nama_akun: row.nama_akun, kategori: row.kategori })
        }
        if (rows.length && !unique.size) throw new Error('Format kode akun tidak sesuai')
        if (!controller.signal.aborted) setAccounts([...unique.values()])
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }
    load()
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setFailed(false)
    setAttempt(value => value + 1)
  }
  return { accounts, failed, retry }
}

export function ExpenseAccountField({ current, source }) {
  const { accounts, failed, retry } = source
  const missing = current && accounts && !accounts.some(item => item.kode_akun === String(current))
  return <>
    <label><span className="field-label">Akun</span>
      <div className="select-wrap">
        <select name="account" required defaultValue={current ?? ''} key={accounts ? 'loaded' : 'loading'}>
          <option value="">{failed ? 'Kode akun gagal dimuat' : !accounts ? 'Memuat kode akun...' :
            accounts.length ? 'Pilih kode akun' : 'Daftar kode akun kosong'}</option>
          {missing && <option value={current}>{current} (kode lama)</option>}
          {accounts?.map(({ kode_akun, nama_akun }) =>
            <option key={kode_akun} value={kode_akun}>{kode_akun}{nama_akun ? ' — ' + nama_akun : ''}</option>)}
        </select>
        <ChevronDown size={16} />
      </div>
      {!endpoint && <small>Mode demo: menggunakan kode akun contoh.</small>}
    </label>
    {failed && <button type="button" className="text-button" onClick={retry}>Muat ulang kode akun</button>}
  </>
}
