import { useState } from 'react'
import { Activity, CheckCircle2, Clock3, Download, Edit3, ExternalLink, FileText, Plus, Trash2, X } from 'lucide-react'
import { downloadExcel, SortableHeader, StatCard } from './all.jsx'
import { PageIntro } from './PageIntro.jsx'
import { uniqueROs } from './roOptions.js'
import { ExpenseAccountField, useExpenseAccounts } from './ExpenseAccountField.jsx'

function SpjAccountField({ current }) {
  const source = useExpenseAccounts()
  return <ExpenseAccountField current={current} source={source} />
}

const teams = ['Subbagian Umum', 'Fungsi Statistik Sosial', 'Fungsi Statistik Produksi',
  'Fungsi Statistik Distribusi', 'Fungsi Neraca Wilayah', 'Fungsi IPDS']
const statuses = ['Belum Mulai', 'Berjalan', 'Selesai']
const categories = ['KAK', 'Surat Tugas', 'Honor', 'SPK', 'Perjadin', 'Lainnya']
const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' })
const displayDate = value => dateFormat.format(new Date(value + 'T00:00:00'))
const yearOf = date => date.split('-')[0]
const columns = [
  ['id', 'ID'], ['ro', 'RO'], ['category', 'Kategori'], ['account', 'Akun'], ['team', 'Tim'],
  ['proposerId', 'ID Pengusul'],
  ['description', 'Deskripsi kegiatan'], ['date', 'Tanggal SPJ'], ['deadline', 'Tenggat'],
  ['url', 'Link lokasi'], ['status', 'Flag Status'],
]
const collator = new Intl.Collator('id-ID', { numeric: true, sensitivity: 'base' })
const pageSize = 5
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus',
  'September', 'Oktober', 'November', 'Desember']
const filterOptions = [
  ['category', 'Kategori', categories], ['month', 'Bulan', months],
  ['team', 'Tim', [...teams, 'Belum ditentukan']], ['status', 'Status', statuses],
]
const emptyFilters = { category: '', month: '', team: '', status: '' }

export function createSampleSpj() {
  const year = new Date().getFullYear()
  const activities = ['Rapat koordinasi kantor', 'Survei sosial ekonomi', 'Survei produksi industri',
    'Pemantauan harga pasar', 'Penyusunan PDRB', 'Pengolahan data survei']
  const accounts = ['521211', '524111', '521213', '522191', '524111', '521219']
  return Array.from({ length: 24 }, (_, i) => {
    const month = Math.floor(i / 2)
    const period = year + '-' + String(month + 1).padStart(2, '0')
    const team = (month + (i % 2) * 3) % teams.length
    const category = (i + Math.floor(month / 3)) % categories.length
    const id = 'SPJ-' + String(i + 1).padStart(4, '0')
    return {
      id, ro: team === 0 ? 'RO.001' : 'RO.002', account: accounts[category],
      category: categories[category], team: teams[team],
      description: activities[team] + ' — ' + months[month],
      date: period + (i % 2 ? '-16' : '-03'),
      deadline: period + (i % 2 ? '-26' : '-13'),
      status: statuses[(i + Math.floor(month / 2)) % statuses.length],
      url: 'https://example.com/spj/' + id,
    }
  })
}

export function SpjMonitoring({ rows, setRows, roBudgets, currentUser }) {
  const roOptions = uniqueROs(roBudgets)
  const [tab, setTab] = useState('summary')
  const currentYear = new Date().getFullYear()
  const [year, setYear] = useState(String(currentYear))
  const [draft, setDraft] = useState(null)
  const [sort, setSort] = useState({ key: 'date', direction: 'desc' })
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState(emptyFilters)
  function applyFilters(next) {
    setFilters(next)
    setPage(1)
  }
  const years = new Set([String(currentYear), year, ...rows.map(row => yearOf(row.date))])
  const annualRows = rows.filter(row => yearOf(row.date) === year)
  const filteredRows = annualRows.filter(row =>
    (!filters.category || row.category === filters.category) &&
    (!filters.month || months[Number(row.date.slice(5, 7)) - 1] === filters.month) &&
    (!filters.team || row.team === filters.team) &&
    (!filters.status || row.status === filters.status))
    .sort((a, b) => {
      const order = collator.compare(a[sort.key] ?? '', b[sort.key] ?? '')
      return sort.direction === 'asc' ? order : -order
    })
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const offset = (currentPage - 1) * pageSize
  const visibleRows = filteredRows.slice(offset, offset + pageSize)

  function handleSort(key) {
    setSort(previous => ({
      key, direction: previous.key === key && previous.direction === 'asc' ? 'desc' : 'asc',
    }))
    setPage(1)
  }

  function handleDownload() {
    downloadExcel(
      `daftar-spj-${year}.xlsx`,
      columns.map(([, label]) => label),
      filteredRows.map(row => columns.map(([key]) => row[key] ?? '')),
    )
  }
  function startAdding() {
    const highest = rows.reduce((max, row) => Math.max(max, Number(/^SPJ-(\d+)$/.exec(row.id)?.[1] ?? 0)), 0)
    setDraft({ id: 'SPJ-' + String(highest + 1).padStart(4, '0'), status: statuses[0] })
  }

  const editing = draft && rows.some(row => row.id === draft.id)

  function save(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    // TODO FastAPI: Tetapkan ID pengusul dari sesi terautentikasi pada POST, PUT dan PATCH.
    data.proposerId = currentUser.id
    if (editing) {
      // TODO FastAPI: Kirim PUT /api/spj/{id} dan gunakan data hasil pembaruan.
      setRows(previous => previous.map(row => row.id === draft.id ? { ...row, ...data } : row))
    } else {
      // TODO FastAPI: Kirim data ke POST /api/spj dan gunakan ID dari respons server.
      setRows(previous => [{ ...data, id: draft.id, team: currentUser.team || 'Belum ditentukan' }, ...previous])
    }
    setYear(yearOf(data.date))
    if (!editing || yearOf(data.date) !== year) setPage(1)
    setDraft(null)
  }

  function remove(row) {
    if (!window.confirm(`Hapus ${row.id} — ${row.description}?`)) return
    // TODO FastAPI: Hapus melalui DELETE /api/spj/{id} sebelum memperbarui daftar.
    setRows(previous => previous.filter(item => item.id !== row.id))
    if (visibleRows.length === 1 && currentPage > 1) setPage(currentPage - 1)
  }

  function changeStatus(id, status) {
    // TODO FastAPI: Simpan status melalui PATCH /api/spj/{id}/status sebelum memperbarui tabel.
    setRows(previous => previous.map(row => row.id === id ? { ...row, status, proposerId: currentUser.id } : row))
  }

  return <div className="page-wrap">
    <PageIntro eyebrow="MONITORING TAHUNAN" title="Monitoring SPJ"
      description="Pantau dokumen pertanggungjawaban, tenggat, dan status setiap kegiatan." />
    <div className="activity-tabs spj-tabs">
      <button className={tab === 'summary' ? 'activity-tab active' : 'activity-tab'}
        aria-pressed={tab === 'summary'} onClick={() => setTab('summary')}>Ringkasan</button>
      <button className={tab === 'list' ? 'activity-tab active' : 'activity-tab'}
        aria-pressed={tab === 'list'} onClick={() => setTab('list')}>Daftar SPJ <b>{annualRows.length}</b></button>
      <label>Tahun SPJ <select value={year} onChange={event => { setYear(event.target.value); setPage(1) }}>
        {[...years].sort().reverse().map(value => <option key={value}>{value}</option>)}
      </select></label>
    </div>
    {tab === 'summary' ? <SpjSummary rows={annualRows} openList={(status = '') => {
      applyFilters({ ...emptyFilters, status })
      setTab('list')
    }} /> :
      <section className="panel table-panel spj-panel">
        <div className="table-toolbar">
          <strong>Daftar SPJ seluruh kegiatan ({filteredRows.length} dari {annualRows.length})</strong>
          <div className="spj-actions">
            <button className="button button-secondary" disabled={!filteredRows.length} onClick={handleDownload}>
              <Download size={15} />Download Excel
            </button>
            <button className="button button-primary" onClick={startAdding}><Plus size={16} />Tambah SPJ</button>
          </div>
        </div>
        <div className="spj-filters">
          {filterOptions.map(([key, label, options]) => <label key={key}>
            {label}
            <select value={filters[key]} onChange={event => applyFilters({ ...filters, [key]: event.target.value })}>
              <option value="">Semua {label.toLowerCase()}</option>
              {options.map(option => <option key={option}>{option}</option>)}
            </select>
          </label>)}
          <button className="button button-secondary" onClick={() => applyFilters(emptyFilters)}>Reset filter</button>
        </div>
        <div className="table-scroll">
          <table aria-label={`Daftar SPJ tahun ${year}`}>
            <thead><tr>
              {columns.map(([key, label]) => <SortableHeader key={key} label={label}
                sortKey={key} sortConfig={sort} onSort={handleSort} />)}
              <th scope="col">Aksi</th>
            </tr></thead>
            <tbody>
              {visibleRows.map(row => <tr key={row.id}>
                <td><strong className="id-text">{row.id}</strong></td>
                <td><span className="kind-label">{row.ro || 'Belum ditentukan'}</span></td>
                <td><span className="kind-label">{row.category || '—'}</span></td>
                <td>{row.account}</td><td>{row.team}</td>
                <td>{row.proposerId ?? '—'}</td>
                <td><strong>{row.description}</strong></td>
                <td>{displayDate(row.date)}</td><td>{displayDate(row.deadline)}</td>
                <td><a className="evidence-link" href={row.url} target="_blank" rel="noopener noreferrer">Buka link <ExternalLink size={11} /></a></td>
                <td><select aria-label={`Flag Status ${row.id}`} value={row.status}
                  onChange={event => changeStatus(row.id, event.target.value)}>
                  {statuses.map(status => <option key={status}>{status}</option>)}
                </select></td>
                <td><div className="row-actions">
                  <button className="more-button" aria-label={`Edit ${row.id}`} title="Edit SPJ"
                    onClick={() => setDraft(row)}><Edit3 size={16} /></button>
                  <button className="more-button danger-action" aria-label={`Hapus ${row.id}`} title="Hapus SPJ"
                    onClick={() => remove(row)}><Trash2 size={16} /></button>
                </div></td>
              </tr>)}
              {!filteredRows.length && <tr><td colSpan={columns.length + 1} className="empty-state">
                {annualRows.length ? 'Tidak ada SPJ yang sesuai. Coba ubah atau reset filter.' :
                  `Belum ada SPJ untuk tahun ${year}. Pilih Tambah SPJ untuk mencatat kegiatan.`}
              </td></tr>}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span aria-live="polite">Menampilkan {filteredRows.length ? offset + 1 : 0}–{offset + visibleRows.length} dari {filteredRows.length} SPJ</span>
          <div>
            <button className="button button-secondary" disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}>Sebelumnya</button>
            <b>Halaman {currentPage} dari {pageCount}</b>
            <button className="button button-secondary" disabled={currentPage === pageCount}
              onClick={() => setPage(currentPage + 1)}>Berikutnya</button>
          </div>
        </div>
      </section>}
    {draft && <div className="modal-backdrop" onKeyDown={event => {
      if (event.key === 'Escape') setDraft(null)
    }}>
      <section className="modal spj-modal" role="dialog" aria-modal="true" aria-labelledby="spj-title">
        <div className="modal-head">
          <h2 id="spj-title">{editing ? 'Edit SPJ' : 'Tambah SPJ'}</h2>
          <button className="icon-button" aria-label="Tutup" onClick={() => setDraft(null)}><X size={19} /></button>
        </div>
        <p className="modal-intro">ID dibuat otomatis. Tahun pencatatan mengikuti tanggal SPJ.</p>
        <form onSubmit={save}>
          <label>ID<input readOnly value={draft.id} /></label>
          <label><span className="field-label">RO</span>
            <select autoFocus name="ro" defaultValue={draft.ro ?? ''} required>
              <option value="">Pilih RO</option>
              {draft.ro && !roOptions.some(item => item.code === draft.ro) &&
                <option value={draft.ro}>{draft.ro} (tidak lagi terdaftar)</option>}
              {roOptions.map(item => <option key={item.code} value={item.code}>{item.code} — {item.name}</option>)}
            </select>
          </label>
          {!roOptions.length && <small>Tambahkan RO di Penggunaan Anggaran melalui tab Pagu per RO.</small>}
          <label><span className="field-label">Kategori</span><select name="category" required defaultValue={draft.category ?? ''}>
            <option value="">Pilih kategori</option>
            {categories.map(category => <option key={category} value={category}>{category}</option>)}
          </select></label>
          <SpjAccountField current={draft.account} />
          <label>ID Pengusul<input readOnly value={currentUser.id} /></label>
          <label><span className="field-label">Deskripsi kegiatan</span><input name="description" defaultValue={draft.description} required pattern=".*\S.*" /></label>
          <div className="date-fields">
            <label><span className="field-label">Tanggal SPJ</span><input name="date" defaultValue={draft.date} type="date" required /></label>
            <label><span className="field-label">Tenggat</span><input name="deadline" defaultValue={draft.deadline} type="date" required /></label>
          </div>
          <label><span className="field-label">Link lokasi</span><input name="url" defaultValue={draft.url} type="url" pattern="https?://.+" placeholder="https://..." required /></label>
          <label><span className="field-label">Flag Status</span><select name="status" defaultValue={draft.status}>
            {statuses.map(status => <option key={status}>{status}</option>)}
          </select></label>
          <div className="modal-actions">
            <button className="button button-secondary" type="button" onClick={() => setDraft(null)}>Batal</button>
            <button className="button button-primary" type="submit">{editing ? 'Simpan perubahan' : 'Simpan SPJ'}</button>
          </div>
        </form>
      </section>
    </div>}
  </div>
}

const deadline = row => new Date(row.deadline + 'T00:00:00')
const needsFollowUp = (row, today) => row.status === 'Berjalan' ||
  (row.status === 'Belum Mulai' && deadline(row) <= today)

export function countCurrentSpjFollowUp(rows) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const year = String(today.getFullYear())
  return rows.filter(row => yearOf(row.date) === year && needsFollowUp(row, today)).length
}

export function SpjSummary({ rows, openList }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const followUp = rows.filter(row => needsFollowUp(row, today))
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
  const count = status => rows.filter(row => row.status === status).length
  const cards = [
    ['Total SPJ', '', FileText, 'teal'],
    ['SPJ selesai', 'Selesai', CheckCircle2, 'blue'],
    ['SPJ sedang dikerjakan', 'Berjalan', Activity, 'orange'],
    ['SPJ belum mulai', 'Belum Mulai', Clock3, 'violet'],
  ]

  return <>
    <div className="stats-grid">
      {cards.map(([label, status, icon, tone]) => <StatCard key={label}
        label={label} icon={icon} tone={tone} value={status ? count(status) : rows.length}
        delta="Lihat SPJ" note="↗" onClick={() => openList(status)}
      />)}
    </div>
    <section className="panel spj-followup">
      <div className="panel-heading">
        <h2>SPJ berjalan dan perlu tindak lanjut</h2>
        <button className="text-button" onClick={() => openList()}>Lihat daftar SPJ</button>
      </div>
      {!followUp.length && <div className="empty-state">{rows.length
        ? 'Tidak ada SPJ yang sedang berjalan atau perlu ditindaklanjuti.'
        : 'Belum ada SPJ untuk tahun ini. Buka Daftar SPJ untuk menambahkan data.'}</div>}
      {followUp.map(row => <article key={row.id}>
        <div><strong>{row.description}</strong><p>{row.id} · {row.team} · {row.status}</p></div>
        <time dateTime={row.deadline} className={deadline(row) < today ? 'orange-text' : ''}>
          {deadline(row) < today ? 'Lewat tenggat' : +deadline(row) === +today ? 'Tenggat hari ini' : 'Tenggat'} · {displayDate(row.deadline)}
        </time>
        <a className="evidence-link" href={row.url} target="_blank" rel="noopener noreferrer">Buka link <ExternalLink size={11} /></a>
      </article>)}
    </section>
  </>
}
