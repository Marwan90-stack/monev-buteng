import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

const statuses = [
  { label: 'Selesai', color: 'var(--activity-completed)' },
  { label: 'Berjalan', color: 'var(--activity-running)' },
  { label: 'Belum Mulai', color: 'var(--activity-upcoming)' },
]

export function CompletionChart({ activities, onReport }) {
  const now = new Date()
  const currentYear = String(now.getFullYear())
  const dated = activities.filter(row => /^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(row.end))
  const years = [...new Set([currentYear, ...dated.map(row => row.end.slice(0, 4))])].sort().reverse()
  const [selected, setSelected] = useState(currentYear)
  const year = years.includes(selected) ? selected : currentYear
  const annual = dated.filter(row => row.end.startsWith(year + '-'))
  const counts = months.map(() => ({ total: 0 }))
  for (const row of annual) {
    const month = counts[Number(row.end.slice(5, 7)) - 1]
    month.total++
    month[row.status] = (month[row.status] ?? 0) + 1
  }
  const peak = Math.max(1, ...counts.map(month => month.total))

  return <section className="panel progress-panel">
    <div className="panel-heading">
      <h2>Progres pekerjaan kantor</h2>
      <button className="text-button" onClick={onReport}>Lihat laporan <ArrowUpRight size={14} /></button>
    </div>
    <div className="chart-summary">
      <div aria-live="polite"><strong>{annual.length}</strong><span>kegiatan pada {year} · berdasarkan akhir periode</span></div>
      <select className="chart-year" aria-label="Tahun kegiatan" value={year} onChange={e => setSelected(e.target.value)}>
        {years.map(option => <option key={option}>{option}</option>)}
      </select>
    </div>
    <div className="completion-legend">
      {statuses.map(({ label, color }) => <span key={label}>
        <i style={{ background: color }} />{label} <b>{annual.filter(row => row.status === label).length}</b>
      </span>)}
    </div>
    <div className="bar-chart">
      {months.map((month, index) => {
        const values = counts[index]
        const details = statuses.map(({ label }) => label + ': ' + (values[label] ?? 0))
        return <div className="bar-col" key={month} tabIndex={0} role="img"
          aria-label={month + ' ' + year + ': ' + values.total + ' kegiatan. ' + details.join(', ')}>
          <div className="bar completion-bar" style={{ height: values.total / peak * 75 + '%', minHeight: 0 }}>
            {statuses.map(({ label, color }) => values[label] > 0 &&
              <i key={label} style={{ flex: values[label], background: color }} />)}
            <span className="progress-tooltip" aria-hidden="true">
              <strong>{month} · {values.total} kegiatan</strong>
              {details.map(text => <span key={text}>{text}</span>)}
            </span>
          </div>
          <small>{month}</small>
        </div>
      })}
    </div>
  </section>
}
