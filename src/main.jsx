import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight, Bell, BriefcaseBusiness, CalendarDays, ChevronDown, ClipboardCheck,
  Clock3, Download, FileCheck2, FilePlus2, FileText, Handshake, LayoutDashboard, LogIn, LogOut,
  Menu, MoreHorizontal, Search, ShieldCheck, Sparkles, TrendingUp, Users, Wallet, Edit3, Trash2,
  X, CircleHelp, CheckCircle2, AlertCircle, Plus, Filter, LockKeyhole, CalendarRange, Moon, Sun
} from 'lucide-react'
import './styles.css'

const navItems = [
  { id: 'dashboard', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'administrasi', label: 'Administrasi Surat', icon: FileText, badge: '3' },
  { id: 'kegiatan', label: 'Monitoring Kegiatan', icon: CalendarRange },
  { id: 'mitra', label: 'Monitoring Petugas', icon: Handshake },
  { id: 'anggaran', label: 'Penggunaan Anggaran', icon: Wallet },
  { id: 'pegawai', label: 'Aktivitas Pegawai', icon: Users },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
]

// Data dummy untuk aktivitas terbaru. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/dashboard/activities agar daftar aktivitas terbaru selalu menampilkan data terbaru dari server.
const activities = [
  { type: 'surat', title: 'Pengajuan surat keluar baru', desc: 'Bagian Umum · SK/OUT/2024/019', time: '12 menit lalu', tone: 'purple' },
  { type: 'mitra', title: 'Laporan mitra diperbarui', desc: 'PT Nusantara Data · Proyek Satu Data', time: '1 jam lalu', tone: 'orange' },
  { type: 'budget', title: 'Realisasi anggaran dicatat', desc: 'Kegiatan Rapat Koordinasi', time: '3 jam lalu', tone: 'green' },
  { type: 'staff', title: 'Dina menyelesaikan tugas', desc: 'Rekap evaluasi mingguan', time: 'Kemarin, 16:40', tone: 'blue' },
]

// Data dummy untuk pengajuan surat, mitra, belanja, dan kegiatan rutin. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/requests agar tabel selalu menampilkan data terbaru dari server.
const initialRequests = [
  { id: 'REQ-0001', sequence: 19, number: 'SK/OUT/2024/019', subject: 'Undangan Rapat Koordinasi Triwulan IV', kind: 'Surat Keluar', requester: 'Budi Santoso', date: '18 Des 2024', status: 'Menunggu persetujuan' },
  { id: 'REQ-0002', sequence: 88, number: 'SK/2024/088', subject: 'Penetapan Tim Pelaksana Kegiatan', kind: 'Surat Keputusan', requester: 'Siti Aminah', date: '17 Des 2024', status: 'Disetujui' },
  { id: 'REQ-0003', sequence: 112, number: 'ST/2024/112', subject: 'Perjalanan Dinas Monitoring Mitra', kind: 'Surat Tugas', requester: 'Rudi Hartono', date: '16 Des 2024', status: 'Menunggu persetujuan' },
]

// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/partners agar tabel selalu menampilkan data terbaru dari server.
const partners = [
  { name: 'PT Nusantara Data', project: 'Pengembangan Sistem Informasi', person: 'Andi Wijaya', team: 'Subbagian Umum', start: '02 Des 2024', progress: 78, status: 'Berjalan', due: '28 Des 2024', color: 'teal' },
  { name: 'CV Bina Karya', project: 'Pemeliharaan Infrastruktur', person: 'Maya Putri', team: 'Fungsi Statistik Produksi', start: '18 Nov 2024', progress: 54, status: 'Berjalan', due: '14 Jan 2025', color: 'violet' },
  { name: 'PT Solusi Mandiri', project: 'Konsultansi Evaluasi', person: 'Fajar Nugroho', team: 'Fungsi Statistik Distribusi', start: '01 Des 2024', progress: 100, status: 'Selesai', due: '20 Des 2024', color: 'blue' },
]

const allPartners = [
  ...partners,
  { name: 'CV Arunika Jaya', project: 'Penyediaan Alat Tulis Kantor', person: 'Nadia Safitri', team: 'Fungsi Statistik Sosial', start: '12 Des 2024', progress: 35, status: 'Berjalan', due: '24 Jan 2025', color: 'orange' },
  { name: 'PT Karya Utama', project: 'Jasa Konsultansi Perencanaan', person: 'Rizky Pratama', team: 'Fungsi IPDS', start: '06 Jan 2025', progress: 0, status: 'Belum mulai', due: '10 Feb 2025', color: 'blue' },
]


// Data dummy untuk belanja dan pagu RO. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/expenses agar tabel selalu menampilkan data terbaru dari server.
const initialExpenses = [
  { id: 'BLJ/2024/041', date: '18 Des 2024', description: 'Pengadaan ATK rapat koordinasi', category: '52 - Belanja Barang', program: 'Program Dukungan Manajemen', ro: 'RO.001', paymentType: 'LS', vendor: 'CV Arunika Jaya', amount: 12500000, status: 'Terverifikasi' },
  { id: 'BLJ/2024/040', date: '16 Des 2024', description: 'Perjalanan dinas monitoring mitra', category: '52 - Belanja Barang', program: 'Program Penyediaan dan Pelayanan Informasi Statistik', ro: 'RO.002', paymentType: 'UP/TUP', vendor: 'Rudi Hartono', amount: 8400000, status: 'Terverifikasi' },
  { id: 'BLJ/2024/039', date: '12 Des 2024', description: 'Konsumsi rapat evaluasi bulanan', category: '52 - Belanja Barang', program: 'Program Dukungan Manajemen', ro: 'RO.003', paymentType: 'CMS', vendor: 'PT Sajian Nusantara', amount: 6750000, status: 'Menunggu verifikasi' },
]

const initialROBudgets = [
  { id: 'RO-001', code: 'RO.001', program: 'Program Dukungan Manajemen', name: 'Layanan administrasi perkantoran', amount: 650000000 },
  { id: 'RO-002', code: 'RO.002', program: 'Program Penyediaan dan Pelayanan Informasi Statistik', name: 'Penyediaan data dan informasi statistik', amount: 600000000 },
  { id: 'RO-003', code: 'RO.003', program: 'Program Dukungan Manajemen', name: 'Dukungan operasional kegiatan kantor', amount: 570000000 },
]

// Data dummy untuk kegiatan rutin. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/activities agar tabel selalu menampilkan data terbaru dari server.
const initialActivities = [
  { id: 'KGT/2024/021', name: 'Rapat Koordinasi Evaluasi Triwulan IV', frequency: 'Triwulanan', start: '18 Des 2024', end: '20 Des 2024', owner: 'Bagian Umum', status: 'Berjalan', progress: 65 },
  { id: 'KGT/2024/020', name: 'Monitoring dan Evaluasi Mitra', frequency: 'Bulanan', start: '10 Des 2024', end: '28 Des 2024', owner: 'Tim Monev', status: 'Berjalan', progress: 42 },
  { id: 'KGT/2024/019', name: 'Penyusunan Laporan Tahunan', frequency: 'Tahunan', start: '02 Des 2024', end: '15 Des 2024', owner: 'Sekretariat', status: 'Selesai', progress: 100 },
  { id: 'KGT/2025/001', name: 'Penyusunan Rencana Kerja 2025', frequency: 'Tahunan', start: '06 Jan 2025', end: '20 Jan 2025', owner: 'Bagian Program', status: 'Belum Mulai', progress: 0 },
]

// Data dummy untuk log aktivitas pegawai. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/dashboard/staff-logs agar daftar aktivitas pegawai selalu menampilkan data terbaru dari server.
const initialStaffLogs = [
  { initials: 'DP', name: 'Dina Permata', role: 'Analis Kebijakan', activity: 'Menyelesaikan rekap evaluasi mingguan', location: 'Sedang di Kantor', time: '09:42', tone: 'violet' },
  { initials: 'BS', name: 'Budi Santoso', role: 'Staf Administrasi', activity: 'Mengajukan surat keluar baru', location: 'Sedang di Kantor', time: '09:18', tone: 'orange' },
  { initials: 'SA', name: 'Siti Aminah', role: 'Bendahara', activity: 'Memperbarui realisasi anggaran', location: 'Tugas Luar Kantor', time: '08:56', tone: 'teal' },
]

const adminModules = [
  { id: 'pegawai', label: 'Kelola pegawai', icon: Users, description: 'Atur data pegawai, jabatan, unit kerja, dan status kepegawaian.', count: '32 pegawai', tone: 'teal' },
  { id: 'kegiatan', label: 'Kelola kegiatan rutin', icon: CalendarRange, description: 'Kelola daftar kegiatan rutin, periode pelaksanaan, dan penanggung jawab.', count: '18 kegiatan', tone: 'violet' },
  { id: 'mitra', label: 'Kelola Petugas', icon: Handshake, description: 'Atur data petugas, proyek kerja sama, dan periode penugasannya.', count: '12 petugas aktif', tone: 'orange' },
  { id: 'surat', label: 'Kelola surat', icon: FileText, description: 'Atur jenis dokumen, alur persetujuan, dan nomor surat.', count: '3 jenis dokumen', tone: 'blue' },
  { id: 'anggaran', label: 'Kelola anggaran', icon: Wallet, description: 'Atur pagu, kategori belanja, dan periode anggaran kantor.', count: '4 kategori', tone: 'teal' },
  { id: 'aktivitas', label: 'Kelola aktivitas pegawai', icon: Activity, description: 'Atur kategori aktivitas, lokasi pekerjaan, dan pilihan status.', count: '2 lokasi kerja', tone: 'violet' },
]

const helpMenus = [
  { title: 'Ringkasan', icon: LayoutDashboard, access: 'Semua pengguna', tone: 'teal', function: 'Menampilkan kondisi umum pekerjaan kantor, pekerjaan yang perlu perhatian, aktivitas terbaru, progres pekerjaan, dan realisasi anggaran.', add: 'Tidak ada penambahan data langsung. Gunakan Aksi cepat atau buka menu yang sesuai. Aksi cepat akan aktif setelah login.', update: 'Pilih Perbarui data untuk memuat ringkasan terbaru. Hari dan tanggal pada halaman mengikuti waktu saat halaman dibuka.', remove: 'Tidak ada penghapusan data dari halaman Ringkasan.' },
  { title: 'Administrasi Surat', icon: FileText, access: 'Pegawai yang sudah login; persetujuan mengikuti hak akses.', tone: 'blue', function: 'Mengelola Surat Keluar, Surat Keputusan, dan Surat Tugas dalam satu tempat.', add: 'Buka menu Administrasi Surat, pilih jenis surat pada tab, tekan Buat pengajuan, lalu isi jenis dokumen, nomor urut, nomor surat, perihal, pengaju, dan tanggal.', update: 'Gunakan tombol edit pada kolom Aksi untuk mengubah jenis dokumen, nomor urut, nomor surat, perihal, pengaju, atau tanggal. Pencarian, pengurutan setiap kolom, dan tab jenis surat membantu menemukan data.', remove: 'Gunakan tombol hapus pada kolom Aksi jika memiliki hak akses. Tabel dapat diunduh dalam format Excel .xlsx menggunakan tombol download.' },
  { title: 'Monitoring Petugas', icon: Handshake, access: 'Pegawai yang sudah login; pengelolaan mengikuti hak akses.', tone: 'orange', function: 'Memantau petugas yang sedang bertugas dan mengelola seluruh data petugas kantor.', add: 'Buka tab Kelola Petugas, pilih Tambah petugas, isi nama, Kegiatan, penanggung jawab, tanggal mulai, tenggat, lalu simpan. Pilihan Kegiatan berasal dari Daftar kegiatan.', update: 'Gunakan tombol edit pada kolom Aksi untuk memperbarui data petugas. Flag Status dapat diubah menjadi Belum Mulai, Berjalan, atau Selesai.', remove: 'Gunakan tombol hapus pada kolom Aksi untuk menghapus baris petugas sesuai hak akses. Kolom Kegiatan, bukan lagi Proyek/Pekerjaan, menunjukkan kegiatan yang ditugaskan.' },
  { title: 'Monitoring Kegiatan', icon: CalendarRange, access: 'Pegawai yang sudah login.', tone: 'violet', function: 'Memantau seluruh kegiatan tahunan melalui Ringkasan kegiatan dan Daftar kegiatan.', add: 'Pada tab Daftar kegiatan, pilih Tambah kegiatan. Isi nama, frekuensi Bulanan/Triwulanan/Semesteran/Tahunan, periode, dan penanggung jawab dari daftar unit yang tersedia.', update: 'Gunakan tombol edit pada kolom Aksi untuk memperbarui kegiatan. Flag Status dapat dipilih menjadi Belum Mulai, Berjalan, atau Selesai, dan tabel dapat difilter berdasarkan status.', remove: 'Gunakan tombol hapus pada kolom Aksi untuk menghapus kegiatan sesuai hak akses. Badge jumlah pada sidebar selalu mengikuti jumlah kegiatan di tabel.' },
  { title: 'Penggunaan Anggaran', icon: Wallet, access: 'Pegawai yang sudah login; pencatatan mengikuti hak akses keuangan.', tone: 'teal', function: 'Melihat ringkasan pagu, realisasi belanja, dan daftar Pagu per RO.', add: 'Di Daftar belanja pilih Rekam belanja baru, lalu isi tanggal, uraian, kategori 51/52/53, Program, RO, jenis pembayaran LS/LS Bendahara/UP-TUP/CMS/KKP, pelaksana/vendor, dan nilai. Di Pagu per RO pilih Tambah data untuk merekam RO baru.', update: 'Gunakan tombol edit pada kolom Aksi untuk memperbarui belanja atau Pagu per RO. Program dan RO pada belanja mengikuti pilihan yang tersedia di data Pagu per RO. Semua kolom tabel mendukung pengurutan ascending dan descending.', remove: 'Gunakan tombol hapus pada kolom Aksi untuk menghapus belanja atau Pagu per RO sesuai hak akses. Total pagu, Realisasi per Kategori, Jenis Belanja, Program, dan RO dihitung dari data terbaru; tahun total pagu mengikuti tahun berjalan.' },
  { title: 'Aktivitas Pegawai', icon: Users, access: 'Pegawai yang sudah login.', tone: 'blue', function: 'Mencatat pekerjaan harian pegawai dan memantau aktivitas terbaru tim.', add: 'Pilih Catat aktivitas, lalu isi nama pegawai, aktivitas, jabatan, tanggal, waktu, dan lokasi pekerjaan: Tugas Luar Kantor atau Sedang di Kantor.', update: 'Gunakan tindakan pada catatan aktivitas untuk memperbarui informasi. Lokasi pekerjaan akan ikut tampil pada Aktivitas Terbaru Tim.', remove: 'Pilih aktivitas yang ingin dihapus lalu gunakan tindakan hapus sesuai hak akses.' },
  { title: 'Admin', icon: ShieldCheck, access: 'Administrator atau pengguna dengan hak admin.', tone: 'violet', function: 'Mengatur data dasar dan pengaturan yang dipakai oleh seluruh modul aplikasi.', add: 'Buka menu Admin, pilih tab Kelola pegawai, Kelola kegiatan rutin, Kelola Petugas, Kelola surat, Kelola anggaran, atau Kelola aktivitas pegawai, lalu gunakan Tambah data.', update: 'Pilih modul dan data yang ingin diperbarui, kemudian simpan perubahan sesuai form yang tersedia.', remove: 'Gunakan tindakan hapus hanya pada data yang sudah tidak diperlukan dan bila Anda memiliki hak administrator.' },
  { title: 'Akses & Tampilan', icon: LogIn, access: 'Semua pengguna untuk login dan tema.', tone: 'orange', function: 'Mengatur cara pengguna masuk ke aplikasi dan menyesuaikan tampilan terang atau gelap.', add: 'Pilih menu Login untuk membuka form, masukkan username dan password, lalu login. Setelah berhasil, pengguna diarahkan ke Ringkasan.', update: 'Status login tetap tersimpan saat halaman di-refresh. Gunakan switch tema di bagian atas untuk menerapkan mode terang atau gelap pada seluruh halaman.', remove: 'Pilih Keluar dari akun untuk menghapus sesi login. Saat belum login, menu selain Ringkasan akan menampilkan pemberitahuan dan Aksi cepat berada dalam keadaan disabled.' },
]

const formatRupiah = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)
const parsePartnerDate = (value) => { if (!value) return 0; if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return new Date(`${value}T00:00:00`).getTime(); const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5, Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11 }; const [day, month, year] = value.split(' '); return new Date(Number(year), months[month] ?? 0, Number(day)).getTime() }
const toDateInputValue = (value) => { if (!value || /^\d{4}-\d{2}-\d{2}$/.test(value)) return value || ''; const months = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', Mei: '05', Jun: '06', Jul: '07', Agu: '08', Sep: '09', Okt: '10', Nov: '11', Des: '12' }; const [day, month, year] = value.split(' '); return year && months[month] ? `${year}-${months[month]}-${day.padStart(2, '0')}` : '' }
const formatDisplayDate = (value) => { if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value || 'Hari ini'; const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']; const [year, month, day] = value.split('-'); return `${Number(day)} ${months[Number(month) - 1]} ${year}` }
const currentDateLabel = () => new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()).toUpperCase()
const escapeExcelCell = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
const crc32 = (bytes) => { let crc = 0xffffffff; bytes.forEach((byte) => { crc ^= byte; for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1)) }); return (crc ^ 0xffffffff) >>> 0 }
const createXlsxZip = (files) => { const encoder = new TextEncoder(); const chunks = []; const centralDirectory = []; let offset = 0; const writeUint16 = (view, position, value) => view.setUint16(position, value, true); const writeUint32 = (view, position, value) => view.setUint32(position, value, true); Object.entries(files).forEach(([name, content]) => { const nameBytes = encoder.encode(name); const data = encoder.encode(content); const checksum = crc32(data); const localHeader = new Uint8Array(30 + nameBytes.length); const localView = new DataView(localHeader.buffer); writeUint32(localView, 0, 0x04034b50); writeUint16(localView, 4, 20); writeUint16(localView, 6, 0); writeUint16(localView, 8, 0); writeUint16(localView, 10, 0); writeUint16(localView, 12, 0); writeUint32(localView, 14, checksum); writeUint32(localView, 18, data.length); writeUint32(localView, 22, data.length); writeUint16(localView, 26, nameBytes.length); writeUint16(localView, 28, 0); localHeader.set(nameBytes, 30); chunks.push(localHeader, data); const centralHeader = new Uint8Array(46 + nameBytes.length); const centralView = new DataView(centralHeader.buffer); writeUint32(centralView, 0, 0x02014b50); writeUint16(centralView, 4, 20); writeUint16(centralView, 6, 20); writeUint16(centralView, 8, 0); writeUint16(centralView, 10, 0); writeUint16(centralView, 12, 0); writeUint16(centralView, 14, 0); writeUint32(centralView, 16, checksum); writeUint32(centralView, 20, data.length); writeUint32(centralView, 24, data.length); writeUint16(centralView, 28, nameBytes.length); writeUint16(centralView, 30, 0); writeUint16(centralView, 32, 0); writeUint16(centralView, 34, 0); writeUint16(centralView, 36, 0); writeUint32(centralView, 38, 0); writeUint32(centralView, 42, offset); centralHeader.set(nameBytes, 46); centralDirectory.push(centralHeader); offset += localHeader.length + data.length }); const directorySize = centralDirectory.reduce((total, chunk) => total + chunk.length, 0); const end = new Uint8Array(22); const endView = new DataView(end.buffer); writeUint32(endView, 0, 0x06054b50); writeUint16(endView, 8, centralDirectory.length); writeUint16(endView, 10, centralDirectory.length); writeUint32(endView, 12, directorySize); writeUint32(endView, 16, offset); return new Blob([...chunks, ...centralDirectory, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }) }
const downloadExcel = (filename, headers, rows) => { const allRows = [headers, ...rows]; const worksheetRows = allRows.map((row, rowIndex) => `<row r="${rowIndex + 1}">${row.map((cell, columnIndex) => { const column = String.fromCharCode(65 + columnIndex); return `<c r="${column}${rowIndex + 1}" t="inlineStr"><is><t>${escapeExcelCell(cell)}</t></is></c>` }).join('')}</row>`).join(''); const files = { '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>', '_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>', 'xl/workbook.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Data" sheetId="1" r:id="rId1"/></sheets></workbook>', 'xl/_rels/workbook.xml.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>', 'xl/worksheets/sheet1.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${worksheetRows}</sheetData></worksheet>` }; const blob = createXlsxZip(files); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = filename; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 100) }

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [editingRequest, setEditingRequest] = useState(null)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('ruang-monev-theme') === 'dark')
  // TODO API FastAPI: Ganti pemulihan status lokal ini dengan pemeriksaan access token melalui GET /api/auth/me.
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('ruang-monev-authenticated') === 'true')
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showAccessNotice, setShowAccessNotice] = useState(false)
  const [pendingPage, setPendingPage] = useState(null)
  const [toast, setToast] = useState('')
  const [requests, setRequests] = useState(initialRequests)
  // TODO API FastAPI: Ganti state lokal ini dengan GET /api/kegiatan agar pilihan proyek selalu berasal dari data kegiatan terbaru.
  const [activities, setActivities] = useState(initialActivities)

  // TODO API FastAPI: Ganti data lokal dengan fetch('/api/dashboard/summary') saat backend siap.
  // TODO API FastAPI: Panggil fungsi ini ketika halaman dibuka untuk mengambil ringkasan terbaru.
  const refreshDashboardData = () => setToast('Data ringkasan diperbarui (mode demo)')

  // TODO API FastAPI: Ganti penambahan lokal ini dengan POST /api/administrasi/requests menggunakan FormData/JSON.
  // TODO API FastAPI: Setelah berhasil, panggil GET /api/administrasi/requests agar tabel tersinkron dengan server.
  const handleCreateRequest = (request) => {
    const nextSequence = Math.max(0, ...requests.map((item) => Number(item.sequence) || 0)) + 1
    setRequests((current) => editingRequest
      ? current.map((item) => item.id === editingRequest.id ? { ...item, ...request, id: item.id, date: request.date || item.date } : item)
      : [{ ...request, id: `REQ-${String(current.length + 1).padStart(4, '0')}`, sequence: request.sequence || nextSequence, number: request.number || `DRAFT/${String(request.sequence || nextSequence).padStart(3, '0')}`, date: request.date || 'Hari ini' }, ...current])
    setShowRequestModal(false)
    setEditingRequest(null)
    setToast(editingRequest ? 'Pengajuan berhasil diperbarui' : 'Pengajuan berhasil disimpan sebagai draft')
  }

  const openNewRequestModal = () => {
    setEditingRequest(null)
    setShowRequestModal(true)
  }

  // TODO API FastAPI: Ganti pembaruan lokal ini dengan DELETE /api/administrasi/requests/{id}.
  const handleDeleteRequest = (requestId) => {
    const request = requests.find((item) => item.id === requestId)
    if (!request || !window.confirm(`Hapus pengajuan "${request.subject}"?`)) return
    setRequests((current) => current.filter((item) => item.id !== requestId))
    setToast('Pengajuan berhasil dihapus')
  }

  const handleNavigate = (pageId) => {
    if (pageId === 'dashboard' || pageId === 'help' || isAuthenticated) {
      setActivePage(pageId)
      setSidebarOpen(false)
      return
    }
    setShowAccessNotice(true)
    setSidebarOpen(false)
  }

  // TODO API FastAPI: Ganti validasi lokal ini dengan POST /api/auth/login dan simpan access token secara aman.
  // TODO API FastAPI: Setelah berhasil login, ambil profil pengguna dari GET /api/auth/me untuk menampilkan nama dan peran.
  const handleLogin = ({ username, password }) => {
    if (username !== 'admin' || password !== 'monev2024') return { success: false, message: 'Username atau password belum benar.' }
    setIsAuthenticated(true)
    localStorage.setItem('ruang-monev-authenticated', 'true')
    setActivePage('dashboard')
    setPendingPage(null)
    setShowLoginModal(false)
    setToast('Login berhasil. Selamat datang kembali!')
    return { success: true }
  }

  const handleLogout = () => {
    // TODO API FastAPI: Panggil POST /api/auth/logout dan hapus access token saat backend autentikasi sudah tersedia.
    setIsAuthenticated(false)
    localStorage.removeItem('ruang-monev-authenticated')
    setActivePage('dashboard')
    setToast('Anda sudah keluar dari akun.')
  }

  const toggleTheme = () => {
    const nextThemeIsDark = !isDarkMode
    setIsDarkMode(nextThemeIsDark)
    localStorage.setItem('ruang-monev-theme', nextThemeIsDark ? 'dark' : 'light')
  }

  const pageTitle = navItems.find((item) => item.id === activePage)?.label ?? 'Ringkasan'
  const currentPageTitle = activePage === 'help' ? 'Pusat Bantuan' : pageTitle

  return (
    <div className={`app-shell ${isDarkMode ? 'dark-mode' : ''}`}>
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={19} /></div>
          <div><strong>ruang<span>monev</span></strong><small>Monev Kegiatan BPS Buton Tengah</small></div>
          <button className="icon-button mobile-close" onClick={() => setSidebarOpen(false)}><X size={19} /></button>
        </div>
        <div className="workspace-label">WORKSPACE KANTOR</div>
        <nav className="main-nav">
          {navItems.map(({ id, label, icon: Icon, badge }) => {
            const dynamicBadge = id === 'kegiatan' ? activities.length : id === 'administrasi' ? requests.length : badge
            return <button key={id} className={`nav-item ${activePage === id ? 'active' : ''}`} onClick={() => handleNavigate(id)}>
              <Icon size={18} strokeWidth={activePage === id ? 2.5 : 2} /><span>{label}</span>{!isAuthenticated && id !== 'dashboard' && <LockKeyhole size={13} className="nav-lock" />}{dynamicBadge && <em>{dynamicBadge}</em>}
            </button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <button className={`nav-item ${activePage === 'help' ? 'active' : ''}`} onClick={() => handleNavigate('help')}><CircleHelp size={18} /><span>Pusat Bantuan</span></button>
          <button className="nav-item" onClick={() => { setPendingPage(null); setShowLoginModal(true) }}><LogIn size={18} /><span>Login</span></button>
          <div className="profile-card"><div className="avatar avatar-small">AR</div><div><strong>{isAuthenticated ? 'Andi Ramadhan' : 'Pengunjung'}</strong><small>{isAuthenticated ? 'Administrator' : 'Belum login'}</small></div><MoreHorizontal size={18} /></div>
          {isAuthenticated && <button className="logout-button" onClick={handleLogout}><LogOut size={16} /><span>Keluar dari akun</span></button>}
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumb"><span>Ruang Monev</span><b>/</b><strong>{currentPageTitle}</strong></div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={17} /><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Cari nomor, perihal, atau pengaju..." aria-label="Cari nomor, perihal, atau nama pengaju" /></div>
            <button className="icon-button theme-toggle" onClick={toggleTheme} title={isDarkMode ? 'Gunakan mode terang' : 'Gunakan mode gelap'} aria-label={isDarkMode ? 'Gunakan mode terang' : 'Gunakan mode gelap'}>{isDarkMode ? <Sun size={19} /> : <Moon size={19} />}</button>
            <div className="notification-wrap">
              <button className="icon-button notification-button" onClick={() => setShowNotifications(!showNotifications)}><Bell size={19} /><i /></button>
              {showNotifications && <div className="notification-popover"><strong>Notifikasi</strong><p>3 pengajuan membutuhkan persetujuan Anda.</p><button onClick={() => setShowNotifications(false)}>Tandai sudah dibaca</button></div>}
            </div>
            <div className="profile-trigger-wrap"><button className="profile-trigger" onClick={() => setShowProfile((current) => !current)} aria-label="Tampilkan profil pengguna" aria-expanded={showProfile}><div className="top-avatar avatar">AR</div><ChevronDown size={15} className="chevron" /></button>{showProfile && <div className="profile-popover"><div className="profile-popover-head"><div className="avatar">AR</div><div><strong>{isAuthenticated ? 'Andi Ramadhan' : 'Pengunjung'}</strong><span>{isAuthenticated ? 'Administrator' : 'Belum login'}</span></div></div><div className="profile-details"><div><small>Nama</small><strong>{isAuthenticated ? 'Andi Ramadhan' : 'Pengunjung'}</strong></div><div><small>Jabatan</small><strong>{isAuthenticated ? 'Administrator' : 'Belum tersedia'}</strong></div><div><small>Role</small><strong>{isAuthenticated ? 'Administrator' : 'Pengunjung'}</strong></div></div></div>}</div>
          </div>
        </header>

        {activePage === 'dashboard' && <Dashboard onNew={openNewRequestModal} onNavigate={handleNavigate} isAuthenticated={isAuthenticated} onRefresh={refreshDashboardData} />}
        {activePage === 'administrasi' && <Administration requests={requests} searchTerm={searchTerm} onNew={openNewRequestModal} onEdit={(request) => { setEditingRequest(request); setShowRequestModal(true) }} onDelete={handleDeleteRequest} />}
        {activePage === 'mitra' && <PartnerMonitoring activities={activities} />}
        {activePage === 'kegiatan' && <ActivityMonitoring activities={activities} onActivitiesChange={setActivities} />}
        {activePage === 'anggaran' && <BudgetMonitoring />}
        {activePage === 'pegawai' && <StaffActivity />}
        {activePage === 'admin' && <AdminPage onNavigate={handleNavigate} />}
        {activePage === 'help' && <HelpPage />}
      </main>

      {showRequestModal && <RequestModal key={editingRequest?.id ?? 'new'} request={editingRequest} onClose={() => { setShowRequestModal(false); setEditingRequest(null) }} onSubmit={handleCreateRequest} />}
      {showLoginModal && <LoginModal onClose={() => { setShowLoginModal(false); setPendingPage(null) }} onLogin={handleLogin} />}
      {showAccessNotice && <AccessNotice onClose={() => setShowAccessNotice(false)} />}
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}
    </div>
  )
}

function Dashboard({ onNew, onNavigate, isAuthenticated, onRefresh }) {
  return <div className="page-wrap">
    <section className="welcome-row"><div><p className="eyebrow">{currentDateLabel()}</p><h1>Selamat Datang, Marwan <span>👋</span></h1><p className="subheading">Ringkasan pekerjaan kantor hari ini.</p></div><div className="welcome-actions"><button className="button button-secondary" onClick={onRefresh}><Activity size={17} />Perbarui data</button></div></section>
    <section className="stats-grid">
      <StatCard icon={ClipboardCheck} label="Total pekerjaan aktif" value="28" delta="12%" note="dari bulan lalu" tone="teal" />
      <StatCard icon={Clock3} label="Menunggu tindakan" value="07" delta="3 baru" note="perlu ditinjau" tone="orange" />
      <StatCard icon={Handshake} label="Petugas sedang bertugas" value="12" delta="2 selesai" note="bulan ini" tone="violet" />
      <StatCard icon={Wallet} label="Realisasi anggaran" value="68,4%" delta="Rp 1,24 M" note="dari total pagu" tone="blue" />
    </section>
    <section className="content-grid dashboard-grid">
      <div className="panel progress-panel"><PanelHeading title="Progres pekerjaan kantor" action="Lihat laporan" /><div className="chart-summary"><div><strong>84%</strong><span>rata-rata progres</span></div><div className="legend"><span><i className="dot teal-dot" />Selesai 18</span><span><i className="dot orange-dot" />Berjalan 7</span><span><i className="dot gray-dot" />Belum mulai 3</span></div></div><div className="bar-chart">{[58, 72, 65, 84, 76, 90, 84, 96, 82, 88, 76, 84].map((height, index) => <div className="bar-col" key={index}><div className={`bar ${index === 7 ? 'highlight' : ''}`} style={{ height: `${height}%` }} /><small>{['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][index]}</small></div>)}</div></div>
      <div className="panel quick-panel"><PanelHeading title="Aksi cepat" /><p className="panel-intro">Selesaikan pekerjaan rutin lebih cepat.</p><QuickAction icon={FilePlus2} title="Ajukan nomor surat" desc="Surat keluar, SK, atau ST" onClick={onNew} disabled={!isAuthenticated} /><QuickAction icon={Users} title="Catat aktivitas pegawai" desc="Tambah kegiatan hari ini" onClick={() => onNavigate('pegawai')} disabled={!isAuthenticated} /><QuickAction icon={Wallet} title="Input realisasi anggaran" desc="Catat penggunaan terbaru" onClick={() => onNavigate('anggaran')} disabled={!isAuthenticated} /></div>
    </section>
    <section className="content-grid bottom-grid"><div className="panel activity-panel"><PanelHeading title="Aktivitas terbaru" action="Lihat semua" />{activities.map((item, index) => <ActivityRow key={index} {...item} />)}</div><div className="panel attention-panel"><PanelHeading title="Perlu perhatian" /><div className="attention-box red"><div className="attention-icon"><AlertCircle size={18} /></div><div><strong>3 pengajuan menunggu persetujuan</strong><p>Periksa dan tindak lanjuti hari ini</p></div><ArrowUpRight size={16} /></div><div className="attention-box yellow"><div className="attention-icon"><Clock3 size={18} /></div><div><strong>2 mitra mendekati tenggat</strong><p>Dalam 7 hari ke depan</p></div><ArrowUpRight size={16} /></div><div className="tip-box"><Sparkles size={17} /><p><strong>Tips hari ini</strong><br />Perbarui progres pekerjaan setiap sore agar laporan selalu akurat.</p></div></div></section>
  </div>
}

function StatCard({ icon: Icon, label, value, delta, note, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19} /></div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small><b className={tone}>{delta}</b> {note}</small></div><div className="mini-sparkline"><span /><span /><span /><span /><span /><span /></div></div> }
function PanelHeading({ title, action, onAction }) { return <div className="panel-heading"><h2>{title}</h2>{action && <button className="text-button" onClick={onAction}>{action}<ArrowUpRight size={14} /></button>}</div> }
function QuickAction({ icon: Icon, title, desc, onClick, disabled }) { return <button className="quick-action" onClick={onClick} disabled={disabled} aria-disabled={disabled} title={disabled ? 'Login terlebih dahulu untuk menggunakan fungsi ini' : undefined}><div className="quick-icon"><Icon size={19} /></div><div><strong>{title}</strong><span>{desc}</span></div><ArrowUpRight size={16} /></button> }
function ActivityRow({ type, title, desc, time, tone }) { const Icon = type === 'mitra' ? Handshake : type === 'budget' ? Wallet : type === 'staff' ? Users : FileCheck2; return <div className="activity-row"><div className={`activity-icon ${tone}`}><Icon size={17} /></div><div className="activity-copy"><strong>{title}</strong><span>{desc}</span></div><time>{time}</time></div> }

function Administration({ requests, searchTerm, onNew, onEdit, onDelete }) {
  const [selectedType, setSelectedType] = useState('Semua')
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const tabOptions = [
    { label: 'Semua', kind: null },
    { label: 'Surat Keluar', kind: 'Surat Keluar' },
    { label: 'SK', kind: 'Surat Keputusan' },
    { label: 'Surat Tugas', kind: 'Surat Tugas' },
  ]
  const activeTab = tabOptions.find((tab) => tab.label === selectedType)
  // TODO API FastAPI: Saat backend siap, gunakan parameter ?jenis=${activeTab?.kind ?? 'semua'} pada GET /api/administrasi/requests.
  // TODO API FastAPI: Tambahkan parameter pencarian, misalnya ?q=${searchTerm}, agar penyaringan dapat dilakukan di server.
  // TODO API FastAPI: Pengambilan data dapat dipicu ulang setiap kali selectedType atau searchTerm berubah.
  const scopedRequests = activeTab?.kind ? requests.filter((request) => request.kind === activeTab.kind) : requests
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase('id-ID')
  const filteredRequests = normalizedSearch ? scopedRequests.filter((request) => [request.id, request.number, request.sequence, request.subject, request.requester].some((field) => String(field ?? '').toLocaleLowerCase('id-ID').includes(normalizedSearch))) : scopedRequests
  const visibleRequests = [...filteredRequests].sort((first, second) => {
    if (!sortConfig.key) return 0
    const firstValue = first[sortConfig.key] ?? ''
    const secondValue = second[sortConfig.key] ?? ''
    const comparison = String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true })
    return sortConfig.direction === 'asc' ? comparison : -comparison
  })

  // TODO API FastAPI: Saat data sudah diurutkan di backend, kirim parameter sort_by dan order pada GET /api/administrasi/requests.
  const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' }))

  // TODO API FastAPI: Jika ekspor Excel diproses backend, ganti fungsi ini dengan GET /api/administrasi/requests/export.
  const handleDownload = () => downloadExcel(
    `daftar-pengajuan-${selectedType.toLowerCase().replace(/\s+/g, '-')}.xlsx`,
    ['ID', 'Nomor urut surat', 'Nomor surat', 'Perihal', 'Jenis', 'Pengaju', 'Tanggal'],
    visibleRequests.map((item) => [item.id, item.sequence, item.number, item.subject, item.kind, item.requester, item.date]),
  )

  return <div className="page-wrap">
    <PageIntro eyebrow="ADMINISTRASI TERPADU" title="Administrasi Surat" description="Kelola pengajuan surat keluar, surat keputusan, dan surat tugas dalam satu tempat." action={<button className="button button-primary" onClick={onNew}><Plus size={18} />Buat pengajuan</button>} />
    <div className="filter-row"><div className="tabs">{tabOptions.map((tab) => <button key={tab.label} className={`tab ${selectedType === tab.label ? 'active' : ''}`} onClick={() => setSelectedType(tab.label)}>{tab.label} <b>{tab.kind ? requests.filter((request) => request.kind === tab.kind).length : requests.length}</b></button>)}</div><button className="filter-button"><Filter size={16} />Filter</button></div>
    <div className="panel table-panel"><div className="table-toolbar"><strong>Daftar pengajuan {selectedType !== 'Semua' ? `— ${selectedType}` : ''}</strong><div><button className="icon-button" onClick={handleDownload} aria-label="Download tabel sebagai Excel" title="Download Excel"><Download size={17} /></button><button className="icon-button"><MoreHorizontal size={18} /></button></div></div>{normalizedSearch && <div className="search-result-note">Menampilkan {visibleRequests.length} hasil untuk <strong>“{searchTerm}”</strong></div>}<div className="table-scroll"><table><thead><tr><SortableHeader label="ID" sortKey="id" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nomor urut surat" sortKey="sequence" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nomor surat" sortKey="number" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Perihal" sortKey="subject" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Jenis" sortKey="kind" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Pengaju" sortKey="requester" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tanggal" sortKey="date" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{visibleRequests.length > 0 ? visibleRequests.map((item) => <tr key={item.id}><td><strong className="id-text">{item.id}</strong></td><td>{item.sequence}</td><td><strong className="id-text">{item.number}</strong></td><td><strong>{item.subject}</strong></td><td><span className="kind-label">{item.kind}</span></td><td>{item.requester}</td><td>{item.date}</td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${item.subject}`} title="Edit pengajuan" onClick={() => onEdit(item)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${item.subject}`} title="Hapus pengajuan" onClick={() => onDelete(item.id)}><Trash2 size={16} /></button></div></td></tr>) : <tr><td colSpan="8" className="empty-state">Tidak ada pengajuan yang cocok dengan pencarian ini.</td></tr>}</tbody></table></div></div>
  </div>
}
function SortableHeader({ label, sortKey, sortConfig, onSort }) { const isActive = sortConfig.key === sortKey; const SortIcon = isActive ? (sortConfig.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown; return <th><button className={`table-sort-button ${isActive ? 'active' : ''}`} onClick={() => onSort(sortKey)}>{label}<SortIcon size={13} /></button></th> }
function StatusBadge({ status }) { const done = status === 'Disetujui' || status === 'Selesai'; return <span className={`status-badge ${done ? 'success' : 'pending'}`}><i />{status}</span> }
function PageIntro({ eyebrow, title, description, action }) { return <section className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="subheading">{description}</p></div>{action}</section> }

function PartnerMonitoring({ activities }) {
  const [activeTab, setActiveTab] = useState('bertugas')
  const [showPartnerModal, setShowPartnerModal] = useState(false)
  const [partnerList, setPartnerList] = useState(allPartners)
  const [editingPartner, setEditingPartner] = useState(null)
  const activePartners = partnerList.filter((partner) => partner.status === 'Berjalan')

  // TODO API FastAPI: Ganti data awal lokal ini dengan GET /api/mitra untuk menampilkan seluruh mitra dari database.
  // TODO API FastAPI: Gunakan GET /api/mitra?status=bertugas untuk data pada tab "Sedang bertugas".
  // TODO API FastAPI: Ganti setPartnerList dengan POST /api/mitra, lalu refresh daftar setelah server mengembalikan data baru.
  const handleAddPartner = (partner) => {
    setPartnerList((current) => editingPartner
      ? current.map((item) => item.name === editingPartner.name ? { ...item, ...partner, color: item.color } : item)
      : [...current, partner])
    setShowPartnerModal(false)
    setEditingPartner(null)
  }

  // TODO API FastAPI: Ganti perubahan flag lokal ini dengan PATCH /api/petugas/{nama}/status.
  const handlePartnerStatusChange = (partnerName, status) => {
    const progress = status === 'Selesai' ? 100 : status === 'Belum Mulai' ? 0 : undefined
    setPartnerList((current) => current.map((partner) => partner.name === partnerName ? { ...partner, status, ...(progress === undefined ? {} : { progress }) } : partner))
  }

  // TODO API FastAPI: Ganti penghapusan lokal ini dengan DELETE /api/petugas/{nama}.
  const handleDeletePartner = (partnerName) => {
    const partner = partnerList.find((item) => item.name === partnerName)
    if (!partner || !window.confirm(`Hapus petugas "${partner.name}"?`)) return
    setPartnerList((current) => current.filter((item) => item.name !== partnerName))
  }

  return <div className="page-wrap">
    <PageIntro eyebrow="MONITORING PETUGAS" title="Monitoring Petugas" description="Pantau progres pekerjaan dan kelola seluruh petugas kantor dalam satu tempat." />
    <div className="partner-tabs"><button className={`partner-tab ${activeTab === 'bertugas' ? 'active' : ''}`} onClick={() => setActiveTab('bertugas')}>Sedang bertugas <b>{activePartners.length}</b></button><button className={`partner-tab ${activeTab === 'kelola' ? 'active' : ''}`} onClick={() => setActiveTab('kelola')}>Kelola Petugas <b>{partnerList.length}</b></button></div>
    {activeTab === 'bertugas' ? <>
      <div className="partner-summary"><div className="summary-stat"><span>Total petugas aktif</span><strong>{activePartners.length}</strong><small>petugas sedang bertugas</small></div><div className="summary-stat"><span>Rata-rata progres</span><strong>76%</strong><small>+8% minggu ini</small></div><div className="summary-stat"><span>Mendekati tenggat</span><strong className="orange-text">2</strong><small>perlu perhatian</small></div></div>
      <div className="partner-grid">{activePartners.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}</div>
    </> : <PartnerManagementTable partners={partnerList} onAdd={() => { setEditingPartner(null); setShowPartnerModal(true) }} onEdit={(partner) => { setEditingPartner(partner); setShowPartnerModal(true) }} onDelete={handleDeletePartner} onStatusChange={handlePartnerStatusChange} />}
    {showPartnerModal && <PartnerModal key={editingPartner?.name ?? 'new'} activities={activities} partner={editingPartner} onClose={() => { setShowPartnerModal(false); setEditingPartner(null) }} onSubmit={handleAddPartner} />}
  </div>
}

function PartnerCard({ partner }) { return <div className="partner-card"><div className="partner-card-head"><div className={`company-logo ${partner.color}`}>{partner.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div><button className="more-button"><MoreHorizontal size={18} /></button></div><span className="partner-status"><i />{partner.status}</span><h3>{partner.name}</h3><p>{partner.project}</p><div className="progress-label"><span>Progres pekerjaan</span><strong>{partner.progress}%</strong></div><div className="progress-track"><div style={{ width: `${partner.progress}%` }} className={partner.progress === 100 ? 'complete' : ''} /></div><div className="partner-footer"><span><Users size={14} />{partner.person}</span><span><CalendarDays size={14} />{partner.due}</span></div></div> }

function PartnerManagementTable({ partners, onAdd, onEdit, onDelete, onStatusChange }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const sortablePartners = [...partners].sort((first, second) => {
    if (!sortConfig.key) return 0
    const firstValue = ['start', 'due'].includes(sortConfig.key) ? parsePartnerDate(first[sortConfig.key]) : first[sortConfig.key] ?? ''
    const secondValue = ['start', 'due'].includes(sortConfig.key) ? parsePartnerDate(second[sortConfig.key]) : second[sortConfig.key] ?? ''
    const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true })
    return sortConfig.direction === 'asc' ? comparison : -comparison
  })
  // TODO API FastAPI: Saat sorting diproses di backend, kirim parameter sort_by dan order pada GET /api/mitra.
  const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' }))
  return <div className="panel table-panel partner-table-panel"><div className="table-toolbar"><strong>Daftar seluruh petugas</strong><button className="button button-primary" onClick={onAdd}><Plus size={16} />Tambah petugas</button></div><div className="table-scroll"><table><thead><tr><SortableHeader label="Nama petugas" sortKey="name" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Kegiatan" sortKey="project" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Penanggung jawab" sortKey="person" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tim" sortKey="team" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tanggal mulai" sortKey="start" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Progres" sortKey="progress" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Status" sortKey="status" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tenggat" sortKey="due" sortConfig={sortConfig} onSort={handleSort} /><th>Flag Status</th><th>Aksi</th></tr></thead><tbody>{sortablePartners.map((partner) => <tr key={partner.name}><td><strong>{partner.name}</strong></td><td>{partner.project}</td><td>{partner.person}</td><td>{partner.team || 'Belum ditentukan'}</td><td>{partner.start || 'Belum ditentukan'}</td><td><div className="table-progress"><span>{partner.progress}%</span><div className="progress-track"><div style={{ width: `${partner.progress}%` }} /></div></div></td><td><span className={`partner-status table-status ${partner.status === 'Berjalan' ? '' : 'inactive'}`}><i />{partner.status}</span></td><td>{partner.due}</td><td><StatusFlagMenu status={partner.status} onChange={(status) => onStatusChange(partner.name, status)} /></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${partner.name}`} title="Edit petugas" onClick={() => onEdit(partner)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${partner.name}`} title="Hapus petugas" onClick={() => onDelete(partner.name)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div></div>
}

function StatusFlagMenu({ status, onChange }) { const [open, setOpen] = useState(false); const statuses = ['Belum Mulai', 'Berjalan', 'Selesai']; return <div className="row-actions"><button className="more-button" aria-label="Ubah flag status" title="Ubah flag status" onClick={() => setOpen((current) => !current)}><MoreHorizontal size={17} /></button>{open && <div className="status-menu">{statuses.map((option) => <button key={option} className={status.toLowerCase() === option.toLowerCase() ? 'selected' : ''} onClick={() => { onChange(option); setOpen(false) }}>{option}</button>)}</div>}</div> }
function PartnerModal({ activities, partner, onClose, onSubmit }) { const [name, setName] = useState(partner?.name ?? ''); const [project, setProject] = useState(partner?.project ?? ''); const [person, setPerson] = useState(partner?.person ?? ''); const [team, setTeam] = useState(partner?.team ?? 'Subbagian Umum'); const [progress, setProgress] = useState(partner?.progress ?? 0); const [start, setStart] = useState(toDateInputValue(partner?.start)); const [due, setDue] = useState(toDateInputValue(partner?.due)); const [status, setStatus] = useState(partner?.status === 'Belum mulai' ? 'Belum Mulai' : partner?.status ?? 'Belum Mulai'); const teamOptions = ['Subbagian Umum', 'Fungi Statistik Sosial', 'Fungsi Statistik Produksi', 'Fungsi Statistik Distribusi', 'Fungsi Neraca Wilayah', 'Fungsi IPDS']; const projectOptions = [...(partner?.project && !activities.some((activity) => activity.name === partner.project) ? [{ id: 'current-project', name: partner.project }] : []), ...activities]; const isEditing = Boolean(partner); const handleStatusChange = (nextStatus) => { setStatus(nextStatus); if (nextStatus === 'Selesai') setProgress(100); if (nextStatus === 'Belum Mulai') setProgress(0) }; return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT PETUGAS' : 'PETUGAS BARU'}</p><h2>{isEditing ? 'Edit petugas' : 'Tambah petugas'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi petugas yang dipilih.' : 'Masukkan informasi petugas yang akan dipantau pada aplikasi.'}</p><form onSubmit={(event) => { event.preventDefault(); const normalizedProgress = status === 'Selesai' ? 100 : status === 'Belum Mulai' ? 0 : Math.min(100, Math.max(0, Number(progress) || 0)); onSubmit({ name: name || 'Petugas baru', project: project || 'Belum ditentukan', person: person || 'Belum ditentukan', team, progress: normalizedProgress, start: formatDisplayDate(start), status, due: formatDisplayDate(due) }) }}><label>Nama petugas<input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: PT Mitra Sejahtera" required /></label><label>Kegiatan<div className="select-wrap"><select value={project} onChange={(event) => setProject(event.target.value)} required><option value="">Pilih nama kegiatan</option>{projectOptions.map((activity) => <option key={activity.id} value={activity.name}>{activity.name}</option>)}</select><ChevronDown size={16} /></div></label><label>Penanggung jawab<input value={person} onChange={(event) => setPerson(event.target.value)} placeholder="Nama PIC dari kantor" required /></label><label>Tim<div className="select-wrap"><select value={team} onChange={(event) => setTeam(event.target.value)} required>{teamOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={16} /></div></label><label>Progres pekerjaan (%)<input type="number" min="0" max="100" value={progress} onChange={(event) => setProgress(event.target.value)} placeholder="0" required /></label><label>Tanggal mulai<input type="date" value={start} onChange={(event) => setStart(event.target.value)} required /></label><label>Tenggat pekerjaan<input type="date" value={due} onChange={(event) => setDue(event.target.value)} required /></label><label>Flag Status<div className="select-wrap"><select value={status} onChange={(event) => handleStatusChange(event.target.value)}><option>Belum Mulai</option><option>Berjalan</option><option>Selesai</option></select><ChevronDown size={16} /></div></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan petugas'} <ArrowUpRight size={16} /></button></div></form></div></div> }

function ActivityMonitoring({ activities, onActivitiesChange }) {
  const [activeTab, setActiveTab] = useState('ringkasan')
  const [showActivityModal, setShowActivityModal] = useState(false)
  const [editingActivity, setEditingActivity] = useState(null)
  const running = activities.filter((activity) => activity.status === 'Berjalan')
  const completed = activities.filter((activity) => activity.status === 'Selesai')
  const upcoming = activities.filter((activity) => activity.status === 'Belum Mulai')

  // TODO API FastAPI: Ganti initialActivities dengan GET /api/kegiatan?year=2024 untuk memuat seluruh kegiatan tahunan.
  // TODO API FastAPI: Ganti setActivities dengan POST /api/kegiatan saat form kegiatan baru dikirim ke backend.
  const handleAddActivity = (activity) => {
    onActivitiesChange((current) => editingActivity
      ? current.map((item) => item.id === editingActivity.id ? { ...item, ...activity, id: item.id, status: item.status, progress: item.progress } : item)
      : [{ ...activity, id: `KGT/2025/${String(current.length + 2).padStart(3, '0')}`, progress: 0 }, ...current])
    setShowActivityModal(false)
    setEditingActivity(null)
  }

  // TODO API FastAPI: Ganti pembaruan lokal ini dengan DELETE /api/kegiatan/{id} setelah endpoint siap.
  const handleDeleteActivity = (activityId) => {
    const activity = activities.find((item) => item.id === activityId)
    if (!activity || !window.confirm(`Hapus kegiatan "${activity.name}"?`)) return
    onActivitiesChange((current) => current.filter((item) => item.id !== activityId))
  }

  // TODO API FastAPI: Ganti pembaruan lokal ini dengan PATCH /api/kegiatan/{id}/status saat flag dipilih.
  // TODO API FastAPI: Setelah berhasil, ambil ulang daftar kegiatan agar ringkasan dan tabel selalu sinkron.
  const handleActivityStatusChange = (activityId, status) => {
    onActivitiesChange((current) => current.map((activity) => activity.id === activityId ? { ...activity, status, progress: status === 'Selesai' ? 100 : status === 'Belum Mulai' ? 0 : activity.progress } : activity))
  }

  return <div className="page-wrap"><PageIntro eyebrow="MONITORING TAHUNAN" title="Monitoring Kegiatan" description="Pantau seluruh kegiatan kantor selama satu tahun secara teratur." />
    <div className="activity-tabs"><button className={`activity-tab ${activeTab === 'ringkasan' ? 'active' : ''}`} onClick={() => setActiveTab('ringkasan')}>Ringkasan kegiatan</button><button className={`activity-tab ${activeTab === 'daftar' ? 'active' : ''}`} onClick={() => setActiveTab('daftar')}>Daftar kegiatan <b>{activities.length}</b></button></div>
    {activeTab === 'ringkasan' ? <ActivitySummary running={running} completed={completed} upcoming={upcoming} total={activities.length} /> : <ActivityTable activities={activities} onAdd={() => { setEditingActivity(null); setShowActivityModal(true) }} onEdit={(activity) => { setEditingActivity(activity); setShowActivityModal(true) }} onDelete={handleDeleteActivity} onStatusChange={handleActivityStatusChange} />}
    {showActivityModal && <ActivityModal key={editingActivity?.id ?? 'new'} activity={editingActivity} onClose={() => { setShowActivityModal(false); setEditingActivity(null) }} onSubmit={handleAddActivity} />}
  </div>
}

function ActivitySummary({ running, completed, upcoming, total }) { return <><div className="activity-summary-grid"><div className="activity-summary-card total"><div className="stat-icon teal"><CalendarRange size={19} /></div><span>Total kegiatan tahun ini</span><strong>{total}</strong><small>seluruh kegiatan terdaftar</small></div><div className="activity-summary-card running"><div className="stat-icon orange"><Activity size={19} /></div><span>Sedang berjalan</span><strong>{running.length}</strong><small>perlu dipantau progresnya</small></div><div className="activity-summary-card done"><div className="stat-icon blue"><CheckCircle2 size={19} /></div><span>Sudah selesai</span><strong>{completed.length}</strong><small>kegiatan telah dituntaskan</small></div><div className="activity-summary-card upcoming"><div className="stat-icon violet"><Clock3 size={19} /></div><span>Belum mulai</span><strong>{upcoming.length}</strong><small>menunggu waktu pelaksanaan</small></div></div><div className="content-grid activity-summary-layout"><div className="panel"><PanelHeading title="Kegiatan yang perlu dipantau" action="Lihat daftar" />{running.map((activity) => <ActivityProgressRow key={activity.id} activity={activity} />)}</div><div className="panel yearly-progress"><PanelHeading title="Progres tahunan" /><div className="yearly-donut"><strong>{Math.round((completed.length / Math.max(total, 1)) * 100)}%</strong><small>selesai</small></div><p>Target kegiatan tahun ini terus dipantau agar seluruh pekerjaan berjalan sesuai rencana.</p><div className="yearly-legend"><span><i className="dot teal-dot" />Selesai <b>{completed.length}</b></span><span><i className="dot orange-dot" />Berjalan <b>{running.length}</b></span><span><i className="dot gray-dot" />Belum mulai <b>{upcoming.length}</b></span></div></div></div></> }
function ActivityProgressRow({ activity }) { return <div className="activity-progress-row"><div className="activity-progress-icon"><CalendarDays size={16} /></div><div><strong>{activity.name}</strong><span>{activity.owner} · selesai {activity.end}</span><div className="progress-track"><div style={{ width: `${activity.progress}%` }} /></div></div><b>{activity.progress}%</b></div> }
function ActivityTable({ activities, onAdd, onEdit, onDelete, onStatusChange }) { const [openMenu, setOpenMenu] = useState(null); const [statusFilter, setStatusFilter] = useState('Semua'); const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' }); const statuses = ['Belum Mulai', 'Berjalan', 'Selesai']; const filteredActivities = statusFilter === 'Semua' ? activities : activities.filter((activity) => activity.status === statusFilter); const visibleActivities = [...filteredActivities].sort((first, second) => { if (!sortConfig.key) return 0; const getValue = (activity) => sortConfig.key === 'period' ? parsePartnerDate(activity.start) : sortConfig.key === 'progress' ? Number(activity.progress || 0) : sortConfig.key === 'flagStatus' ? activity.status : activity[sortConfig.key] ?? ''; const firstValue = getValue(first); const secondValue = getValue(second); const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true }); return sortConfig.direction === 'asc' ? comparison : -comparison }); const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); return <div className="panel table-panel activity-table-panel"><div className="table-toolbar"><strong>Daftar seluruh kegiatan</strong><div className="activity-table-actions"><div className="select-wrap activity-filter"><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter status kegiatan"><option>Semua</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={15} /></div><button className="button button-primary" onClick={onAdd}><Plus size={16} />Tambah kegiatan</button></div></div><div className="table-scroll"><table><thead><tr><SortableHeader label="ID Kegiatan" sortKey="id" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nama kegiatan" sortKey="name" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Frekuensi kegiatan" sortKey="frequency" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Periode" sortKey="period" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Penanggung jawab" sortKey="owner" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Progres" sortKey="progress" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Status" sortKey="status" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Flag Status" sortKey="flagStatus" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{visibleActivities.length > 0 ? visibleActivities.map((activity) => <tr key={activity.id}><td><strong className="id-text">{activity.id}</strong></td><td><strong>{activity.name}</strong></td><td><span className="kind-label">{activity.frequency}</span></td><td>{activity.start} — {activity.end}</td><td>{activity.owner}</td><td><div className="table-progress"><span>{activity.progress}%</span><div className="progress-track"><div style={{ width: `${activity.progress}%` }} /></div></div></td><td><ActivityStatus status={activity.status} /></td><td><div className="row-actions"><button className="more-button" aria-label={`Ubah flag status ${activity.name}`} title="Ubah flag status" onClick={() => setOpenMenu(openMenu === activity.id ? null : activity.id)}><MoreHorizontal size={17} /></button>{openMenu === activity.id && <div className="status-menu">{statuses.map((status) => <button key={status} className={activity.status === status ? 'selected' : ''} onClick={() => { onStatusChange(activity.id, status); setOpenMenu(null) }}><ActivityStatus status={status} /></button>)}</div>}</div></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${activity.name}`} title="Edit kegiatan" onClick={() => onEdit(activity)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${activity.name}`} title="Hapus kegiatan" onClick={() => onDelete(activity.id)}><Trash2 size={16} /></button></div></td></tr>) : <tr><td colSpan="9" className="empty-state">Tidak ada kegiatan dengan status tersebut.</td></tr>}</tbody></table></div></div> }
function ActivityStatus({ status }) { const tone = status === 'Selesai' ? 'success' : status === 'Berjalan' ? 'pending' : 'upcoming'; return <span className={`activity-status ${tone}`}><i />{status}</span> }
function ActivityModal({ activity, onClose, onSubmit }) { const [name, setName] = useState(activity?.name ?? ''); const [frequency, setFrequency] = useState(activity?.frequency ?? 'Bulanan'); const [start, setStart] = useState(toDateInputValue(activity?.start)); const [end, setEnd] = useState(toDateInputValue(activity?.end)); const [owner, setOwner] = useState(activity?.owner ?? ''); const ownerOptions = ['Subbagian Umum', 'Fungsi Statistik Sosial', 'Fungsi Statistik Produksi', 'Fungsi Statistik Distribusi', 'Fungsi Neraca Wilayah', 'Fungsi IPDS']; const isEditing = Boolean(activity); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT KEGIATAN' : 'KEGIATAN BARU'}</p><h2>{isEditing ? 'Edit kegiatan' : 'Tambah kegiatan'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi kegiatan yang dipilih.' : 'Tambahkan kegiatan agar masuk dalam pemantauan tahunan kantor.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ name: name || 'Kegiatan baru', frequency, start: start || 'Belum ditentukan', end: end || 'Belum ditentukan', owner: owner || 'Belum ditentukan', status: 'Belum Mulai' }) }}><label>Nama kegiatan<input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Rapat koordinasi bulanan" required /></label><label>Frekuensi kegiatan<div className="select-wrap"><select value={frequency} onChange={(event) => setFrequency(event.target.value)}><option>Bulanan</option><option>Triwulanan</option><option>Semesteran</option><option>Tahunan</option></select><ChevronDown size={16} /></div></label><div className="date-fields"><label>Mulai<input type="date" value={start} onChange={(event) => setStart(event.target.value)} required /></label><label>Selesai<input type="date" value={end} onChange={(event) => setEnd(event.target.value)} required /></label></div><label>Penanggung jawab<div className="select-wrap"><select value={owner} onChange={(event) => setOwner(event.target.value)} required><option value="">Pilih penanggung jawab</option>{ownerOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select><ChevronDown size={16} /></div></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan kegiatan'} <ArrowUpRight size={16} /></button></div></form></div></div> }

function AdminPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('pegawai')
  const selectedModule = adminModules.find((module) => module.id === activeTab)
  const ModuleIcon = selectedModule.icon
  return <div className="page-wrap"><PageIntro eyebrow="PUSAT ADMINISTRASI" title="Admin" description="Kelola data dasar dan pengaturan yang digunakan oleh seluruh modul aplikasi." /><div className="admin-layout"><aside className="admin-tabs">{adminModules.map((module) => { const Icon = module.icon; return <button key={module.id} className={`admin-tab ${activeTab === module.id ? 'active' : ''}`} onClick={() => setActiveTab(module.id)}><span className={`admin-tab-icon ${module.tone}`}><Icon size={17} /></span><span><strong>{module.label}</strong><small>{module.count}</small></span><ArrowUpRight size={14} /></button> })}</aside><section className="admin-content"><div className={`admin-hero ${selectedModule.tone}`}><div className="admin-hero-icon"><ModuleIcon size={23} /></div><div><p className="eyebrow">MODUL ADMIN</p><h2>{selectedModule.label}</h2><p>{selectedModule.description}</p></div><button className="button button-primary"><Plus size={17} />Tambah data</button></div><div className="admin-summary-grid"><div className="panel admin-summary-card"><span>Total data</span><strong>{selectedModule.count.split(' ')[0]}</strong><small>data aktif pada modul ini</small></div><div className="panel admin-summary-card"><span>Status pengaturan</span><strong className="admin-ready">Aktif</strong><small>siap digunakan oleh tim</small></div><div className="panel admin-summary-card"><span>Pembaruan terakhir</span><strong>Hari ini</strong><small>perlu disinkronkan ke backend</small></div></div><div className="panel admin-checklist"><PanelHeading title="Pengaturan modul" action="Lihat panduan" onAction={() => onNavigate('help')} /><AdminChecklist moduleId={activeTab} /></div></section></div></div>
}
function AdminChecklist({ moduleId }) { const checklist = { pegawai: ['Data identitas pegawai', 'Jabatan dan unit kerja', 'Status kepegawaian'], kegiatan: ['Frekuensi kegiatan rutin', 'Periode pelaksanaan', 'Penanggung jawab kegiatan'], mitra: ['Data identitas mitra', 'Jenis proyek kerja sama', 'Tanggal mulai dan tenggat'], surat: ['Jenis dokumen surat', 'Nomor dan format surat', 'Alur persetujuan'], anggaran: ['Tahun dan pagu anggaran', 'Kategori belanja', 'Batas realisasi'], aktivitas: ['Kategori aktivitas', 'Lokasi pekerjaan', 'Status aktivitas'] }[moduleId] || []; return <div className="admin-checklist-list">{checklist.map((item) => <div key={item}><CheckCircle2 size={16} /><span>{item}</span><ArrowUpRight size={14} /></div>)}</div> }

function HelpPage() { return <div className="page-wrap"><PageIntro eyebrow="PANDUAN APLIKASI" title="Pusat Bantuan" description="Pelajari fungsi setiap menu dan cara mengelola data dengan langkah yang sederhana." /><div className="help-intro"><div className="help-intro-icon"><CircleHelp size={21} /></div><div><strong>Butuh bantuan saat menggunakan aplikasi?</strong><p>Gunakan panduan di bawah ini. Setiap menu menjelaskan siapa yang dapat mengakses serta cara menambah, memperbarui, dan menghapus data.</p></div></div><div className="help-grid">{helpMenus.map((menu) => { const Icon = menu.icon; return <article className="panel help-card" key={menu.title}><div className="help-card-head"><div className={`help-icon ${menu.tone}`}><Icon size={18} /></div><div><h2>{menu.title}</h2><span className="access-badge"><ShieldCheck size={12} />{menu.access}</span></div></div><p className="help-function"><strong>Fungsi menu</strong>{menu.function}</p><div className="help-actions"><HelpAction title="Cara menambah" text={menu.add} icon={Plus} /><HelpAction title="Cara memperbarui" text={menu.update} icon={ArrowUpRight} /><HelpAction title="Cara menghapus" text={menu.remove} icon={X} /></div></article> })}</div></div> }
function HelpAction({ title, text, icon: Icon }) { return <div className="help-action"><div className="help-action-icon"><Icon size={14} /></div><div><strong>{title}</strong><p>{text}</p></div></div> }

function BudgetMonitoring() {
  const [activeTab, setActiveTab] = useState('ringkasan')
  const [expenses, setExpenses] = useState(initialExpenses)
  const [roBudgets, setRoBudgets] = useState(initialROBudgets)
  const [showExpenseModal, setShowExpenseModal] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [showROBudgetModal, setShowROBudgetModal] = useState(false)
  const [editingROBudget, setEditingROBudget] = useState(null)

  // TODO API FastAPI: Ganti initialExpenses dengan GET /api/anggaran/belanja saat backend tersedia.
  // TODO API FastAPI: Ganti setExpenses dengan POST /api/anggaran/belanja, kemudian ambil ulang daftar belanja dari server.
  const handleAddExpense = (expense) => {
    setExpenses((current) => editingExpense
      ? current.map((item) => item.id === editingExpense.id ? { ...item, ...expense, id: item.id, status: item.status } : item)
      : [{ ...expense, id: `BLJ/2024/${String(current.length + 42).padStart(3, '0')}`, status: 'Menunggu verifikasi' }, ...current])
    setShowExpenseModal(false)
    setEditingExpense(null)
  }

  // TODO API FastAPI: Ganti penghapusan lokal ini dengan DELETE /api/anggaran/belanja/{id}.
  const handleDeleteExpense = (expenseId) => {
    const expense = expenses.find((item) => item.id === expenseId)
    if (!expense || !window.confirm(`Hapus belanja "${expense.description}"?`)) return
    setExpenses((current) => current.filter((item) => item.id !== expenseId))
  }

  // TODO API FastAPI: Ganti data lokal ini dengan GET /api/anggaran/pagu-ro saat backend tersedia.
  const handleSaveROBudget = (roBudget) => {
    setRoBudgets((current) => editingROBudget
      ? current.map((item) => item.id === editingROBudget.id ? { ...item, ...roBudget, id: item.id } : item)
      : [...current, { ...roBudget, id: `RO-${String(current.length + 1).padStart(3, '0')}` }])
    setShowROBudgetModal(false)
    setEditingROBudget(null)
  }

  // TODO API FastAPI: Ganti penghapusan lokal ini dengan DELETE /api/anggaran/pagu-ro/{id}.
  const handleDeleteROBudget = (roBudgetId) => {
    const roBudget = roBudgets.find((item) => item.id === roBudgetId)
    if (!roBudget || !window.confirm(`Hapus pagu "${roBudget.name}"?`)) return
    setRoBudgets((current) => current.filter((item) => item.id !== roBudgetId))
  }

  return <div className="page-wrap"><PageIntro eyebrow="KEUANGAN KANTOR" title="Penggunaan Anggaran" description="Lihat posisi anggaran dan realisasi kegiatan secara transparan." />
    <div className="budget-tabs"><button className={`budget-tab ${activeTab === 'ringkasan' ? 'active' : ''}`} onClick={() => setActiveTab('ringkasan')}>Ringkasan anggaran</button><button className={`budget-tab ${activeTab === 'belanja' ? 'active' : ''}`} onClick={() => setActiveTab('belanja')}>Daftar belanja <b>{expenses.length}</b></button><button className={`budget-tab ${activeTab === 'ro' ? 'active' : ''}`} onClick={() => setActiveTab('ro')}>Pagu per RO <b>{roBudgets.length}</b></button></div>
    {activeTab === 'ringkasan' ? <BudgetSummary expenses={expenses} roBudgets={roBudgets} /> : activeTab === 'belanja' ? <ExpenseTable expenses={expenses} onAdd={() => { setEditingExpense(null); setShowExpenseModal(true) }} onEdit={(expense) => { setEditingExpense(expense); setShowExpenseModal(true) }} onDelete={handleDeleteExpense} /> : <ROBudgetTable roBudgets={roBudgets} onAdd={() => { setEditingROBudget(null); setShowROBudgetModal(true) }} onEdit={(roBudget) => { setEditingROBudget(roBudget); setShowROBudgetModal(true) }} onDelete={handleDeleteROBudget} />}
    {showExpenseModal && <ExpenseModal key={editingExpense?.id ?? 'new'} expense={editingExpense} roBudgets={roBudgets} onClose={() => { setShowExpenseModal(false); setEditingExpense(null) }} onSubmit={handleAddExpense} />}
    {showROBudgetModal && <ROBudgetModal key={editingROBudget?.id ?? 'new'} roBudget={editingROBudget} onClose={() => { setShowROBudgetModal(false); setEditingROBudget(null) }} onSubmit={handleSaveROBudget} />}
  </div>
}
function BudgetRealizationByProgramRO({ expenses, roBudgets }) { const programs = ['Program Penyediaan dan Pelayanan Informasi Statistik', 'Program Dukungan Manajemen']; const programTotals = programs.map((program) => ({ label: program, amount: expenses.filter((expense) => expense.program === program).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const roTotals = roBudgets.map((ro) => ({ label: `${ro.code} — ${ro.name}`, amount: expenses.filter((expense) => expense.ro === ro.code).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const totalRealization = expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0); return <div className="panel budget-realization-card"><PanelHeading title="Realisasi belanja per Program dan per RO" action="Detail" /><div className="budget-realization-columns"><div><h3>Per Program</h3><div className="budget-list">{programTotals.map((item) => <BudgetLine key={item.label} label={item.label} value={formatRupiah(item.amount)} percent={totalRealization ? Math.round((item.amount / totalRealization) * 100) : 0} color="teal" />)}</div></div><div><h3>Per RO</h3><div className="budget-list">{roTotals.map((item) => <BudgetLine key={item.label} label={item.label} value={formatRupiah(item.amount)} percent={totalRealization ? Math.round((item.amount / totalRealization) * 100) : 0} color="violet" />)}</div></div></div></div> }
function ROBudgetTable({ roBudgets, onAdd, onEdit, onDelete }) { const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' }); const totalBudget = roBudgets.reduce((total, item) => total + Number(item.amount || 0), 0); const sortedROBudgets = [...roBudgets].sort((first, second) => { if (!sortConfig.key) return 0; const firstValue = sortConfig.key === 'amount' ? Number(first.amount || 0) : first[sortConfig.key] ?? ''; const secondValue = sortConfig.key === 'amount' ? Number(second.amount || 0) : second[sortConfig.key] ?? ''; const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true }); return sortConfig.direction === 'asc' ? comparison : -comparison }); const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); return <div className="panel table-panel ro-budget-panel"><div className="ro-budget-total"><div><span>Total pagu per RO</span><strong>{formatRupiah(totalBudget)}</strong></div><button className="button button-primary" onClick={onAdd}><Plus size={16} />Tambah data</button></div><div className="table-toolbar"><strong>Daftar pagu per RO</strong></div><div className="table-scroll"><table><thead><tr><SortableHeader label="Kode RO" sortKey="code" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Program" sortKey="program" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nama RO" sortKey="name" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Total pagu" sortKey="amount" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{sortedROBudgets.map((item) => <tr key={item.id}><td><strong className="id-text">{item.code}</strong></td><td><span className="kind-label">{item.program}</span></td><td><strong>{item.name}</strong></td><td><strong>{formatRupiah(item.amount)}</strong></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${item.name}`} title="Edit pagu RO" onClick={() => onEdit(item)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${item.name}`} title="Hapus pagu RO" onClick={() => onDelete(item.id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div></div> }
function ROBudgetModal({ roBudget, onClose, onSubmit }) { const [code, setCode] = useState(roBudget?.code ?? ''); const [program, setProgram] = useState(roBudget?.program ?? 'Program Penyediaan dan Pelayanan Informasi Statistik'); const [name, setName] = useState(roBudget?.name ?? ''); const [amount, setAmount] = useState(roBudget?.amount ?? ''); const isEditing = Boolean(roBudget); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT PAGU RO' : 'PAGU RO BARU'}</p><h2>{isEditing ? 'Edit pagu per RO' : 'Tambah pagu per RO'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi pagu RO yang dipilih.' : 'Tambahkan pagu anggaran berdasarkan rincian output.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ code: code || 'RO.000', program, name: name || 'Rincian output baru', amount: Number(amount) || 0 }) }}><label>Kode RO<input autoFocus value={code} onChange={(event) => setCode(event.target.value)} placeholder="Contoh: RO.004" required /></label><label>Program<div className="select-wrap"><select value={program} onChange={(event) => setProgram(event.target.value)}><option>Program Penyediaan dan Pelayanan Informasi Statistik</option><option>Program Dukungan Manajemen</option></select><ChevronDown size={16} /></div></label><label>Nama RO<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama rincian output" required /></label><label>Total pagu (rupiah)<input type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" required /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan data'} <ArrowUpRight size={16} /></button></div></form></div></div> }
function BudgetSummary({ expenses, roBudgets }) { const categories = [{ label: '51 - Belanja Pegawai', color: 'teal' }, { label: '52 - Belanja Barang', color: 'violet' }, { label: '53 - Belanja Modal', color: 'orange' }]; const paymentTypes = [{ label: 'LS', color: 'teal' }, { label: 'LS Bendahara', color: 'violet' }, { label: 'UP/TUP', color: 'orange' }, { label: 'CMS', color: 'blue' }, { label: 'KKP', color: 'teal' }]; const totalBudget = roBudgets.reduce((total, item) => total + Number(item.amount || 0), 0); const totalRealization = expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0); const categoryTotals = categories.map((category) => ({ ...category, amount: expenses.filter((expense) => expense.category === category.label).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const paymentTotals = paymentTypes.map((type) => ({ ...type, amount: expenses.filter((expense) => (expense.paymentType || 'LS') === type.label).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const budgetYear = new Date().getFullYear(); return <><div className="budget-hero"><div><p>Total pagu anggaran {budgetYear}</p><h2>{formatRupiah(totalBudget)}</h2><span><TrendingUp size={15} /> 8,2% lebih tinggi dari periode lalu</span></div><div className="donut"><div><strong>{(totalBudget ? (totalRealization / totalBudget) * 100 : 0).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</strong><small>terpakai</small></div></div></div><div className="content-grid budget-grid"><div className="panel"><PanelHeading title="Realisasi per kategori" action="Detail" /><div className="budget-list">{categoryTotals.map((category) => <BudgetLine key={category.label} label={category.label} value={formatRupiah(category.amount)} percent={totalRealization ? Math.round((category.amount / totalRealization) * 100) : 0} color={category.color} />)}</div></div><div className="panel budget-note"><div className="note-symbol"><ShieldCheck size={21} /></div><h3>Anggaran terkendali</h3><p>Realisasi anggaran masih berada dalam batas aman untuk periode ini.</p><div className="note-stat"><span>Sisa anggaran</span><strong>{formatRupiah(totalBudget - totalRealization)}</strong></div></div></div><BudgetRealizationByProgramRO expenses={expenses} roBudgets={roBudgets} /><div className="panel budget-type-card"><PanelHeading title="Realisasi per Jenis Belanja" action="Detail" /><div className="budget-list">{paymentTotals.map((type) => <BudgetLine key={type.label} label={type.label} value={formatRupiah(type.amount)} percent={totalRealization ? Math.round((type.amount / totalRealization) * 100) : 0} color={type.color} />)}</div></div></> }
function ExpenseTable({ expenses, onAdd, onEdit, onDelete }) { const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' }); const sortableExpenses = [...expenses].sort((first, second) => { if (!sortConfig.key) return 0; const firstValue = sortConfig.key === 'amount' ? Number(first.amount || 0) : sortConfig.key === 'date' ? parsePartnerDate(first.date) : first[sortConfig.key] ?? ''; const secondValue = sortConfig.key === 'amount' ? Number(second.amount || 0) : sortConfig.key === 'date' ? parsePartnerDate(second.date) : second[sortConfig.key] ?? ''; const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true }); return sortConfig.direction === 'asc' ? comparison : -comparison }); const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); return <div className="panel table-panel expense-table-panel"><div className="table-toolbar"><strong>Daftar belanja yang sudah diinput</strong><button className="button button-primary" onClick={onAdd}><Plus size={16} />Rekam belanja baru</button></div><div className="table-scroll"><table><thead><tr><SortableHeader label="ID Belanja" sortKey="id" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tanggal" sortKey="date" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Uraian belanja" sortKey="description" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Kategori" sortKey="category" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Program" sortKey="program" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="RO" sortKey="ro" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Jenis pembayaran" sortKey="paymentType" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Pelaksana / vendor" sortKey="vendor" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nilai" sortKey="amount" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{sortableExpenses.map((expense) => <tr key={expense.id}><td><strong className="id-text">{expense.id}</strong></td><td>{expense.date}</td><td><strong>{expense.description}</strong></td><td><span className="kind-label">{expense.category}</span></td><td>{expense.program || 'Belum ditentukan'}</td><td><span className="kind-label">{expense.ro || 'Belum ditentukan'}</span></td><td><span className="kind-label">{expense.paymentType || 'LS'}</span></td><td>{expense.vendor}</td><td><strong>{formatRupiah(expense.amount)}</strong></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${expense.description}`} title="Edit belanja" onClick={() => onEdit(expense)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${expense.description}`} title="Hapus belanja" onClick={() => onDelete(expense.id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div></div> }
function ExpenseModal({ expense, roBudgets, onClose, onSubmit }) { const programOptions = ['Program Penyediaan dan Pelayanan Informasi Statistik', 'Program Dukungan Manajemen']; const [date, setDate] = useState(toDateInputValue(expense?.date)); const [description, setDescription] = useState(expense?.description ?? ''); const [category, setCategory] = useState(expense?.category ?? '51 - Belanja Pegawai'); const [program, setProgram] = useState(expense?.program ?? programOptions[0]); const [ro, setRO] = useState(expense?.ro ?? roBudgets[0]?.code ?? ''); const [paymentType, setPaymentType] = useState(expense?.paymentType ?? 'LS'); const [vendor, setVendor] = useState(expense?.vendor ?? ''); const [amount, setAmount] = useState(expense?.amount ?? ''); const isEditing = Boolean(expense); const availableROs = roBudgets.filter((item) => item.program === program); const roOptions = availableROs.length > 0 ? availableROs : roBudgets; return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT BELANJA' : 'REALISASI BARU'}</p><h2>{isEditing ? 'Edit belanja' : 'Rekam belanja'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi transaksi belanja yang dipilih.' : 'Catat transaksi belanja agar penggunaan anggaran selalu terpantau.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ date: formatDisplayDate(date), description: description || 'Belanja baru', category, program, ro, paymentType, vendor: vendor || 'Belum ditentukan', amount: Number(amount) || 0 }) }}><label>Tanggal belanja<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label><label>Uraian belanja<input autoFocus value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Contoh: Pengadaan ATK..." required /></label><label>Kategori<div className="select-wrap"><select value={category} onChange={(event) => setCategory(event.target.value)}><option>51 - Belanja Pegawai</option><option>52 - Belanja Barang</option><option>53 - Belanja Modal</option></select><ChevronDown size={16} /></div></label><label>Program<div className="select-wrap"><select value={program} onChange={(event) => { const nextProgram = event.target.value; setProgram(nextProgram); const nextRO = roBudgets.find((item) => item.program === nextProgram); if (nextRO) setRO(nextRO.code) }}><option>{programOptions[0]}</option><option>{programOptions[1]}</option></select><ChevronDown size={16} /></div></label><label>RO<div className="select-wrap"><select value={ro} onChange={(event) => setRO(event.target.value)} required>{roOptions.map((item) => <option key={item.id} value={item.code}>{item.code} — {item.name}</option>)}</select><ChevronDown size={16} /></div></label><label>Jenis pembayaran<div className="select-wrap"><select value={paymentType} onChange={(event) => setPaymentType(event.target.value)}><option>LS</option><option>LS Bendahara</option><option>UP/TUP</option><option>CMS</option><option>KKP</option></select><ChevronDown size={16} /></div></label><label>Pelaksana / vendor<input value={vendor} onChange={(event) => setVendor(event.target.value)} placeholder="Nama pelaksana atau vendor" required /></label><label>Nilai belanja (rupiah)<input type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" required /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan belanja'} <ArrowUpRight size={16} /></button></div></form></div></div> }
function BudgetLine({ label, value, percent, color }) { return <div className="budget-line"><div><span>{label}</span><strong>{value}</strong></div><div className="progress-track"><div className={color} style={{ width: `${percent}%` }} /></div><small>{percent}%</small></div> }

function StaffActivity() {
  const [staffLogs, setStaffLogs] = useState(initialStaffLogs)
  const [showActivityModal, setShowActivityModal] = useState(false)

  // TODO API FastAPI: Ganti data lokal ini dengan GET /api/pegawai/activities untuk mengambil aktivitas terbaru tim.
  // TODO API FastAPI: Ganti setStaffLogs dengan POST /api/pegawai/activities saat aktivitas baru disimpan.
  const handleAddStaffActivity = (activity) => {
    setStaffLogs((current) => [activity, ...current])
    setShowActivityModal(false)
  }

  return <div className="page-wrap"><PageIntro eyebrow="AKTIVITAS PEGAWAI" title="Aktivitas Pegawai" description="Pastikan pembagian tugas dan pekerjaan harian tim tetap terpantau." action={<button className="button button-primary" onClick={() => setShowActivityModal(true)}><Plus size={18} />Catat aktivitas</button>} /><div className="content-grid staff-grid"><div className="panel attendance-panel"><PanelHeading title="Ringkasan hari ini" /><div className="attendance-stats"><div><strong>24</strong><span>Hadir</span></div><div><strong>3</strong><span>Dinas luar</span></div><div><strong>2</strong><span>Cuti/izin</span></div></div><div className="attendance-bar"><span style={{ width: '83%' }} /><span style={{ width: '10%' }} /><span style={{ width: '7%' }} /></div><div className="attendance-legend"><span><i className="dot teal-dot" />Hadir 83%</span><span><i className="dot violet-dot" />Dinas luar 10%</span><span><i className="dot gray-dot" />Cuti/izin 7%</span></div></div><div className="panel"><PanelHeading title="Tugas yang berjalan" action="Lihat semua" /><TaskItem name="Rekapitulasi evaluasi mingguan" owner="Dina Permata" progress={92} color="teal" /><TaskItem name="Monitoring progres mitra" owner="Budi Santoso" progress={68} color="violet" /><TaskItem name="Penyusunan laporan realisasi" owner="Siti Aminah" progress={45} color="orange" /></div></div><div className="panel staff-table-panel"><PanelHeading title="Aktivitas terbaru tim" action="Minggu ini ▾" /><div className="staff-rows">{staffLogs.map((log, index) => <StaffRow key={`${log.name}-${log.time}-${index}`} {...log} />)}</div></div>{showActivityModal && <StaffActivityModal onClose={() => setShowActivityModal(false)} onSubmit={handleAddStaffActivity} />}</div>
}
function TaskItem({ name, owner, progress, color }) { return <div className="task-item"><div className="task-top"><div><strong>{name}</strong><span>{owner}</span></div><b>{progress}%</b></div><div className="progress-track"><div className={color} style={{ width: `${progress}%` }} /></div></div> }
function StaffRow({ initials, name, role, activity, location, time, tone }) { return <div className="staff-row"><div className={`avatar ${tone}`}>{initials}</div><div><strong>{name}</strong><span>{role}</span></div><p>{activity}</p><span className={`location-label ${location === 'Tugas Luar Kantor' ? 'outside' : ''}`}>{location || 'Sedang di Kantor'}</span><time>{time}</time></div> }

function StaffActivityModal({ onClose, onSubmit }) { const [employee, setEmployee] = useState('Dina Permata'); const [role, setRole] = useState('Analis Kebijakan'); const [activity, setActivity] = useState(''); const [location, setLocation] = useState('Sedang di Kantor'); const [date, setDate] = useState(''); const [time, setTime] = useState(''); const employeeOptions = [{ name: 'Dina Permata', role: 'Analis Kebijakan', tone: 'violet' }, { name: 'Budi Santoso', role: 'Staf Administrasi', tone: 'orange' }, { name: 'Siti Aminah', role: 'Bendahara', tone: 'teal' }]; const selectedEmployee = employeeOptions.find((option) => option.name === employee); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">AKTIVITAS BARU</p><h2>Catat aktivitas</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">Tambahkan aktivitas pegawai untuk memperbarui pemantauan pekerjaan tim.</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ initials: selectedEmployee.name.split(' ').map((word) => word[0]).join('').slice(0, 2), name: employee, role, activity: activity || 'Aktivitas baru', location, time: time || 'Sekarang', tone: selectedEmployee.tone }) }}><label>Nama pegawai<div className="select-wrap"><select value={employee} onChange={(event) => { const next = employeeOptions.find((option) => option.name === event.target.value); setEmployee(next.name); setRole(next.role) }}><option>Dina Permata</option><option>Budi Santoso</option><option>Siti Aminah</option></select><ChevronDown size={16} /></div></label><label>Aktivitas yang dilakukan<input autoFocus value={activity} onChange={(event) => setActivity(event.target.value)} placeholder="Contoh: Menyelesaikan rekap laporan..." required /></label><label>Jabatan<input value={role} onChange={(event) => setRole(event.target.value)} /></label><label>Lokasi Pekerjaan<div className="select-wrap"><select value={location} onChange={(event) => setLocation(event.target.value)} required><option>Tugas Luar Kantor</option><option>Sedang di Kantor</option></select><ChevronDown size={16} /></div></label><div className="date-fields"><label>Tanggal<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label><label>Waktu<input type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></label></div><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">Simpan aktivitas <ArrowUpRight size={16} /></button></div></form></div></div> }

function RequestModal({ request, onClose, onSubmit }) { const [kind, setKind] = useState(request?.kind ?? 'Surat Keluar'); const [sequence, setSequence] = useState(request?.sequence ?? ''); const [number, setNumber] = useState(request?.number ?? ''); const [subject, setSubject] = useState(request?.subject ?? ''); const [requester, setRequester] = useState(request?.requester ?? 'Andi Ramadhan'); const [date, setDate] = useState(toDateInputValue(request?.date)); const isEditing = Boolean(request); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT PENGAJUAN' : 'PENGAJUAN BARU'}</p><h2>{isEditing ? 'Edit pengajuan administrasi' : 'Buat pengajuan administrasi'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">Isi informasi singkat di bawah. Anda dapat melengkapinya nanti sebelum dikirim.</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ subject: subject || 'Pengajuan tanpa judul', kind, sequence: sequence ? Number(sequence) : undefined, number: number || undefined, requester, date: formatDisplayDate(date), status: request?.status ?? 'Menunggu persetujuan' }) }}><label>Jenis dokumen<div className="select-wrap"><select value={kind} onChange={(event) => setKind(event.target.value)}><option>Surat Keluar</option><option>Surat Keputusan</option><option>Surat Tugas</option></select><ChevronDown size={16} /></div></label><label>Nomor urut surat<input type="number" min="1" value={sequence} onChange={(event) => setSequence(event.target.value)} placeholder="Contoh: 19" /></label><label>Nomor surat<input value={number} onChange={(event) => setNumber(event.target.value)} placeholder="Contoh: SK/OUT/2024/019" /></label><label>Perihal pengajuan<input autoFocus value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Contoh: Undangan rapat koordinasi..." /></label><label>Nama pengaju<input value={requester} onChange={(event) => setRequester(event.target.value)} /></label><label>Tanggal pengajuan<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required={isEditing} /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan pengajuan'} <ArrowUpRight size={16} /></button></div></form></div></div> }

function AccessNotice({ onClose }) { return <div className="modal-backdrop access-notice-backdrop" onMouseDown={onClose}><div className="access-notice" onMouseDown={(event) => event.stopPropagation()}><div className="access-notice-icon"><LockKeyhole size={22} /></div><h2>Login diperlukan</h2><p>Menu ini hanya dapat diakses setelah Anda login. Silakan gunakan menu Login pada sidebar untuk masuk ke aplikasi.</p><button className="button button-primary" onClick={onClose}>Mengerti</button></div></div> }

function LoginModal({ onClose, onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submitLogin = (event) => {
    event.preventDefault()
    const result = onLogin({ username, password })
    if (!result.success) setError(result.message)
  }

  return <div className="modal-backdrop login-backdrop" onMouseDown={onClose}><div className="login-card" onMouseDown={(event) => event.stopPropagation()}><button className="icon-button login-close" onClick={onClose}><X size={19} /></button><div className="login-brand"><div className="brand-mark"><Sparkles size={19} /></div></div><p className="eyebrow login-eyebrow">RUANG MONEV</p><h2>Masuk ke ruang kerja</h2><p className="login-intro">Silakan login untuk mengakses menu pekerjaan dan data kantor.</p><form onSubmit={submitLogin}><label>Username<input autoFocus value={username} onChange={(event) => { setUsername(event.target.value); setError('') }} placeholder="Masukkan username" /></label><label>Password<input type="password" value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} placeholder="Masukkan password" /></label>{error && <div className="login-error"><AlertCircle size={15} />{error}</div>}<button className="button button-primary login-submit" type="submit">Masuk ke aplikasi <ArrowUpRight size={16} /></button></form><div className="demo-credential"><span>Akun demo</span><strong>admin</strong><small>password: monev2024</small></div></div></div>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
