import { useState } from 'react'
import { ArrowLeft, BriefcaseBusiness, CalendarDays, ClipboardCheck, Download, Edit3, FileCheck2, Files, FileText, Mail, Plus, Send, Trash2 } from 'lucide-react'
import { downloadExcel, PageIntro, SortableHeader, StatCard } from './all.jsx'
import { PaginatedTable } from './PaginatedTable.jsx'
import { RequestModal } from './RequestModal.jsx'
import { decision, letterTypes, sections } from './letterFields.js'

const cardIcons = [Send, CalendarDays, BriefcaseBusiness, FileText, Mail, ClipboardCheck, FileCheck2]
const cardTones = ['teal', 'orange', 'violet', 'blue']
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus',
  'September', 'Oktober', 'November', 'Desember']
const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' })
const collator = new Intl.Collator('id-ID', { numeric: true, sensitivity: 'base' })
const contains = (value, query) => String(value ?? '').toLowerCase().includes(query.trim().toLowerCase())

export function Administration({ requests, setRequests, references, setReferences, searchTerm,
  clearSearch, quickStart, notify }) {
  const [tab, setTab] = useState(quickStart ? 'letters' : 'summary')
  const [filters, setFilters] = useState({})
  const [sort, setSort] = useState({ key: null, direction: 'asc' })
  const [dialog, setDialog] = useState(quickStart ? { editing: false } : null)
  const groups = {
    letters: requests.filter(row => row.kind !== decision),
    decisions: requests.filter(row => row.kind === decision),
    references,
  }
  const isReference = tab === 'references'
  const showAll = tab === 'all'
  const activeTab = showAll ? 'summary' : tab
  const setRows = isReference ? setReferences : setRequests
  const rows = showAll ? requests : groups[tab] ?? []
  const section = showAll ? { ...sections.letters, title: 'Semua usulan surat dan SK', unit: 'usulan' } : sections[tab]
  const columns = [['id', 'ID'], ...(section?.fields ?? [])]

  function reset() {
    setFilters({})
    clearSearch()
  }

  function switchTab(key, kind = '') {
    if (tab !== 'summary' || key === 'all') clearSearch()
    setTab(key)
    setFilters({ kind })
    setSort({ key: null, direction: 'asc' })
  }

  function filterProps(key) {
    return {
      value: filters[key] ?? '',
      onChange: event => setFilters({ ...filters, [key]: event.target.value }),
    }
  }

  const matchesSearch = row => [row.id, row.code, row.security, row.name, row.sequence,
    row.number, row.subject, row.requester].some(value => contains(value, searchTerm))
  const summaryRows = requests.filter(matchesSearch)
  const matches = rows.filter(row => {
    if (!matchesSearch(row)) return false
    if (isReference) return contains(row.code, filters.code ?? '') &&
      [row.security, row.name].some(value => contains(value, filters.classification ?? ''))
    return (!filters.kind || row.kind === filters.kind) &&
      (!filters.month || Number(row.date.slice(5, 7)) === Number(filters.month)) &&
      ['number', 'subject', 'requester'].every(key => contains(row[key], filters[key] ?? ''))
  })
  if (sort.key) {
    matches.sort((a, b) => collator.compare(a[sort.key] ?? '', b[sort.key] ?? '') * (sort.direction === 'asc' ? 1 : -1))
  }
  function handleSort(key) {
    setSort({ key, direction: sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc' })
  }

  function newRow() {
    const source = isReference ? references : requests
    const highest = source.reduce((max, row) => Math.max(max, Number(row.id.match(/\d+$/)?.[0] ?? 0)), 0)
    const id = (isReference ? 'REF-' : 'REQ-') + String(highest + 1).padStart(4, '0')
    if (isReference) return { id }
    if (tab === 'letters') return { id, kind: filters.kind || letterTypes[0] }
    const sequence = groups.decisions.reduce((max, row) => Math.max(max, Number(row.sequence) || 0), 0) + 1
    return { id, sequence, kind: decision }
  }

  function save(row) {
    // TODO FastAPI: POST atau PUT ke /api/administrasi/requests atau /references, gunakan ID dari server.
    setRows(current => dialog.editing
      ? current.map(item => item.id === row.id ? row : item)
      : [row, ...current])
    if (!dialog.editing) {
      reset()
      setSort({ key: null, direction: 'asc' })
    }
    setDialog(null)
    notify('Data berhasil disimpan')
  }

  function remove(row) {
    if (!window.confirm(`Hapus ${row.id} — ${row.subject ?? row.name}?`)) return
    // TODO FastAPI: DELETE berdasarkan ID pada endpoint usulan atau referensi sebelum memperbarui daftar.
    setRows(current => current.filter(item => item.id !== row.id))
    notify('Data berhasil dihapus')
  }

  function download() {
    downloadExcel(section.title.toLowerCase().replaceAll(' ', '-') + '.xlsx',
      columns.map(([, label]) => label), matches.map(row => columns.map(([key]) => row[key] ?? '')))
  }

  return <div className="page-wrap letters-page">
    <PageIntro eyebrow="ADMINISTRASI TERPADU" title="Administrasi Surat"
      description="Pantau usulan surat dan SK serta kelola referensi klasifikasi." />
    <div className="activity-tabs">
      {['summary', ...Object.keys(sections)].map(key =>
        <button key={key} className={activeTab === key ? 'activity-tab active' : 'activity-tab'}
          aria-pressed={activeTab === key} onClick={() => switchTab(key)}>
          {sections[key]?.title ?? 'Ringkasan'} {groups[key] && <b>{groups[key].length}</b>}
        </button>)}
    </div>
    {tab === 'summary' ? <>
      {searchTerm.trim() && <div className="panel-heading">
        <h2>Hasil pencarian per jenis surat</h2>
        <button className="text-button" onClick={reset}>Hapus pencarian</button>
      </div>}
      <div className="stats-grid">
        <StatCard icon={Files} tone="teal" label="Total usulan surat dan SK"
          value={requests.length} delta="Lihat semua" note="↗" onClick={() => switchTab('all')} />
        {[...letterTypes, decision].map((kind, index) => <StatCard key={kind}
          icon={cardIcons[index]} tone={cardTones[index % cardTones.length]}
          label={kind === decision ? 'Surat Keputusan (SK)' : kind}
          value={summaryRows.filter(row => row.kind === kind).length}
          delta="Lihat usulan" note="↗"
          onClick={() => kind === decision ? switchTab('decisions') : switchTab('letters', kind)}
        />)}
      </div>
    </> : <section className="panel table-panel">
      <div className="table-toolbar">
        <strong>{section.title} ({matches.length} dari {rows.length})</strong>
        <div>
          <button className="button button-secondary" disabled={!matches.length} onClick={download}>
            <Download size={15} />Download Excel
          </button>
          {showAll ? <button className="button button-secondary" onClick={() => switchTab('summary')}>
            <ArrowLeft size={15} />Kembali ke Ringkasan
          </button> : <button className="button button-primary" onClick={() => setDialog({ editing: false })}>
            <Plus size={16} />{section.add}
          </button>}
        </div>
      </div>
      <form className="letter-filters" role="search" onSubmit={event => event.preventDefault()}>
        {isReference ? <>
          <label>Kode klasifikasi<input type="search" placeholder="Cari kode" {...filterProps('code')} /></label>
          <label>Klasifikasi<input type="search" placeholder="Cari nama atau keamanan" {...filterProps('classification')} /></label>
        </> : <>
          {(tab === 'letters' || showAll) && <label>Jenis surat<select {...filterProps('kind')}>
            <option value="">Semua jenis</option>
            {letterTypes.map(kind => <option key={kind}>{kind}</option>)}
            {showAll && <option value={decision}>Surat Keputusan (SK)</option>}
          </select></label>}
          <label>Bulan<select {...filterProps('month')}>
            <option value="">Semua bulan</option>
            {months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}
          </select></label>
          <label>Nomor surat<input type="search" placeholder="Cari nomor" {...filterProps('number')} /></label>
          <label>Perihal<input type="search" placeholder="Cari perihal" {...filterProps('subject')} /></label>
          <label>Pengusul<input type="search" placeholder="Cari nama" {...filterProps('requester')} /></label>
        </>}
        <button type="button" className="button button-secondary" onClick={reset}>Reset filter</button>
      </form>
      <PaginatedTable key={JSON.stringify([tab, filters, sort, searchTerm])} rows={matches} unit={section.unit}>
        {pageRows => <table aria-label={section.title}>
          <thead><tr>
            {columns.map(([key, label]) => <SortableHeader key={key} label={label} sortKey={key}
              sortConfig={sort} onSort={handleSort} />)}
            <th>Aksi</th>
          </tr></thead>
          <tbody>
            {pageRows.map(row => <tr key={row.id}>
              {columns.map(([key]) => <td key={key} className={'letter-' + key}>
                {key === 'documentUrl'
                  ? /^https?:\/\//i.test(row.documentUrl)
                    ? <a className="evidence-link" href={row.documentUrl} target="_blank" rel="noopener noreferrer">Buka surat</a>
                    : 'Belum ada'
                  : key === 'date' ? dateFormat.format(new Date(row.date + 'T00:00:00')) : row[key] || '—'}
              </td>)}
              <td><div className="row-actions">
                <button className="more-button" title="Edit" aria-label={'Edit ' + row.id}
                  onClick={() => setDialog({ editing: true, row })}><Edit3 size={16} /></button>
                <button className="more-button danger-action" title="Hapus" aria-label={'Hapus ' + row.id}
                  onClick={() => remove(row)}><Trash2 size={16} /></button>
              </div></td>
            </tr>)}
            {!matches.length && <tr><td colSpan={columns.length + 1} className="empty-state">
              {rows.length ? 'Tidak ada data yang sesuai. Coba reset filter.' : showAll ? 'Belum ada usulan surat atau SK.' : 'Belum ada data. Pilih ' + section.add + ' untuk memulai.'}
            </td></tr>}
          </tbody>
        </table>}
      </PaginatedTable>
    </section>}
    {dialog && <RequestModal section={showAll ? (dialog.row.kind === decision ? 'decisions' : 'letters') : tab}
      draft={dialog.row ?? newRow()} editing={dialog.editing} references={references} letters={groups.letters}
      onClose={() => setDialog(null)} onSave={save} />}
  </div>
}
