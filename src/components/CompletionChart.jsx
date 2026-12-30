import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export function CompletionChart({ dates, onReport }) {
  const now = new Date()
  const currentYear = String(now.getFullYear())
  const totals = new Map()
  for (const date of dates) {
    if (!/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(date)) continue
    const [year, month] = date.split('-')
    if (!totals.has(year)) totals.set(year, Array(12).fill(0))
    totals.get(year)[Number(month) - 1]++
  }
  const years = [...new Set([currentYear, ...totals.keys()])].sort().reverse()
  const [selected, setSelected] = useState(currentYear)
  const year = years.includes(selected) ? selected : currentYear
  const counts = totals.get(year) ?? Array(12).fill(0)
  const peak = Math.max(1, ...counts)
  const total = counts.reduce((sum, count) => sum + count, 0)

  return <section className="panel progress-panel">
    <div className="panel-heading">
      <h2>Progres pekerjaan kantor</h2>
      <button className="text-button" onClick={onReport}>Lihat laporan <ArrowUpRight size={14} /></button>
    </div>
    <div className="chart-summary">
      <div aria-live="polite"><strong>{total}</strong><span>kegiatan selesai pada {year}</span></div>
      <select className="chart-year" aria-label="Tahun kegiatan selesai" value={year} onChange={e => setSelected(e.target.value)}>
        {years.map(option => <option key={option}>{option}</option>)}
      </select>
    </div>
    <div className="bar-chart">
      {months.map((month, index) => {
        const count = counts[index]
        const highlight = year === currentYear && index === now.getMonth()
        return <div className="bar-col" key={month} tabIndex={0} role="img"
          aria-label={month + ' ' + year + ': ' + count + ' kegiatan selesai'}>
          <div className={highlight ? 'bar highlight' : 'bar'} style={{ height: count / peak * 75 + '%', minHeight: 0 }}>
            <span className="progress-tooltip" aria-hidden="true">{month} · {count} kegiatan</span>
          </div>
          <small>{month}</small>
        </div>
      })}
    </div>
  </section>
}
