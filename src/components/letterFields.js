export const decision = 'Surat Keputusan'
export const letterTypes = ['Surat Keluar', 'Undangan', 'Surat Tugas', 'Memorandum', 'Nota Dinas', 'Berita Acara']
export const sections = {
  letters: {
    title: 'Usulan Surat', add: 'Usul Surat Keluar', unit: 'surat',
    fields: [
      ['sequence', 'Nomor urut', 'number'], ['kind', 'Jenis surat', 'select'],
      ['classification', 'Klasifikasi', 'select'], ['archiveCode', 'Kode arsip', 'select'],
      ['number', 'Nomor surat'], ['date', 'Tanggal', 'date'],
      ['subject', 'Perihal'], ['requester', 'Nama pengusul'],
      ['documentUrl', 'Link lokasi surat', 'url'],
    ],
  },
  decisions: {
    title: 'Usulan SK', add: 'Usul SK', unit: 'SK',
    fields: [
      ['sequence', 'Nomor urut', 'number'], ['date', 'Tanggal surat', 'date'],
      ['number', 'Nomor surat'], ['subject', 'Perihal surat'], ['requester', 'Nama pengusul'],
      ['documentUrl', 'Link lokasi surat', 'url'],
    ],
  },
  references: {
    title: 'Referensi', add: 'Tambah Referensi', unit: 'referensi',
    fields: [
      ['code', 'Kode klasifikasi'], ['security', 'Klasifikasi keamanan'], ['name', 'Nama klasifikasi'],
    ],
  },
}
