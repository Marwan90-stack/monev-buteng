import { useState } from 'react'

export function ActivityDonut({ completed, running, upcoming }) {
  const [hovered, setHovered] = useState(null)
  const total = completed + running + upcoming
  const percent = count => total ? count / total * 100 : 0
  const groups = [
    { label: 'Selesai', count: completed, dot: 'completed-dot' },
    { label: 'Berjalan', count: running, dot: 'running-dot' },
    { label: 'Belum mulai', count: upcoming, dot: 'upcoming-dot' },
  ]

  function showSegment(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.left - box.width / 2
    const y = event.clientY - box.top - box.height / 2
    const radius = Math.hypot(x, y)
    if (radius > box.width / 2) return setHovered(null)
    if (!total || radius < box.width / 2 - 13) return setHovered('all')
    // Seperti conic-gradient, ukur searah jarum jam mulai dari atas.
    const position = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1 * 100
    setHovered(position < percent(completed) ? 0 : position < percent(completed + running) ? 1 : 2)
  }

  return <>
    <div className="yearly-donut" tabIndex={0} role="img"
      aria-label={groups.map(group => group.label + ': ' + group.count).join(', ')}
      onMouseMove={showSegment} onMouseLeave={() => setHovered(null)}
      onFocus={() => setHovered('all')} onBlur={() => setHovered(null)}
      onKeyDown={event => { if (event.key === 'Escape') setHovered(null) }}
      style={{
        '--completed-end': percent(completed) + '%',
        '--running-end': percent(completed + running) + '%',
        '--chart-empty': total ? 'var(--activity-upcoming)' : 'var(--line)',
      }}>
      <strong>{Math.round(percent(completed))}%</strong><small>selesai</small>
      {hovered !== null && <div role="tooltip" className="progress-tooltip">
        {groups.map(({ label, count }, index) => (hovered === 'all' || hovered === index) &&
          <div key={label}>{label}: {count} kegiatan ({percent(count).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%)</div>)}
      </div>}
    </div>
    <p>Sorot bagian diagram untuk melihat jumlah dan persentase kegiatan.</p>
    <div className="yearly-legend">
      {groups.map(({ label, count, dot }) => <span key={label}>
        <i className={'dot ' + dot} />{label} <b>{count}</b>
      </span>)}
    </div>
  </>
}
