// TODO FastAPI: Ganti daftar contoh dengan GET /api/pegawai dan gunakan ID pegawai dari server.
export const employees = [
  { id: 'P01', name: 'Dina Permata', role: 'Analis Kebijakan', tone: 'violet' },
  { id: 'P02', name: 'Budi Santoso', role: 'Staf Administrasi', tone: 'orange' },
  { id: 'P03', name: 'Siti Aminah', role: 'Bendahara', tone: 'teal' },
  ...Array.from({ length: 29 }, (_, index) => {
    const number = String(index + 4).padStart(2, '0')
    return { id: 'P' + number, name: 'Pegawai Contoh ' + number, role: 'Staf', tone: 'teal' }
  }),
]

export function localDate(now = new Date()) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
}

export function existingLocation(logs, employeeId, date, editingId) {
  return logs.find(log => log.employeeId === employeeId && log.date === date &&
    (editingId == null || log.id !== editingId))?.location
}

export function attendance(todayLogs) {
  const locations = new Map(todayLogs.map(log => [log.employeeId, log.location]))
  let office = 0
  let outside = 0
  for (const employee of employees) {
    const location = locations.get(employee.id)
    if (location === 'Sedang di Kantor') office++
    if (location === 'Tugas Luar Kantor') outside++
  }
  return [
    ['Sedang di kantor', office, 'teal-dot'],
    ['Tugas luar kantor', outside, 'violet-dot'],
    ['Tidak ada catatan', employees.length - office - outside, 'gray-dot'],
  ]
}
