import { useState } from 'react'
import { X } from 'lucide-react'
import { decision, letterTypes, sections } from './letterFields.js'
import { localDate } from './staffData.js'

const letterOrder = ['classification', 'archiveCode', 'sequence', 'kind', 'number', 'date', 'subject', 'requester', 'documentUrl']
const letterFields = letterOrder.map(key => sections.letters.fields.find(field => field[0] === key))

export function RequestModal({ section, draft, editing, references = [], letters = [], onClose, onSave }) {
  const { fields, add, unit } = sections[section]
  const isLetter = section === 'letters'
  const isDecision = section === 'decisions'
  const year = new Date().getFullYear()
  const numberPlaceholder = isLetter ? `Contoh: B-01/81010/KP.650/${year}` : `Contoh: 1/TAHUN ${year}`
  const codes = [...new Set(references.map(ref => String(ref.code ?? '').trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'id-ID', { numeric: true }))
  const options = {
    kind: letterTypes.map(kind => [kind, kind]),
    classification: [['T', 'T — Tertutup'], ['B', 'B — Biasa']],
    archiveCode: codes.map(code => [code, code]),
  }
  const previousCode = draft.archiveCode && !codes.includes(draft.archiveCode) ? draft.archiveCode : ''
  const [classification, setClassification] = useState(draft.classification ?? '')
  const [archiveCode, setArchiveCode] = useState(previousCode ? '' : draft.archiveCode ?? '')
  const [sequenceOverride, setSequenceOverride] = useState(draft.sequence ?? null)
  const [numberOverride, setNumberOverride] = useState(draft.number ?? null)
  const ready = isDecision || (isLetter && classification && archiveCode)
  // TODO FastAPI: Validasi nomor urut per pasangan klasifikasi dan kode arsip saat menyimpan.
  const recommended = isDecision ? draft.sequence : ready ? letters.reduce((max, row) =>
    row.classification === classification && row.archiveCode === archiveCode && row.id !== draft.id
      ? Math.max(max, Number(row.sequence) || 0) : max, 0) + 1 : ''
  const sequence = sequenceOverride ?? recommended
  const validSequence = Number.isInteger(Number(sequence)) && Number(sequence) > 0
  const suggestedNumber = !ready || !validSequence ? '' : isDecision
    ? `${Number(sequence)}/TAHUN ${year}`
    : `${classification}-${String(Number(sequence)).padStart(2, '0')}/81010/${archiveCode}/${year}`

  function selectProps(key) {
    if (key === 'kind') return { defaultValue: draft.kind ?? letterTypes[0] }
    return {
      value: key === 'classification' ? classification : archiveCode,
      onChange(event) {
        const value = event.target.value
        if (key === 'classification') setClassification(value)
        else setArchiveCode(value)
        if (!editing) setSequenceOverride(null)
      },
    }
  }

  function inputProps(key, type) {
    if (key === 'sequence') return { value: sequence, onChange: e => setSequenceOverride(e.target.value) }
    if (key === 'number') return { value: numberOverride ?? suggestedNumber, onChange: e => setNumberOverride(e.target.value) }
    return { defaultValue: draft[key] ?? (type === 'date' ? localDate() : '') }
  }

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
        {(isLetter ? letterFields : fields).map(([key, label, type = 'text'], index) => <label key={key}>
          <span className="field-label">{label}{type === 'url' && ' (opsional)'}</span>
          {type === 'select'
            ? <>
              <select name={key} autoFocus={index === 0} {...selectProps(key)}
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
                {...inputProps(key, type)} />}
          {key === 'sequence' && !editing && <small aria-live="polite">
            {ready ? 'Rekomendasi nomor urut: ' + recommended : 'Pilih klasifikasi dan kode arsip untuk mendapatkan rekomendasi.'}
          </small>}
        </label>)}
        {suggestedNumber && numberOverride != null && numberOverride !== suggestedNumber &&
          <button type="button" className="text-button" onClick={() => setNumberOverride(null)}>
            Gunakan rekomendasi: {suggestedNumber}
          </button>}
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Batal</button>
          <button className="button button-primary" type="submit">{editing ? 'Simpan perubahan' : 'Simpan'}</button>
        </div>
      </form>
    </section>
  </div>
}
