import { useState } from 'react'

const pageSize = 5

export function PaginatedTable({ rows, unit, children }) {
  const [page, setPage] = useState(1)
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pageCount)
  const start = (current - 1) * pageSize
  const end = Math.min(start + pageSize, rows.length)

  return <>
    <div className="table-scroll">
      {children(rows.slice(start, end))}
    </div>
    <nav className="pagination" aria-label={`Navigasi halaman ${unit}`}>
      <span aria-live="polite">Menampilkan {rows.length ? start + 1 : 0}–{end} dari {rows.length} {unit}</span>
      <div>
        <button className="button button-secondary" disabled={current === 1}
          onClick={() => setPage(current - 1)}>Sebelumnya</button>
        <b>Halaman {current} dari {pageCount}</b>
        <button className="button button-secondary" disabled={current === pageCount}
          onClick={() => setPage(current + 1)}>Berikutnya</button>
      </div>
    </nav>
  </>
}
