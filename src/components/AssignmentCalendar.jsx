import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { localDate } from './staffData.js'
import './AssignmentCalendar.css'

const weekdays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const monthFormat = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' })
const dayFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' })
const firstOfMonth = date => new Date(date.getFullYear(), date.getMonth(), 1)

export function AssignmentCalendar({ assignments }) {
  const [month, setMonth] = useState(() => firstOfMonth(new Date()))
  const [open, setOpen] = useState(null)
  const year = month.getFullYear()
  const index = month.getMonth()
  const today = localDate()
  const firstColumn = (month.getDay() + 6) % 7
  const days = new Date(year, index + 1, 0).getDate()
  const schedule = Array.from({ length: days }, () => new Map())
  const first = localDate(month)
  const last = localDate(new Date(year, index, days))
  let nearest = null

  for (const { name, project, start, due } of assignments) {
    if (!name || !start || !due || due < start) continue
    if (due < first || start > last) {
      const candidate = firstOfMonth(new Date((due < first ? due : start) + 'T00:00:00'))
      if (!nearest || Math.abs(candidate - month) < Math.abs(nearest - month)) nearest = candidate
      continue
    }
    const from = start < first ? 1 : Number(start.slice(-2))
    const to = due > last ? days : Number(due.slice(-2))
    for (let day = from; day <= to; day++) {
      const daily = schedule[day - 1]
      if (!daily.has(name)) daily.set(name, new Set())
      daily.get(name).add(project?.trim() || 'Kegiatan belum ditentukan')
    }
  }

  const peak = Math.max(...schedule.map(names => names.size))
  const scaleMax = Math.max(3, peak)

  function navigate(date) {
    setMonth(date)
    setOpen(null)
  }

  return <section className="panel assignment-calendar" aria-label="Kalender penugasan">
    <div className="panel-heading">
      <h2>Kalender penugasan</h2>
      <div className="calendar-controls">
        <button className="text-button" onClick={() => navigate(firstOfMonth(new Date()))}>Hari ini</button>
        <button className="icon-button" aria-label="Bulan sebelumnya" onClick={() => navigate(new Date(year, index - 1, 1))}><ChevronLeft size={16} /></button>
        <strong aria-live="polite">{monthFormat.format(month)}</strong>
        <button className="icon-button" aria-label="Bulan berikutnya" onClick={() => navigate(new Date(year, index + 1, 1))}><ChevronRight size={16} /></button>
      </div>
    </div>
    <div className="calendar-grid" onKeyDown={event => { if (event.key === 'Escape') setOpen(null) }}>
      {weekdays.map(label => <strong key={label}>{label}</strong>)}
      {schedule.map((names, i) => {
        const date = new Date(year, index, i + 1)
        const label = dayFormat.format(date)
        const column = (firstColumn + i) % 7
        const density = (names.size - 1) / (scaleMax - 1)
        return <div key={localDate(date)} className="calendar-cell"
          style={{ gridColumn: column + 1 }} aria-current={localDate(date) === today ? 'date' : undefined}
          onMouseEnter={() => setOpen(names.size ? i : null)} onMouseLeave={() => setOpen(null)}>
          {names.size ? <>
            <button className="calendar-duty" aria-label={label + ', ' + names.size + ' petugas'}
              style={{ '--density': density }} data-dense={density > 0.5}
              onFocus={() => setOpen(i)} onClick={() => setOpen(i)} onBlur={() => setOpen(null)}
              aria-describedby={open === i ? 'duty-details' : undefined}>
              {i + 1}<small>{names.size}</small>
            </button>
            {open === i && <div role="tooltip" id="duty-details" className="calendar-popup"
              style={column < 3 ? { left: 0 } : column > 3 ? { right: 0 } : { left: '50%', transform: 'translateX(-50%)' }}>
              <strong>{label}</strong>
              <ul>{[...names].map(([name, projects]) => <li key={name}>
                <strong>{name}</strong>
                {[...projects].map(project => <span key={project}>{project}</span>)}
              </li>)}</ul>
            </div>}
          </> : i + 1}
        </div>
      })}
    </div>
    <div className="calendar-hint">
      {peak > 0
        ? <>
          <span className="calendar-scale">1 petugas <i aria-hidden="true" /> {scaleMax} petugas</span>
          Sorot atau ketuk tanggal berwarna untuk melihat petugas dan kegiatannya.
        </>
        : <>Tidak ada penugasan berjalan bulan ini.
          {nearest && <button className="text-button" onClick={() => navigate(nearest)}>Lihat {monthFormat.format(nearest)}</button>}
        </>}
    </div>
  </section>
}
