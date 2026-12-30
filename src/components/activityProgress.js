export function activityProgress(target, actual, started = false) {
  if (target <= 0 || actual < 0) return { progress: 0, status: 'Belum Mulai' }
  if (actual === 0) return { progress: 0, status: started ? 'Berjalan' : 'Belum Mulai' }
  if (actual >= target) return { progress: 100, status: 'Selesai' }
  // Pembulatan tidak boleh membuat kegiatan berjalan terlihat 0% atau 100%.
  const percent = Number((actual / target * 100).toFixed(2))
  return { progress: Math.min(99.99, Math.max(0.01, percent)), status: 'Berjalan' }
}
