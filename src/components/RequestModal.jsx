import { X } from 'lucide-react'
import { decision, letterTypes, sections } from './letterFields.js'
import { localDate } from './staffData.js'

export function RequestModal({ section, draft, editing, references = [], onClose, onSave }) {
  const { fields, add, unit } = sections[section]
  const numberPlaceholder = section === 'letters' ? 'Contoh: B-01/81010/KP.650/2026' : 'Contoh: 1/TAHUN 2026'
  const codes = [...new Set(references.map(ref => String(ref.code ?? '').trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'id-ID', { numeric: true }))
  const options = {
    kind: letterTypes.map(kind => [kind, kind]),
    classification: [['T', 'T — Tertutup'], ['B', 'B — Biasa']],
    archiveCode: codes.map(code => [code, code]),
  }
  const previousCode = draft.archiveCode && !codes.includes(draft.archiveCode) ? draft.archiveCode : ''

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const row = { ...draft }
    for (const [key, , type] of fields) {
      if (key === 'archiveCode' && !codes.length) continue
      const value = data.get(key).trim()
      row[key] = type === 'number' ? Number(value) : value
    }
    if (section === 'decisions') row.kind = decision
    onSave(row)
  }

  return <div className="modal-backdrop" onKeyDown={event => {
    if (event.key === 'Escape') onClose()
  }}>
    <section className="modal letter-modal" role="dialog" aria-modal="true" aria-labelledby="letter-title">
      <div className="modal-head">
        <div>
          <p className="eyebrow">ADMINISTRASI SURAT</p>
          <h2 id="letter-title">{editing ? 'Edit ' + unit : add}</h2>
        </div>
        <button className="icon-button" aria-label="Tutup" onClick={onClose}><X size={19} /></button>
      </div>
      <p className="modal-intro">ID dibuat otomatis. {section === 'references'
        ? 'Lengkapi semua isian sebelum menyimpan.'
        : 'Link lokasi surat bisa ditambahkan melalui Edit setelah dokumen selesai.'}</p>
      <form onSubmit={submit}>
        <label>ID<input readOnly value={draft.id} /></label>
        {fields.map(([key, label, type = 'text'], index) => <label key={key}>
          <span className="field-label">{label}{type === 'url' && ' (opsional)'}</span>
          {type === 'select'
            ? <>
              <select name={key} defaultValue={draft[key] ?? (key === 'kind' ? letterTypes[0] : '')}
                disabled={!options[key].length} required={options[key].length > 0}>
                {key !== 'kind' && <option value="">{options[key].length ? 'Pilih ' + label.toLowerCase() : 'Belum ada kode arsip'}</option>}
                {options[key].map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
              {key === 'archiveCode' && !codes.length && <small>Tambahkan kode klasifikasi di tab Referensi. Kode arsip bisa dilengkapi nanti melalui Edit.</small>}
              {key === 'archiveCode' && previousCode && <small>Kode lama {previousCode} tidak lagi terdaftar di Referensi.</small>}
            </>
            : <input autoFocus={index === 0} name={key} type={type} required={type !== 'url'}
                placeholder={type === 'url' ? 'https://...' : key === 'number' ? numberPlaceholder : undefined}
                title={type === 'url' ? 'Gunakan tautan yang diawali https:// atau http://' : undefined}
                min={type === 'number' ? 1 : undefined}
                pattern={type === 'url' ? 'https?://.+' : type === 'text' ? '.*\\S.*' : undefined}
                defaultValue={draft[key] ?? (type === 'date' ? localDate() : '')} />}
        </label>)}
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Batal</button>
          <button className="button button-primary" type="submit">{editing ? 'Simpan perubahan' : 'Simpan'}</button>
        </div>
      </form>
    </section>
  </div>
}
