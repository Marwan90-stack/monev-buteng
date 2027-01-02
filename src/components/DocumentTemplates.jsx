import { useState } from 'react'
import { Download, Edit3, ExternalLink, Plus, Trash2, X } from 'lucide-react'
import { downloadExcel, PageIntro, SortableHeader } from './all.jsx'
import { PaginatedTable } from './PaginatedTable.jsx'

export const sampleTemplates = [
  ['SPJ', 'Daftar periksa berkas SPJ', ['Kegiatan', 'Tanggal', 'Jenis berkas', 'Penanggung jawab', 'Lengkap', 'Catatan']],
  ['Petugas', 'Matriks petugas', ['Nama petugas', 'Tim', 'Kegiatan', 'Wilayah', 'Target', 'Satuan', 'Realisasi', 'Tenggat']],
  ['Honor', 'Form permintaan honor', ['Kegiatan', 'Periode', 'Nama penerima', 'Tugas', 'Volume', 'Satuan', 'Tarif (Rp)', 'Jumlah (Rp)']],
  ['SPJ', 'Rekap perjalanan dinas', ['Nama', 'Nomor surat tugas', 'Tujuan', 'Berangkat', 'Kembali', 'Biaya (Rp)', 'Bukti']],
  ['Rapat', 'Daftar hadir rapat', ['Tanggal', 'Agenda', 'Nama peserta', 'Unit kerja', 'Jabatan', 'Tanda tangan']],
  ['Petugas', 'Rekap hasil penugasan', ['Kegiatan', 'Petugas', 'Tanggal', 'Hasil', 'Satuan', 'Kendala', 'Tindak lanjut']],
].map(([category, name, headers], index) => ({ id: 'TPL-00' + (index + 1), category, name, headers, url: '' }))

const columns = [['id', 'ID'], ['category', 'Kategori'], ['name', 'Nama dokumen'], ['url', 'Link template'], ['proposer', 'Pengusul']]
const proposerLabel = row => row.proposer
  ? row.proposer.name + ' (ID: ' + row.proposer.id + ')'
  : row.headers ? 'Bawaan aplikasi' : 'Belum tercatat'
const collator = new Intl.Collator('id-ID', { numeric: true, sensitivity: 'base' })
const linkValue = row => row.url || row.name + '.xlsx'

export function DocumentTemplates({ currentUser, rows, setRows, searchTerm, setSearchTerm, notify }) {
  const [draft, setDraft] = useState(null)
  const [sort, setSort] = useState({ key: null, direction: 'asc' })
  const [category, setCategory] = useState('')
  const categories = [...new Set(rows.map(row => row.category))].sort(collator.compare)
  const query = searchTerm.trim().toLowerCase()
  const matches = rows.filter(row => (!category || row.category === category) &&
    [row.category, row.name].some(value => value.toLowerCase().includes(query)))
  if (sort.key) {
    const value = row => sort.key === 'proposer' ? proposerLabel(row) : sort.key === 'url' ? linkValue(row) : row[sort.key]
    matches.sort((a, b) => collator.compare(value(a), value(b)) * (sort.direction === 'asc' ? 1 : -1))
  }
  function reset() {
    setCategory('')
    setSearchTerm('')
  }
  function save(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const data = { category: fields.get('category').trim(), name: fields.get('name').trim(), url: fields.get('url').trim() }
    // TODO FastAPI: POST /api/templates atau PUT /api/templates/{id}, gunakan ID dari respons server.
    if (draft.id) {
      setRows(current => current.map(row => row.id === draft.id ? { ...row, ...data } : row))
    } else {
      const next = Math.max(0, ...rows.map(row => Number(row.id.replace('TPL-', '')) || 0)) + 1
      // TODO FastAPI: Server menetapkan pengusul dari sesi saat POST, bukan dari isian form. PUT mempertahankan pengusul asli.
      const proposer = { id: currentUser.id, name: currentUser.name }
      setRows(current => [{ ...data, proposer, id: 'TPL-' + String(next).padStart(3, '0') }, ...current])
      setSort({ key: null, direction: 'asc' })
    }
    reset()
    setDraft(null)
    notify('Template berhasil disimpan.')
  }
  function remove(row) {
    if (!window.confirm('Hapus “' + row.name + '” dari daftar template? File asli tidak akan dihapus.')) return
    // TODO FastAPI: DELETE /api/templates/{id} sebelum memperbarui daftar.
    setRows(current => current.filter(item => item.id !== row.id))
    if (category && !rows.some(item => item.id !== row.id && item.category === category)) setCategory('')
    notify('Template dihapus dari daftar.')
  }
  return <div className="page-wrap letters-page">
    <PageIntro eyebrow="PUSTAKA DOKUMEN" title="Template Dokumen"
      description="Unduh contoh Excel atau buka tautan template yang dibagikan tim." />
    <section className="panel table-panel">
      <div className="table-toolbar">
        <strong>Daftar template dokumen</strong>
        <button className="button button-primary" onClick={() => setDraft({ proposer: currentUser })}><Plus size={16} />Tambah Template</button>
      </div>
      <div className="letter-filters" role="search" aria-label="Pencarian template">
        <label>Kategori<select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">Semua kategori</option>
          {categories.map(item => <option key={item}>{item}</option>)}
        </select></label>
        <label>Cari template<input type="search" placeholder="Kategori atau nama dokumen" value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)} /></label>
        <button className="button button-secondary" onClick={reset}>Reset filter</button>
      </div>
      <PaginatedTable rows={matches} unit="template" key={JSON.stringify([category, query, sort])}>
        {page => <table aria-label="Daftar template dokumen">
          <thead><tr>{columns.map(([key, label]) => <SortableHeader key={key} label={label} sortKey={key}
            sortConfig={sort} onSort={() => setSort({ key, direction: sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc' })} />)}
            <th>Aksi</th></tr></thead>
          <tbody>{page.map(row => <tr key={row.id}>
            <td><strong className="id-text">{row.id}</strong></td>
            <td><span className="kind-label">{row.category}</span></td>
            <td><strong>{row.name}</strong></td>
            <td>{row.url
              ? <a className="evidence-link" href={row.url} target="_blank" rel="noopener noreferrer" title={row.url}>
                Buka template <ExternalLink size={13} /></a>
              : <button className="text-button" title={linkValue(row)} onClick={() => downloadExcel(linkValue(row), row.headers, [])}>
                <Download size={14} />Unduh contoh</button>}</td>
            <td>{proposerLabel(row)}</td>
            <td><div className="row-actions">
              <button className="more-button" title="Edit template" aria-label={'Edit ' + row.name} onClick={() => setDraft(row)}><Edit3 size={16} /></button>
              <button className="more-button danger-action" title="Hapus template" aria-label={'Hapus ' + row.name} onClick={() => remove(row)}><Trash2 size={16} /></button>
            </div></td>
          </tr>)}
          {!page.length && <tr><td colSpan={6} className="empty-state">{rows.length
            ? 'Template tidak ditemukan. Coba reset filter.' : 'Belum ada template. Pilih Tambah Template untuk memulai.'}</td></tr>}
          </tbody>
        </table>}
      </PaginatedTable>
    </section>
    {draft && <TemplateModal draft={draft} categories={categories} onClose={() => setDraft(null)} onSave={save} />}
  </div>
}

function TemplateModal({ draft, categories, onClose, onSave }) {
  return <div className="modal-backdrop" onMouseDown={onClose} onKeyDown={e => { if (e.key === 'Escape') onClose() }}>
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="template-title" onMouseDown={e => e.stopPropagation()}>
      <div className="modal-head">
        <div><p className="eyebrow">{draft.id || 'ID dibuat otomatis'}</p>
          <h2 id="template-title">{draft.id ? 'Edit Template' : 'Tambah Template'}</h2></div>
        <button className="icon-button" aria-label="Tutup" onClick={onClose}><X size={19} /></button>
      </div>
      <form onSubmit={onSave}>
        <label>Pengusul<input readOnly value={proposerLabel(draft)} /></label>
        <label><span className="field-label">Kategori</span><input autoFocus required pattern=".*\S.*" name="category" list="template-categories"
          defaultValue={draft.category} placeholder="Pilih atau ketik kategori" /></label>
        <datalist id="template-categories">{categories.map(item => <option value={item} key={item} />)}</datalist>
        <label><span className="field-label">Nama dokumen</span><input required pattern=".*\S.*" name="name" defaultValue={draft.name} placeholder="Contoh: Matriks petugas" /></label>
        <label><span className="field-label">Link template</span><input required={!draft.headers} name="url" type="url" pattern="https?://.+"
          title="Masukkan tautan http:// atau https://" defaultValue={draft.url} placeholder="https://..." /></label>
        {draft.headers && <p className="panel-intro">Kosongkan link untuk menggunakan contoh Excel bawaan.</p>}
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Batal</button>
          <button className="button button-primary" type="submit">{draft.id ? 'Simpan perubahan' : 'Simpan template'}</button>
        </div>
      </form>
    </div>
  </div>
}
