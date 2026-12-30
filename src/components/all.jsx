import { useState } from 'react'
import { attendance, employees, existingLocation, localDate } from './staffData.js'
import { PaginatedTable } from './PaginatedTable.jsx'
import {
  Activity, ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight, Bell, BriefcaseBusiness, CalendarDays, ChevronDown, ClipboardCheck,
  Clock3, Download, FileCheck2, FilePlus2, FileText, Handshake, LayoutDashboard, LogIn, LogOut,
  Menu, MoreHorizontal, Search, ShieldCheck, Sparkles, TrendingUp, Users, Wallet, Edit3, Trash2,
  X, CircleHelp, CheckCircle2, AlertCircle, Plus, Filter, LockKeyhole, CalendarRange, Moon, Sun
} from 'lucide-react'

const adminModules = [
  { id: 'pegawai', label: 'Kelola pegawai', icon: Users, description: 'Atur data pegawai, jabatan, unit kerja, dan status kepegawaian.', count: employees.length + ' pegawai', tone: 'teal' },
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

const allPartners = [
  { name: 'PT Nusantara Data', project: 'Pengembangan Sistem Informasi', person: 'Andi Wijaya', team: 'Subbagian Umum', start: '02 Des 2024', target: 100, actual: 78, status: 'Berjalan', due: '28 Des 2024', color: 'teal' },
  { name: 'CV Bina Karya', project: 'Pemeliharaan Infrastruktur', person: 'Maya Putri', team: 'Fungsi Statistik Produksi', start: '18 Nov 2024', target: 100, actual: 54, status: 'Berjalan', due: '14 Jan 2025', color: 'violet' },
  { name: 'PT Solusi Mandiri', project: 'Konsultansi Evaluasi', person: 'Fajar Nugroho', team: 'Fungsi Statistik Distribusi', start: '01 Des 2024', target: 100, actual: 100, status: 'Selesai', due: '20 Des 2024', color: 'blue' },
  { name: 'CV Arunika Jaya', project: 'Penyediaan Alat Tulis Kantor', person: 'Nadia Safitri', team: 'Fungi Statistik Sosial', start: '12 Des 2024', target: 100, actual: 35, status: 'Berjalan', due: '24 Jan 2025', color: 'orange' },
  { name: 'PT Karya Utama', project: 'Jasa Konsultansi Perencanaan', person: 'Rizky Pratama', team: 'Fungsi IPDS', start: '06 Jan 2025', target: 100, actual: 0, status: 'Belum Mulai', due: '10 Feb 2025', color: 'blue' },
]
const initialExpenses = [
  { id: 'BLJ/2024/041', date: '18 Des 2024', description: 'Pengadaan ATK rapat koordinasi', category: '52 - Belanja Barang', program: 'Program Dukungan Manajemen', ro: 'RO.001', sourceFund: 'LS', paymentMethod: 'CMS', vendor: 'CV Arunika Jaya', amount: 12500000 },
  { id: 'BLJ/2024/040', date: '16 Des 2024', description: 'Perjalanan dinas monitoring mitra', category: '52 - Belanja Barang', program: 'Program Penyediaan dan Pelayanan Informasi Statistik', ro: 'RO.002', sourceFund: 'UP', paymentMethod: 'Tunai', vendor: 'Rudi Hartono', amount: 8400000 },
  { id: 'BLJ/2024/039', date: '12 Des 2024', description: 'Konsumsi rapat evaluasi bulanan', category: '52 - Belanja Barang', program: 'Program Dukungan Manajemen', ro: 'RO.003', sourceFund: 'TUP', paymentMethod: 'KKP', vendor: 'PT Sajian Nusantara', amount: 6750000 },
]
const initialROBudgets = [
  { id: 'RO-001', code: 'RO.001', program: 'Program Dukungan Manajemen', name: 'Layanan administrasi perkantoran', amount: 650000000 },
  { id: 'RO-002', code: 'RO.002', program: 'Program Penyediaan dan Pelayanan Informasi Statistik', name: 'Penyediaan data dan informasi statistik', amount: 600000000 },
  { id: 'RO-003', code: 'RO.003', program: 'Program Dukungan Manajemen', name: 'Dukungan operasional kegiatan kantor', amount: 570000000 },
]
const todayStaffDate = localDate()
export const initialStaffLogs = [
  { id: 'ACT-001', employeeId: 'P01', initials: 'DP', name: 'Dina Permata', role: 'Analis Kebijakan', activity: 'Menyelesaikan rekap evaluasi mingguan', location: 'Sedang di Kantor', team: 'Subbagian Umum', evidenceLink: 'https://drive.google.com/', date: todayStaffDate, time: '09:42', tone: 'violet' },
  { id: 'ACT-002', employeeId: 'P02', initials: 'BS', name: 'Budi Santoso', role: 'Staf Administrasi', activity: 'Mengajukan surat keluar baru', location: 'Sedang di Kantor', team: 'Fungsi Statistik Sosial', evidenceLink: 'https://drive.google.com/', date: todayStaffDate, time: '09:18', tone: 'orange' },
  { id: 'ACT-003', employeeId: 'P03', initials: 'SA', name: 'Siti Aminah', role: 'Bendahara', activity: 'Memperbarui realisasi anggaran', location: 'Tugas Luar Kantor', team: 'Fungsi IPDS', evidenceLink: 'https://drive.google.com/', date: todayStaffDate, time: '08:56', tone: 'teal' },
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


export { downloadExcel }
// Komponen Halaman Dashboar / Ringkasan
export function Dashboard({ activities, onNew, onNavigate, isAuthenticated, onRefresh }) {
  return <div className="page-wrap">
    <section className="welcome-row"><div><p className="eyebrow">{currentDateLabel()}</p><h1>Selamat Datang, Marwan <span>👋</span></h1><p className="subheading">Ringkasan pekerjaan kantor.</p></div><div className="welcome-actions"><button className="button button-secondary" onClick={onRefresh}><Activity size={17} />Perbarui data</button></div></section>
    <section className="stats-grid">
      <StatCard icon={ClipboardCheck} label="Total pekerjaan aktif" value="28" delta="12%" note="dari bulan lalu" tone="teal" />
      <StatCard icon={Clock3} label="Menunggu tindakan" value="07" delta="3 baru" note="perlu ditinjau" tone="orange" />
      <StatCard icon={Handshake} label="Petugas sedang bertugas" value="12" delta="2 selesai" note="bulan ini" tone="violet" />
      <StatCard icon={Wallet} label="Realisasi anggaran" value="68,4%" delta="Rp 1,24 M" note="dari total pagu" tone="blue" />
    </section>
    <section className="content-grid dashboard-grid">
      <div className="panel progress-panel"><PanelHeading title="Progres pekerjaan kantor" action="Lihat laporan" /><div className="chart-summary"><div><strong>84%</strong><span>rata-rata progres</span></div><div className="legend"><span><i className="dot teal-dot" />Selesai 18</span><span><i className="dot orange-dot" />Berjalan 7</span><span><i className="dot gray-dot" />Belum mulai 3</span></div></div><div className="bar-chart">
        {[58, 72, 65, 84, 76, 90, 84, 96, 82, 88, 76, 84].map((height, index) => {
          const month = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][index]
          return <div className="bar-col" key={month} tabIndex={0} role="img" aria-label={`${month} ${height}%`}>
            <div className={`bar ${index === 7 ? 'highlight' : ''}`} style={{ height: `${height}%` }}>
              <span className="progress-tooltip" aria-hidden="true">{month} · {height}%</span>
            </div>
            <small>{month}</small>
          </div>
        })}
      </div></div>
      <div className="panel quick-panel"><PanelHeading title="Aksi cepat" /><p className="panel-intro">Selesaikan pekerjaan rutin lebih cepat.</p><QuickAction icon={FilePlus2} title="Ajukan nomor surat" desc="Surat keluar, SK, atau ST" onClick={onNew} disabled={!isAuthenticated} /><QuickAction icon={Users} title="Catat aktivitas pegawai" desc="Tambah kegiatan hari ini" onClick={() => onNavigate('pegawai')} disabled={!isAuthenticated} /><QuickAction icon={Wallet} title="Input realisasi anggaran" desc="Catat penggunaan terbaru" onClick={() => onNavigate('anggaran')} disabled={!isAuthenticated} /></div>
    </section>
    <section className="content-grid bottom-grid"><div className="panel activity-panel"><PanelHeading title="Aktivitas terbaru" action="Lihat semua" />{activities.map((item, index) => <ActivityRow key={index} {...item} />)}</div><div className="panel attention-panel"><PanelHeading title="Perlu perhatian" /><div className="attention-box red"><div className="attention-icon"><AlertCircle size={18} /></div><div><strong>3 pengajuan menunggu persetujuan</strong><p>Periksa dan tindak lanjuti hari ini</p></div><ArrowUpRight size={16} /></div><div className="attention-box yellow"><div className="attention-icon"><Clock3 size={18} /></div><div><strong>2 mitra mendekati tenggat</strong><p>Dalam 7 hari ke depan</p></div><ArrowUpRight size={16} /></div><div className="tip-box"><Sparkles size={17} /><p><strong>Tips hari ini</strong><br />Perbarui progres pekerjaan setiap sore agar laporan selalu akurat.</p></div></div></section>
  </div>
}

export function StatCard({ icon: Icon, label, value, delta, note, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19} /></div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small><b className={tone}>{delta}</b> {note}</small></div><div className="mini-sparkline"><span /><span /><span /><span /><span /><span /></div></div> }
export function PanelHeading({ title, action, onAction }) { return <div className="panel-heading"><h2>{title}</h2>{action && <button className="text-button" onClick={onAction}>{action}<ArrowUpRight size={14} /></button>}</div> }
export function QuickAction({ icon: Icon, title, desc, onClick, disabled }) { return <button className="quick-action" onClick={onClick} disabled={disabled} aria-disabled={disabled} title={disabled ? 'Login terlebih dahulu untuk menggunakan fungsi ini' : undefined}><div className="quick-icon"><Icon size={19} /></div><div><strong>{title}</strong><span>{desc}</span></div><ArrowUpRight size={16} /></button> }
export function ActivityRow({ type, title, desc, time, tone }) { const Icon = type === 'mitra' ? Handshake : type === 'budget' ? Wallet : type === 'staff' ? Users : FileCheck2; return <div className="activity-row"><div className={`activity-icon ${tone}`}><Icon size={17} /></div><div className="activity-copy"><strong>{title}</strong><span>{desc}</span></div><time>{time}</time></div> }


// Komponen Halaman Administrasi Surat
export function Administration({ requests, searchTerm, onNew, onEdit, onDelete }) {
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
    <PageIntro eyebrow="ADMINISTRASI TERPADU" title="Administrasi Surat" description="Kelola pengajuan surat keluar, surat tugas, undangan, memorandum, nota dinas, berita acara, dan surat keputusan (SK) dalam satu tempat." action={<button className="button button-primary" onClick={onNew}><Plus size={18} />Buat pengajuan</button>} />
    <div className="filter-row"><div className="tabs">{tabOptions.map((tab) => <button key={tab.label} className={`tab ${selectedType === tab.label ? 'active' : ''}`} onClick={() => setSelectedType(tab.label)}>{tab.label} <b>{tab.kind ? requests.filter((request) => request.kind === tab.kind).length : requests.length}</b></button>)}</div><button className="filter-button"><Filter size={16} />Filter</button></div>
    <div className="panel table-panel"><div className="table-toolbar"><strong>Daftar pengajuan {selectedType !== 'Semua' ? `— ${selectedType}` : ''}</strong><div><button className="icon-button" onClick={handleDownload} aria-label="Download tabel sebagai Excel" title="Download Excel"><Download size={17} /></button><button className="icon-button"><MoreHorizontal size={18} /></button></div></div>{normalizedSearch && <div className="search-result-note">Menampilkan {visibleRequests.length} hasil untuk <strong>“{searchTerm}”</strong></div>}
      <PaginatedTable key={JSON.stringify([selectedType, normalizedSearch, sortConfig])} rows={visibleRequests} unit="surat">
        {pageRows => <table><thead><tr><SortableHeader label="ID" sortKey="id" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nomor urut surat" sortKey="sequence" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nomor surat" sortKey="number" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Perihal" sortKey="subject" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Jenis" sortKey="kind" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Pengaju" sortKey="requester" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tanggal" sortKey="date" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{visibleRequests.length > 0 ? pageRows.map((item) => <tr key={item.id}><td><strong className="id-text">{item.id}</strong></td><td>{item.sequence}</td><td><strong className="id-text">{item.number}</strong></td><td><strong>{item.subject}</strong></td><td><span className="kind-label">{item.kind}</span></td><td>{item.requester}</td><td>{item.date}</td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${item.subject}`} title="Edit pengajuan" onClick={() => onEdit(item)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${item.subject}`} title="Hapus pengajuan" onClick={() => onDelete(item.id)}><Trash2 size={16} /></button></div></td></tr>) : <tr><td colSpan="8" className="empty-state">Tidak ada pengajuan yang cocok dengan pencarian ini.</td></tr>}</tbody></table>}
      </PaginatedTable>
    </div>
  </div>
}
export function SortableHeader({ label, sortKey, sortConfig, onSort }) { const isActive = sortConfig.key === sortKey; const SortIcon = isActive ? (sortConfig.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown; return <th><button className={`table-sort-button ${isActive ? 'active' : ''}`} onClick={() => onSort(sortKey)}>{label}<SortIcon size={13} /></button></th> }
export function StatusBadge({ status }) { const done = status === 'Disetujui' || status === 'Selesai'; return <span className={`status-badge ${done ? 'success' : 'pending'}`}><i />{status}</span> }
export function PageIntro({ eyebrow, title, description, action }) { return <section className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="subheading">{description}</p></div>{action}</section> }

function progressPercent(target, actual) {
  return target > 0 ? Number((actual / target * 100).toFixed(2)) : 0
}

function statusFromCounts(target, actual) {
  if (Number(actual) === 0) return 'Belum Mulai'
  return Number(target) > 0 && Number(actual) >= Number(target) ? 'Selesai' : 'Berjalan'
}

// Komponen Halaman Monitoring Petugas
export function PartnerMonitoring({ activities }) {
  const [activeTab, setActiveTab] = useState('bertugas')
  const [showPartnerModal, setShowPartnerModal] = useState(false)
  const [partnerList, setPartnerList] = useState(allPartners)
  const [editingPartner, setEditingPartner] = useState(null)
  const measuredPartners = partnerList.map(item => ({
    ...item, progress: progressPercent(item.target, item.actual),
  }))
  const activePartners = measuredPartners.filter((partner) => partner.status === 'Berjalan')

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
    const item = partnerList.find(partner => partner.name === partnerName)
    if (!item || item.status === status) return
    const actual = status === 'Selesai' ? item.target : status === 'Belum Mulai' ? 0 : item.actual
    if (actual !== item.actual && !window.confirm(`Ubah realisasi ${item.name} dari ${item.actual} menjadi ${actual}?`)) return
    setPartnerList(current => current.map(partner => partner === item ? { ...partner, status, actual } : partner))
  }

  // TODO API FastAPI: Ganti penghapusan lokal ini dengan DELETE /api/petugas/{nama}.
  const handleDeletePartner = (partnerName) => {
    const partner = partnerList.find((item) => item.name === partnerName)
    if (!partner || !window.confirm(`Hapus petugas "${partner.name}"?`)) return
    setPartnerList((current) => current.filter((item) => item.name !== partnerName))
  }

  return <div className="page-wrap">
    <PageIntro eyebrow="MONITORING PETUGAS" title="Monitoring Petugas" description="Pantau progres pekerjaan dan kelola seluruh petugas lapangan dalam satu tempat. Tambah petugas hanya bisa dilakukan jika kegiatannya sudah ditambahkan di daftar kegiatan." />
    <div className="partner-tabs"><button className={`partner-tab ${activeTab === 'bertugas' ? 'active' : ''}`} onClick={() => setActiveTab('bertugas')}>Sedang bertugas <b>{activePartners.length}</b></button><button className={`partner-tab ${activeTab === 'kelola' ? 'active' : ''}`} onClick={() => setActiveTab('kelola')}>Kelola Petugas <b>{partnerList.length}</b></button></div>
    {activeTab === 'bertugas' ? <>
      <div className="partner-summary"><div className="summary-stat"><span>Total petugas aktif</span><strong>{activePartners.length}</strong><small>petugas sedang bertugas</small></div><div className="summary-stat"><span>Rata-rata progres</span><strong>{Number((activePartners.reduce((total, item) => total + item.progress, 0) / (activePartners.length || 1)).toFixed(2))}%</strong><small>petugas sedang bertugas</small></div><div className="summary-stat"><span>Mendekati tenggat</span><strong className="orange-text">2</strong><small>perlu perhatian</small></div></div>
      <div className="partner-grid">{activePartners.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}</div>
    </> : <PartnerManagementTable partners={measuredPartners} onAdd={() => { setEditingPartner(null); setShowPartnerModal(true) }} onEdit={(partner) => { setEditingPartner(partner); setShowPartnerModal(true) }} onDelete={handleDeletePartner} onStatusChange={handlePartnerStatusChange} />}
    {showPartnerModal && <PartnerModal key={editingPartner?.name ?? 'new'} activities={activities} partner={editingPartner} onClose={() => { setShowPartnerModal(false); setEditingPartner(null) }} onSubmit={handleAddPartner} />}
  </div>
}

export function PartnerCard({ partner }) { return <div className="partner-card"><div className="partner-card-head"><div className={`company-logo ${partner.color}`}>{partner.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div><button className="more-button"><MoreHorizontal size={18} /></button></div><span className="partner-status"><i />{partner.status}</span><h3>{partner.name}</h3><p>{partner.project}</p><div className="progress-label"><span>Progres pekerjaan</span><strong>{partner.progress}%</strong></div><div className="progress-track"><div style={{ width: `${Math.min(partner.progress, 100)}%` }} className={partner.progress === 100 ? 'complete' : ''} /></div><div className="partner-footer"><span><Users size={14} />{partner.person}</span><span><CalendarDays size={14} />{partner.due}</span></div></div> }

export function PartnerManagementTable({ partners, onAdd, onEdit, onDelete, onStatusChange }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [statusFilter, setStatusFilter] = useState('Semua')
  const [projectFilter, setProjectFilter] = useState('')
  const [requestedPage, setPage] = useState(1)
  const pageSize = 5
  const statuses = ['Belum Mulai', 'Berjalan', 'Selesai']
  const projects = [...new Set(partners.map(partner => partner.project).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'id-ID', { numeric: true }))
  const selectedProject = projects.includes(projectFilter) ? projectFilter : ''
  const filteredPartners = partners.filter(partner =>
    (!selectedProject || partner.project === selectedProject) &&
    (statusFilter === 'Semua' || partner.status.toLowerCase() === statusFilter.toLowerCase())
  )
  const sortablePartners = [...filteredPartners].sort((first, second) => {
    if (!sortConfig.key) return 0
    const firstValue = ['start', 'due'].includes(sortConfig.key) ? parsePartnerDate(first[sortConfig.key]) : first[sortConfig.key] ?? ''
    const secondValue = ['start', 'due'].includes(sortConfig.key) ? parsePartnerDate(second[sortConfig.key]) : second[sortConfig.key] ?? ''
    const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true })
    return sortConfig.direction === 'asc' ? comparison : -comparison
  })
  // TODO API FastAPI: Saat sorting diproses di backend, kirim parameter sort_by dan order pada GET /api/mitra.
  const pageCount = Math.max(1, Math.ceil(sortablePartners.length / pageSize))
  const page = Math.min(requestedPage, pageCount)
  const visiblePartners = sortablePartners.slice((page - 1) * pageSize, page * pageSize)
  const handleSort = (key) => { setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); setPage(1) }
  const handleDownload = () => downloadExcel('daftar-petugas.xlsx', ['Nama petugas', 'Kegiatan', 'Penanggung jawab', 'Tim', 'Tanggal mulai', 'Target', 'Realisasi', 'Progres', 'Status', 'Tenggat'], sortablePartners.map((partner) => [partner.name, partner.project, partner.person, partner.team || 'Belum ditentukan', partner.start || 'Belum ditentukan', partner.target, partner.actual, `${partner.progress}%`, partner.status, partner.due]))
  return <div className="panel table-panel partner-table-panel"><div className="table-toolbar"><strong>Daftar seluruh petugas</strong><div className="partner-table-actions">
    <label className="activity-filter-label">
      Filter kegiatan
      <span className="select-wrap activity-filter">
        <select value={selectedProject} onChange={event => { setProjectFilter(event.target.value); setPage(1) }}>
          <option value="">Semua kegiatan</option>
          {projects.map(project => <option key={project} value={project}>{project}</option>)}
        </select>
        <ChevronDown size={15} />
      </span>
    </label>
    <label className="activity-filter-label"><span>Filter status kegiatan</span><div className="select-wrap activity-filter"><select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }} aria-label="Filter status kegiatan"><option>Semua</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={15} /></div></label><button className="button button-secondary" onClick={handleDownload}><Download size={15} />Download Excel</button><button className="button button-primary" onClick={onAdd}><Plus size={16} />Tambah petugas</button></div></div><div className="table-scroll"><table><thead><tr><SortableHeader label="Nama petugas" sortKey="name" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Kegiatan" sortKey="project" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Penanggung jawab" sortKey="person" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tim" sortKey="team" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tanggal mulai" sortKey="start" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Target" sortKey="target" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Realisasi" sortKey="actual" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Progres" sortKey="progress" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Status" sortKey="status" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tenggat" sortKey="due" sortConfig={sortConfig} onSort={handleSort} /><th>Flag Status</th><th>Aksi</th></tr></thead><tbody>{visiblePartners.length > 0 ? visiblePartners.map((partner) => <tr key={partner.name}><td><strong>{partner.name}</strong></td><td>{partner.project}</td><td>{partner.person}</td><td>{partner.team || 'Belum ditentukan'}</td><td>{partner.start || 'Belum ditentukan'}</td><td>{partner.target}</td><td>{partner.actual}</td><td><div className="table-progress"><span>{partner.progress}%</span><div className="progress-track"><div style={{ width: `${Math.min(partner.progress, 100)}%` }} /></div></div></td><td><span className={`partner-status table-status ${partner.status === 'Berjalan' ? '' : 'inactive'}`}><i />{partner.status}</span></td><td>{partner.due}</td><td><StatusFlagMenu status={partner.status} onChange={(status) => onStatusChange(partner.name, status)} /></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${partner.name}`} title="Edit petugas" onClick={() => onEdit(partner)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${partner.name}`} title="Hapus petugas" onClick={() => onDelete(partner.name)}><Trash2 size={16} /></button></div></td></tr>) : <tr><td colSpan="12" className="empty-state">Tidak ada petugas yang sesuai dengan filter.</td></tr>}</tbody></table></div><div className="activity-pagination"><span>Menampilkan {sortablePartners.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, sortablePartners.length)} dari {sortablePartners.length} petugas</span><div><button className="button button-secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>Sebelumnya</button><b>Halaman {page} dari {pageCount}</b><button className="button button-secondary" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Berikutnya</button></div></div></div>
}

export function StatusFlagMenu({ status, onChange }) { const [open, setOpen] = useState(false); const statuses = ['Belum Mulai', 'Berjalan', 'Selesai']; return <div className="row-actions"><button className="more-button" aria-label="Ubah flag status" title="Ubah flag status" onClick={() => setOpen((current) => !current)}><MoreHorizontal size={17} /></button>{open && <div className="status-menu">{statuses.map((option) => <button key={option} className={status.toLowerCase() === option.toLowerCase() ? 'selected' : ''} onClick={() => { onChange(option); setOpen(false) }}>{option}</button>)}</div>}</div> }
export function PartnerModal({ activities, partner, onClose, onSubmit }) {
  const [name, setName] = useState(partner?.name ?? ''); const [project, setProject] = useState(partner?.project ?? ''); const [person, setPerson] = useState(partner?.person ?? ''); const [team, setTeam] = useState(partner?.team ?? 'Subbagian Umum'); const [target, setTarget] = useState(partner?.target ?? '')
  const [actual, setActual] = useState(partner?.actual ?? 0)
  const [start, setStart] = useState(toDateInputValue(partner?.start)); const [due, setDue] = useState(toDateInputValue(partner?.due)); const [status, setStatus] = useState(partner?.status === 'Belum mulai' ? 'Belum Mulai' : partner?.status ?? 'Belum Mulai'); const teamOptions = ['Subbagian Umum', 'Fungi Statistik Sosial', 'Fungsi Statistik Produksi', 'Fungsi Statistik Distribusi', 'Fungsi Neraca Wilayah', 'Fungsi IPDS']; const projectOptions = [...(partner?.project && !activities.some((activity) => activity.name === partner.project) ? [{ id: 'current-project', name: partner.project }] : []), ...activities]; const isEditing = Boolean(partner); const handleStatusChange = nextStatus => {
    setStatus(nextStatus)
    if (nextStatus === 'Selesai') setActual(target)
    if (nextStatus === 'Belum Mulai') setActual(0)
  }
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT PETUGAS' : 'PETUGAS BARU'}</p><h2>{isEditing ? 'Edit petugas' : 'Tambah petugas'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi petugas yang dipilih.' : 'Masukkan informasi petugas yang akan dipantau pada aplikasi.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ name: name || 'Petugas baru', project: project || 'Belum ditentukan', person: person || 'Belum ditentukan', team, target: Number(target), actual: Number(actual), start: formatDisplayDate(start), status, due: formatDisplayDate(due) }) }}><label>Nama petugas<input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: PT Mitra Sejahtera" required /></label><label>Kegiatan<div className="select-wrap"><select value={project} onChange={(event) => setProject(event.target.value)} required><option value="">Pilih nama kegiatan</option>{projectOptions.map((activity) => <option key={activity.id} value={activity.name}>{activity.name}</option>)}</select><ChevronDown size={16} /></div></label><label>Penanggung jawab<input value={person} onChange={(event) => setPerson(event.target.value)} placeholder="Nama PIC dari kantor" required /></label><label>Tim<div className="select-wrap"><select value={team} onChange={(event) => setTeam(event.target.value)} required>{teamOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={16} /></div></label>
    <div className="date-fields">
      <label>Target<input type="number" min="1" required value={target} onChange={event => {
        const value = event.target.value
        setTarget(value)
        setStatus(statusFromCounts(value, actual))
      }} /></label>
      <label>Realisasi<input type="number" min="0" required value={actual} onChange={event => {
        const value = event.target.value
        setActual(value)
        setStatus(statusFromCounts(target, value))
      }} /></label>
    </div>
    <small aria-live="polite">Progres otomatis: {progressPercent(target, actual)}%</small>
    <label>Tanggal mulai<input type="date" value={start} onChange={(event) => setStart(event.target.value)} required /></label><label>Tenggat pekerjaan<input type="date" value={due} onChange={(event) => setDue(event.target.value)} required /></label><label>Flag Status<div className="select-wrap"><select value={status} onChange={(event) => handleStatusChange(event.target.value)}><option>Belum Mulai</option><option>Berjalan</option><option>Selesai</option></select><ChevronDown size={16} /></div></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan petugas'} <ArrowUpRight size={16} /></button></div></form></div></div>
}


// Komponen Halaman Monitoring Kegiatan
export function ActivityMonitoring({ activities, onActivitiesChange }) {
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

  return <div className="page-wrap"><PageIntro eyebrow="MONITORING TAHUNAN" title="Monitoring Kegiatan Rutin" description="Pantau seluruh kegiatan rutin selama setahun secara teratur." />
    <div className="activity-tabs"><button className={`activity-tab ${activeTab === 'ringkasan' ? 'active' : ''}`} onClick={() => setActiveTab('ringkasan')}>Ringkasan kegiatan</button><button className={`activity-tab ${activeTab === 'daftar' ? 'active' : ''}`} onClick={() => setActiveTab('daftar')}>Daftar kegiatan <b>{activities.length}</b></button></div>
    {activeTab === 'ringkasan' ? <ActivitySummary running={running} completed={completed} upcoming={upcoming} total={activities.length} /> : <ActivityTable activities={activities} onAdd={() => { setEditingActivity(null); setShowActivityModal(true) }} onEdit={(activity) => { setEditingActivity(activity); setShowActivityModal(true) }} onDelete={handleDeleteActivity} onStatusChange={handleActivityStatusChange} />}
    {showActivityModal && <ActivityModal key={editingActivity?.id ?? 'new'} activity={editingActivity} onClose={() => { setShowActivityModal(false); setEditingActivity(null) }} onSubmit={handleAddActivity} />}
  </div>
}

export function ActivitySummary({ running, completed, upcoming, total }) { return <><div className="activity-summary-grid"><div className="activity-summary-card total"><div className="stat-icon teal"><CalendarRange size={19} /></div><span>Total kegiatan tahun ini</span><strong>{total}</strong><small>seluruh kegiatan terdaftar</small></div><div className="activity-summary-card running"><div className="stat-icon orange"><Activity size={19} /></div><span>Sedang berjalan</span><strong>{running.length}</strong><small>perlu dipantau progresnya</small></div><div className="activity-summary-card done"><div className="stat-icon blue"><CheckCircle2 size={19} /></div><span>Sudah selesai</span><strong>{completed.length}</strong><small>kegiatan telah dituntaskan</small></div><div className="activity-summary-card upcoming"><div className="stat-icon violet"><Clock3 size={19} /></div><span>Belum mulai</span><strong>{upcoming.length}</strong><small>menunggu waktu pelaksanaan</small></div></div><div className="content-grid activity-summary-layout"><div className="panel"><PanelHeading title="Kegiatan yang perlu dipantau" action="Lihat daftar" />{running.map((activity) => <ActivityProgressRow key={activity.id} activity={activity} />)}</div><div className="panel yearly-progress"><PanelHeading title="Progres Kegiatan" /><div className="yearly-donut"><strong>{Math.round((completed.length / Math.max(total, 1)) * 100)}%</strong><small>selesai</small></div><p>Target kegiatan tahun ini terus dipantau agar seluruh pekerjaan berjalan sesuai rencana.</p><div className="yearly-legend"><span><i className="dot teal-dot" />Selesai <b>{completed.length}</b></span><span><i className="dot orange-dot" />Berjalan <b>{running.length}</b></span><span><i className="dot gray-dot" />Belum mulai <b>{upcoming.length}</b></span></div></div></div></> }
export function ActivityProgressRow({ activity }) { return <div className="activity-progress-row"><div className="activity-progress-icon"><CalendarDays size={16} /></div><div><strong>{activity.name}</strong><span>{activity.owner} · selesai {activity.end}</span><div className="progress-track"><div style={{ width: `${activity.progress}%` }} /></div></div><b>{activity.progress}%</b></div> }
export function ActivityTable({ activities, onAdd, onEdit, onDelete, onStatusChange }) {
  const [openMenu, setOpenMenu] = useState(null)
  const [statusFilter, setStatusFilter] = useState('Semua')
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [page, setPage] = useState(1)
  const pageSize = 5
  const statuses = ['Belum Mulai', 'Berjalan', 'Selesai']
  const filteredActivities = statusFilter === 'Semua' ? activities : activities.filter((activity) => activity.status === statusFilter)
  const sortedActivities = [...filteredActivities].sort((first, second) => {
    if (!sortConfig.key) return 0
    const getValue = (activity) => sortConfig.key === 'period' ? parsePartnerDate(activity.start) : sortConfig.key === 'progress' ? Number(activity.progress || 0) : sortConfig.key === 'flagStatus' ? activity.status : activity[sortConfig.key] ?? ''
    const firstValue = getValue(first)
    const secondValue = getValue(second)
    const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true })
    return sortConfig.direction === 'asc' ? comparison : -comparison
  })
  const pageCount = Math.max(1, Math.ceil(sortedActivities.length / pageSize))
  const visibleActivities = sortedActivities.slice((page - 1) * pageSize, page * pageSize)
  const handleSort = (key) => { setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); setPage(1) }
  const handleDownload = () => downloadExcel('daftar-kegiatan.xlsx', ['ID Kegiatan', 'Nama kegiatan', 'Frekuensi kegiatan', 'Periode mulai', 'Periode selesai', 'Penanggung jawab', 'Progres', 'Status'], sortedActivities.map((activity) => [activity.id, activity.name, activity.frequency, activity.start, activity.end, activity.owner, `${activity.progress}%`, activity.status]))
  return <div className="panel table-panel activity-table-panel"><div className="table-toolbar"><strong>Daftar seluruh kegiatan</strong><div className="activity-table-actions"><label className="activity-filter-label"><span>Filter status kegiatan</span><div className="select-wrap activity-filter"><select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }} aria-label="Filter status kegiatan"><option>Semua</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={15} /></div></label><button className="button button-secondary" onClick={handleDownload}><Download size={15} />Download Excel</button><button className="button button-primary" onClick={onAdd}><Plus size={16} />Tambah kegiatan</button></div></div><div className="table-scroll"><table><thead><tr><SortableHeader label="ID Kegiatan" sortKey="id" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nama kegiatan" sortKey="name" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Frekuensi kegiatan" sortKey="frequency" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Periode" sortKey="period" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Penanggung jawab" sortKey="owner" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Progres" sortKey="progress" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Status" sortKey="status" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Flag Status" sortKey="flagStatus" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{visibleActivities.length > 0 ? visibleActivities.map((activity) => <tr key={activity.id}><td><strong className="id-text">{activity.id}</strong></td><td><strong>{activity.name}</strong></td><td><span className="kind-label">{activity.frequency}</span></td><td>{activity.start} — {activity.end}</td><td>{activity.owner}</td><td><div className="table-progress"><span>{activity.progress}%</span><div className="progress-track"><div style={{ width: `${activity.progress}%` }} /></div></div></td><td><ActivityStatus status={activity.status} /></td><td><div className="row-actions"><button className="more-button" aria-label={`Ubah flag status ${activity.name}`} title="Ubah flag status" onClick={() => setOpenMenu(openMenu === activity.id ? null : activity.id)}><MoreHorizontal size={17} /></button>{openMenu === activity.id && <div className="status-menu">{statuses.map((status) => <button key={status} className={activity.status === status ? 'selected' : ''} onClick={() => { onStatusChange(activity.id, status); setOpenMenu(null) }}><ActivityStatus status={status} /></button>)}</div>}</div></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${activity.name}`} title="Edit kegiatan" onClick={() => onEdit(activity)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${activity.name}`} title="Hapus kegiatan" onClick={() => onDelete(activity.id)}><Trash2 size={16} /></button></div></td></tr>) : <tr><td colSpan="9" className="empty-state">Tidak ada kegiatan dengan status tersebut.</td></tr>}</tbody></table></div><div className="activity-pagination"><span>Menampilkan {sortedActivities.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, sortedActivities.length)} dari {sortedActivities.length} kegiatan</span><div><button className="button button-secondary" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Sebelumnya</button><b>Halaman {page} dari {pageCount}</b><button className="button button-secondary" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Berikutnya</button></div></div></div>
}
export function ActivityStatus({ status }) { const tone = status === 'Selesai' ? 'success' : status === 'Berjalan' ? 'pending' : 'upcoming'; return <span className={`activity-status ${tone}`}><i />{status}</span> }
export function ActivityModal({ activity, onClose, onSubmit }) { const [name, setName] = useState(activity?.name ?? ''); const [frequency, setFrequency] = useState(activity?.frequency ?? 'Bulanan'); const [start, setStart] = useState(toDateInputValue(activity?.start)); const [end, setEnd] = useState(toDateInputValue(activity?.end)); const [owner, setOwner] = useState(activity?.owner ?? ''); const ownerOptions = ['Subbagian Umum', 'Fungsi Statistik Sosial', 'Fungsi Statistik Produksi', 'Fungsi Statistik Distribusi', 'Fungsi Neraca Wilayah', 'Fungsi IPDS']; const isEditing = Boolean(activity); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT KEGIATAN' : 'KEGIATAN BARU'}</p><h2>{isEditing ? 'Edit kegiatan' : 'Tambah kegiatan'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi kegiatan yang dipilih.' : 'Tambahkan kegiatan agar masuk dalam pemantauan tahunan kantor.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ name: name || 'Kegiatan baru', frequency, start: start || 'Belum ditentukan', end: end || 'Belum ditentukan', owner: owner || 'Belum ditentukan', status: 'Belum Mulai' }) }}><label>Nama kegiatan<input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Rapat koordinasi bulanan" required /></label><label>Frekuensi kegiatan<div className="select-wrap"><select value={frequency} onChange={(event) => setFrequency(event.target.value)}><option>Bulanan</option><option>Triwulanan</option><option>Semesteran</option><option>Tahunan</option></select><ChevronDown size={16} /></div></label><div className="date-fields"><label>Mulai<input type="date" value={start} onChange={(event) => setStart(event.target.value)} required /></label><label>Selesai<input type="date" value={end} onChange={(event) => setEnd(event.target.value)} required /></label></div><label>Penanggung jawab<div className="select-wrap"><select value={owner} onChange={(event) => setOwner(event.target.value)} required><option value="">Pilih penanggung jawab</option>{ownerOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select><ChevronDown size={16} /></div></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan kegiatan'} <ArrowUpRight size={16} /></button></div></form></div></div> }

// Komponen Halaman Admin
export function AdminPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('pegawai')
  const selectedModule = adminModules.find((module) => module.id === activeTab)
  const ModuleIcon = selectedModule.icon
  return <div className="page-wrap"><PageIntro eyebrow="PUSAT ADMINISTRASI" title="Admin" description="Kelola data dasar dan pengaturan yang digunakan oleh seluruh modul aplikasi." /><div className="admin-layout"><aside className="admin-tabs">{adminModules.map((module) => { const Icon = module.icon; return <button key={module.id} className={`admin-tab ${activeTab === module.id ? 'active' : ''}`} onClick={() => setActiveTab(module.id)}><span className={`admin-tab-icon ${module.tone}`}><Icon size={17} /></span><span><strong>{module.label}</strong><small>{module.count}</small></span><ArrowUpRight size={14} /></button> })}</aside><section className="admin-content"><div className={`admin-hero ${selectedModule.tone}`}><div className="admin-hero-icon"><ModuleIcon size={23} /></div><div><p className="eyebrow">MODUL ADMIN</p><h2>{selectedModule.label}</h2><p>{selectedModule.description}</p></div><button className="button button-primary"><Plus size={17} />Tambah data</button></div><div className="admin-summary-grid"><div className="panel admin-summary-card"><span>Total data</span><strong>{selectedModule.count.split(' ')[0]}</strong><small>data aktif pada modul ini</small></div><div className="panel admin-summary-card"><span>Status pengaturan</span><strong className="admin-ready">Aktif</strong><small>siap digunakan oleh tim</small></div><div className="panel admin-summary-card"><span>Pembaruan terakhir</span><strong>Hari ini</strong><small>perlu disinkronkan ke backend</small></div></div><div className="panel admin-checklist"><PanelHeading title="Pengaturan modul" action="Lihat panduan" onAction={() => onNavigate('help')} /><AdminChecklist moduleId={activeTab} /></div></section></div></div>
}
export function AdminChecklist({ moduleId }) { const checklist = { pegawai: ['Data identitas pegawai', 'Jabatan dan unit kerja', 'Status kepegawaian'], kegiatan: ['Frekuensi kegiatan rutin', 'Periode pelaksanaan', 'Penanggung jawab kegiatan'], mitra: ['Data identitas mitra', 'Jenis proyek kerja sama', 'Tanggal mulai dan tenggat'], surat: ['Jenis dokumen surat', 'Nomor dan format surat', 'Alur persetujuan'], anggaran: ['Tahun dan pagu anggaran', 'Kategori belanja', 'Batas realisasi'], aktivitas: ['Kategori aktivitas', 'Lokasi pekerjaan', 'Status aktivitas'] }[moduleId] || []; return <div className="admin-checklist-list">{checklist.map((item) => <div key={item}><CheckCircle2 size={16} /><span>{item}</span><ArrowUpRight size={14} /></div>)}</div> }

export function HelpPage() { return <div className="page-wrap"><PageIntro eyebrow="PANDUAN APLIKASI" title="Pusat Bantuan" description="Pelajari fungsi setiap menu dan cara mengelola data dengan langkah yang sederhana." /><div className="help-intro"><div className="help-intro-icon"><CircleHelp size={21} /></div><div><strong>Butuh bantuan saat menggunakan aplikasi?</strong><p>Gunakan panduan di bawah ini. Setiap menu menjelaskan siapa yang dapat mengakses serta cara menambah, memperbarui, dan menghapus data.</p></div></div><div className="help-grid">{helpMenus.map((menu) => { const Icon = menu.icon; return <article className="panel help-card" key={menu.title}><div className="help-card-head"><div className={`help-icon ${menu.tone}`}><Icon size={18} /></div><div><h2>{menu.title}</h2><span className="access-badge"><ShieldCheck size={12} />{menu.access}</span></div></div><p className="help-function"><strong>Fungsi menu</strong>{menu.function}</p><div className="help-actions"><HelpAction title="Cara menambah" text={menu.add} icon={Plus} /><HelpAction title="Cara memperbarui" text={menu.update} icon={ArrowUpRight} /><HelpAction title="Cara menghapus" text={menu.remove} icon={X} /></div></article> })}</div></div> }
export function HelpAction({ title, text, icon: Icon }) { return <div className="help-action"><div className="help-action-icon"><Icon size={14} /></div><div><strong>{title}</strong><p>{text}</p></div></div> }


// Komponen Halaman Penggunaan Anggaran
export function BudgetMonitoring() {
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
export function BudgetRealizationByProgramRO({ expenses, roBudgets }) { const programs = ['Program Penyediaan dan Pelayanan Informasi Statistik', 'Program Dukungan Manajemen']; const programTotals = programs.map((program) => ({ label: program, amount: expenses.filter((expense) => expense.program === program).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const roTotals = roBudgets.map((ro) => ({ label: `${ro.code} — ${ro.name}`, amount: expenses.filter((expense) => expense.ro === ro.code).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const totalRealization = expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0); return <div className="budget-realization-split"><div className="panel budget-realization-card"><PanelHeading title="Realisasi belanja per Program" action="Detail" /><div className="budget-list">{programTotals.map((item) => <BudgetLine key={item.label} label={item.label} value={formatRupiah(item.amount)} percent={totalRealization ? Math.round((item.amount / totalRealization) * 100) : 0} color="teal" />)}</div></div><div className="panel budget-realization-card"><PanelHeading title="Realisasi belanja per RO" action="Detail" /><div className="budget-list">{roTotals.map((item) => <BudgetLine key={item.label} label={item.label} value={formatRupiah(item.amount)} percent={totalRealization ? Math.round((item.amount / totalRealization) * 100) : 0} color="violet" />)}</div></div></div> }
export function ROBudgetTable({ roBudgets, onAdd, onEdit, onDelete }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' }); const totalBudget = roBudgets.reduce((total, item) => total + Number(item.amount || 0), 0); const sortedROBudgets = [...roBudgets].sort((first, second) => { if (!sortConfig.key) return 0; const firstValue = sortConfig.key === 'amount' ? Number(first.amount || 0) : first[sortConfig.key] ?? ''; const secondValue = sortConfig.key === 'amount' ? Number(second.amount || 0) : second[sortConfig.key] ?? ''; const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true }); return sortConfig.direction === 'asc' ? comparison : -comparison }); const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); return <div className="panel table-panel ro-budget-panel"><div className="ro-budget-total"><div><span>Total pagu</span><strong>{formatRupiah(totalBudget)}</strong></div><button className="button button-primary" onClick={onAdd}><Plus size={16} />Tambah data</button></div><div className="table-toolbar"><strong>Daftar pagu per RO</strong></div>
    <PaginatedTable key={JSON.stringify(sortConfig)} rows={sortedROBudgets} unit="RO">
      {pageRows => <table><thead><tr><SortableHeader label="Kode RO" sortKey="code" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Program" sortKey="program" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nama RO" sortKey="name" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Total pagu" sortKey="amount" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{pageRows.map((item) => <tr key={item.id}><td><strong className="id-text">{item.code}</strong></td><td><span className="kind-label">{item.program}</span></td><td><strong>{item.name}</strong></td><td><strong>{formatRupiah(item.amount)}</strong></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${item.name}`} title="Edit pagu RO" onClick={() => onEdit(item)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${item.name}`} title="Hapus pagu RO" onClick={() => onDelete(item.id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table>}
    </PaginatedTable>
  </div>
}
export function ROBudgetModal({ roBudget, onClose, onSubmit }) { const [code, setCode] = useState(roBudget?.code ?? ''); const [program, setProgram] = useState(roBudget?.program ?? 'Program Penyediaan dan Pelayanan Informasi Statistik'); const [name, setName] = useState(roBudget?.name ?? ''); const [amount, setAmount] = useState(roBudget?.amount ?? ''); const isEditing = Boolean(roBudget); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT PAGU RO' : 'PAGU RO BARU'}</p><h2>{isEditing ? 'Edit pagu per RO' : 'Tambah pagu per RO'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi pagu RO yang dipilih.' : 'Tambahkan pagu anggaran berdasarkan rincian output.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ code: code || 'RO.000', program, name: name || 'Rincian output baru', amount: Number(amount) || 0 }) }}><label>Kode RO<input autoFocus value={code} onChange={(event) => setCode(event.target.value)} placeholder="Contoh: RO.004" required /></label><label>Program<div className="select-wrap"><select value={program} onChange={(event) => setProgram(event.target.value)}><option>Program Penyediaan dan Pelayanan Informasi Statistik</option><option>Program Dukungan Manajemen</option></select><ChevronDown size={16} /></div></label><label>Nama RO<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama rincian output" required /></label><label>Total pagu (rupiah)<input type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" required /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan data'} <ArrowUpRight size={16} /></button></div></form></div></div> }
export function BudgetSummary({ expenses, roBudgets }) { const categories = [{ label: '51 - Belanja Pegawai', color: 'teal' }, { label: '52 - Belanja Barang', color: 'violet' }, { label: '53 - Belanja Modal', color: 'orange' }]; const sourceFunds = [{ label: 'UP', color: 'teal' }, { label: 'TUP', color: 'violet' }, { label: 'LS', color: 'orange' }, { label: 'LS Bendahara', color: 'blue' }]; const paymentMethods = [{ label: 'Tunai', color: 'teal' }, { label: 'KKP', color: 'violet' }, { label: 'CMS', color: 'orange' }]; const totalBudget = roBudgets.reduce((total, item) => total + Number(item.amount || 0), 0); const totalRealization = expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0); const categoryTotals = categories.map((category) => ({ ...category, amount: expenses.filter((expense) => expense.category === category.label).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const sourceFundTotals = sourceFunds.map((fund) => ({ ...fund, amount: expenses.filter((expense) => (expense.sourceFund || 'LS') === fund.label).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const paymentMethodTotals = paymentMethods.map((method) => ({ ...method, amount: expenses.filter((expense) => (expense.paymentMethod || 'Tunai') === method.label).reduce((total, expense) => total + Number(expense.amount || 0), 0) })); const budgetYear = new Date().getFullYear(); return <><div className="budget-hero"><div><p>Total pagu anggaran {budgetYear}</p><h2>{formatRupiah(totalBudget)}</h2><span><TrendingUp size={15} /> 8,2% lebih tinggi dari periode lalu</span></div><div className="donut"><div><strong>{(totalBudget ? (totalRealization / totalBudget) * 100 : 0).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</strong><small>terpakai</small></div></div></div><div className="content-grid budget-grid"><div className="panel"><PanelHeading title="Realisasi per kategori" action="Detail" /><div className="budget-list">{categoryTotals.map((category) => <BudgetLine key={category.label} label={category.label} value={formatRupiah(category.amount)} percent={totalRealization ? Math.round((category.amount / totalRealization) * 100) : 0} color={category.color} />)}</div></div><div className="panel budget-note"><div className="note-symbol"><ShieldCheck size={21} /></div><h3>Anggaran terkendali</h3><p>Realisasi anggaran masih berada dalam batas aman untuk periode ini.</p><div className="note-stat"><span>Sisa anggaran</span><strong>{formatRupiah(totalBudget - totalRealization)}</strong></div></div></div><BudgetRealizationByProgramRO expenses={expenses} roBudgets={roBudgets} /><div className="panel budget-type-card"><PanelHeading title="Realisasi per Sumber Dana" action="Detail" /><div className="budget-list">{sourceFundTotals.map((fund) => <BudgetLine key={fund.label} label={fund.label} value={formatRupiah(fund.amount)} percent={totalRealization ? Math.round((fund.amount / totalRealization) * 100) : 0} color={fund.color} />)}</div></div><div className="panel budget-type-card"><PanelHeading title="Realisasi per Metode Pembayaran" action="Detail" /><div className="budget-list">{paymentMethodTotals.map((method) => <BudgetLine key={method.label} label={method.label} value={formatRupiah(method.amount)} percent={totalRealization ? Math.round((method.amount / totalRealization) * 100) : 0} color={method.color} />)}</div></div></> }
export function ExpenseTable({ expenses, onAdd, onEdit, onDelete }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' }); const totalExpenses = expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0); const sortableExpenses = [...expenses].sort((first, second) => { if (!sortConfig.key) return 0; const firstValue = sortConfig.key === 'amount' ? Number(first.amount || 0) : sortConfig.key === 'date' ? parsePartnerDate(first.date) : first[sortConfig.key] ?? ''; const secondValue = sortConfig.key === 'amount' ? Number(second.amount || 0) : sortConfig.key === 'date' ? parsePartnerDate(second.date) : second[sortConfig.key] ?? ''; const comparison = typeof firstValue === 'number' ? firstValue - secondValue : String(firstValue).toLocaleLowerCase('id-ID').localeCompare(String(secondValue).toLocaleLowerCase('id-ID'), 'id-ID', { numeric: true }); return sortConfig.direction === 'asc' ? comparison : -comparison }); const handleSort = (key) => setSortConfig((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); return <div className="panel table-panel expense-table-panel"><div className="table-toolbar"><div className="expense-toolbar-heading"><strong>Daftar belanja yang sudah diinput</strong><div className="expense-total"><span>Total belanja</span><strong>{formatRupiah(totalExpenses)}</strong></div></div><button className="button button-primary" onClick={onAdd}><Plus size={16} />Rekam belanja baru</button></div>
    <PaginatedTable key={JSON.stringify(sortConfig)} rows={sortableExpenses} unit="belanja">
      {pageRows => <table><thead><tr><SortableHeader label="ID Belanja" sortKey="id" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Tanggal" sortKey="date" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Uraian belanja" sortKey="description" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Kategori" sortKey="category" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Program" sortKey="program" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="RO" sortKey="ro" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Sumber Dana" sortKey="sourceFund" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Metode Pembayaran" sortKey="paymentMethod" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Pelaksana / vendor" sortKey="vendor" sortConfig={sortConfig} onSort={handleSort} /><SortableHeader label="Nilai" sortKey="amount" sortConfig={sortConfig} onSort={handleSort} /><th>Aksi</th></tr></thead><tbody>{pageRows.map((expense) => <tr key={expense.id}><td><strong className="id-text">{expense.id}</strong></td><td>{expense.date}</td><td><strong>{expense.description}</strong></td><td><span className="kind-label">{expense.category}</span></td><td>{expense.program || 'Belum ditentukan'}</td><td><span className="kind-label">{expense.ro || 'Belum ditentukan'}</span></td><td><span className="kind-label">{expense.sourceFund || 'LS'}</span></td><td><span className="kind-label">{expense.paymentMethod || 'Tunai'}</span></td><td>{expense.vendor}</td><td><strong>{formatRupiah(expense.amount)}</strong></td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${expense.description}`} title="Edit belanja" onClick={() => onEdit(expense)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${expense.description}`} title="Hapus belanja" onClick={() => onDelete(expense.id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table>}
    </PaginatedTable>
  </div>
}
export function ExpenseModal({ expense, roBudgets, onClose, onSubmit }) { const programOptions = ['Program Penyediaan dan Pelayanan Informasi Statistik', 'Program Dukungan Manajemen']; const [date, setDate] = useState(toDateInputValue(expense?.date)); const [description, setDescription] = useState(expense?.description ?? ''); const [category, setCategory] = useState(expense?.category ?? '51 - Belanja Pegawai'); const [program, setProgram] = useState(expense?.program ?? programOptions[0]); const [ro, setRO] = useState(expense?.ro ?? roBudgets[0]?.code ?? ''); const [sourceFund, setSourceFund] = useState(expense?.sourceFund ?? expense?.paymentType ?? 'UP'); const [paymentMethod, setPaymentMethod] = useState(expense?.paymentMethod ?? 'Tunai'); const [vendor, setVendor] = useState(expense?.vendor ?? ''); const [amount, setAmount] = useState(expense?.amount ?? ''); const isEditing = Boolean(expense); const uniqueROBudgets = Array.from(new Map(roBudgets.filter((item) => item.code).map((item) => [item.code, item])).values()); const availableROs = uniqueROBudgets.filter((item) => item.program === program); const roOptions = availableROs.length > 0 ? availableROs : uniqueROBudgets; return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT BELANJA' : 'REALISASI BARU'}</p><h2>{isEditing ? 'Edit belanja' : 'Rekam belanja'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">{isEditing ? 'Perbarui informasi transaksi belanja yang dipilih.' : 'Catat transaksi belanja agar penggunaan anggaran selalu terpantau.'}</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ date: formatDisplayDate(date), description: description || 'Belanja baru', category, program, ro, sourceFund, paymentMethod, vendor: vendor || 'Belum ditentukan', amount: Number(amount) || 0 }) }}><label>Tanggal belanja<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label><label>Uraian belanja<input autoFocus value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Contoh: Pengadaan ATK..." required /></label><label>Kategori<div className="select-wrap"><select value={category} onChange={(event) => setCategory(event.target.value)}><option>51 - Belanja Pegawai</option><option>52 - Belanja Barang</option><option>53 - Belanja Modal</option></select><ChevronDown size={16} /></div></label><label>Program<div className="select-wrap"><select value={program} onChange={(event) => { const nextProgram = event.target.value; setProgram(nextProgram); const nextRO = uniqueROBudgets.find((item) => item.program === nextProgram); if (nextRO) setRO(nextRO.code) }}><option>{programOptions[0]}</option><option>{programOptions[1]}</option></select><ChevronDown size={16} /></div></label><label>RO<div className="select-wrap"><select value={ro} onChange={(event) => setRO(event.target.value)} required>{roOptions.map((item) => <option key={item.code} value={item.code}>{item.code} — {item.name}</option>)}</select><ChevronDown size={16} /></div></label><label>Sumber Dana<div className="select-wrap"><select value={sourceFund} onChange={(event) => setSourceFund(event.target.value)}><option>UP</option><option>TUP</option><option>LS</option><option>LS Bendahara</option></select><ChevronDown size={16} /></div></label><label>Metode Pembayaran<div className="select-wrap"><select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}><option>Tunai</option><option>KKP</option><option>CMS</option></select><ChevronDown size={16} /></div></label><label>Pelaksana / vendor<input value={vendor} onChange={(event) => setVendor(event.target.value)} placeholder="Nama pelaksana atau vendor" required /></label><label>Nilai belanja (rupiah)<input type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" required /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan belanja'} <ArrowUpRight size={16} /></button></div></form></div></div> }
export function BudgetLine({ label, value, percent, color }) { return <div className="budget-line"><div><span>{label}</span><strong>{value}</strong></div><div className="progress-track"><div className={color} style={{ width: `${percent}%` }} /></div><small>{percent}%</small></div> }

function AttendanceCard({ logs }) {
  const groups = attendance(logs)
  const percent = count => employees.length ? count * 100 / employees.length : 0
  return <div className="panel attendance-panel">
    <PanelHeading title="Ringkasan hari ini" />
    <p className="panel-intro">{employees.length} pegawai terdaftar</p>
    <div className="attendance-stats">
      {groups.map(([label, count]) => <div key={label}><strong>{count}</strong><span>{label}</span></div>)}
    </div>
    <div className="attendance-bar" aria-hidden="true">
      {groups.map(([label, count]) => <span key={label} style={{ width: percent(count) + '%' }} />)}
    </div>
    <div className="attendance-legend" style={{ flexWrap: 'wrap' }}>
      {groups.map(([label, count, color]) => <span key={label}><i className={'dot ' + color} />
        {label} {percent(count).toLocaleString('id-ID', { maximumFractionDigits: 2 })}%
      </span>)}
    </div>
  </div>
}

export function StaffActivity({ staffLogs, setStaffLogs }) {
  const [showActivityModal, setShowActivityModal] = useState(false)
  const [editingStaffActivity, setEditingStaffActivity] = useState(null)
  const [activeTab, setActiveTab] = useState('ringkasan')

  // TODO API FastAPI: Ganti data lokal ini dengan GET /api/pegawai/activities untuk mengambil aktivitas terbaru tim.
  // TODO API FastAPI: Ganti setStaffLogs dengan POST /api/pegawai/activities saat aktivitas baru disimpan.
  const handleAddStaffActivity = (activity) => {
    // TODO FastAPI: Validasi satu lokasi per pegawai per tanggal saat POST dan PUT di server.
    const savedLocation = existingLocation(staffLogs, activity.employeeId, activity.date, editingStaffActivity?.id)
    if (savedLocation && savedLocation !== activity.location) {
      window.alert(`Lokasi pegawai pada tanggal ini sudah tercatat sebagai ${savedLocation}.`)
      return
    }
    setStaffLogs((current) => editingStaffActivity
      ? current.map((item) => item.id === editingStaffActivity.id ? { ...item, ...activity, id: item.id } : item)
      : [{ ...activity, id: `ACT-${String(Date.now())}`, date: activity.date || todayStaffDate }, ...current])
    setShowActivityModal(false)
    setEditingStaffActivity(null)
  }

  const openNewStaffActivity = () => { setEditingStaffActivity(null); setShowActivityModal(true) }
  const openEditStaffActivity = (activity) => { setEditingStaffActivity(activity); setShowActivityModal(true) }
  const handleDeleteStaffActivity = (activityId) => {
    const activity = staffLogs.find((item) => item.id === activityId)
    if (!activity || !window.confirm(`Hapus aktivitas "${activity.activity}"?`)) return
    setStaffLogs((current) => current.filter((item) => item.id !== activityId))
  }

  const today = localDate()
  const todayLogs = staffLogs.filter(log => log.date === today)

  return <div className="page-wrap"><PageIntro eyebrow="AKTIVITAS PEGAWAI" title="Aktivitas Pegawai" description="Pastikan pembagian tugas dan pekerjaan harian tim tetap terpantau. Daftar aktivitas pegawai dapat diunduh untuk mempermudah pembuatan SKP di aplikasi KipApp." action={<button className="button button-primary" onClick={openNewStaffActivity}><Plus size={18} />Catat aktivitas</button>} /><div className="staff-tabs"><button className={activeTab === 'ringkasan' ? 'active' : ''} onClick={() => setActiveTab('ringkasan')}>Ringkasan</button><button className={activeTab === 'hari-ini' ? 'active' : ''} onClick={() => setActiveTab('hari-ini')}>Aktivitas hari ini <b>{todayLogs.length}</b></button><button className={activeTab === 'semua' ? 'active' : ''} onClick={() => setActiveTab('semua')}>Semua aktivitas <b>{staffLogs.length}</b></button></div>{activeTab === 'ringkasan' ? <><div className="content-grid staff-grid"><AttendanceCard logs={todayLogs} /><div className="panel"><PanelHeading title="Tugas yang berjalan" action="Lihat semua" /><TaskItem name="Rekapitulasi evaluasi mingguan" owner="Dina Permata" progress={92} color="teal" /><TaskItem name="Monitoring progres mitra" owner="Budi Santoso" progress={68} color="violet" /><TaskItem name="Penyusunan laporan realisasi" owner="Siti Aminah" progress={45} color="orange" /></div></div><div className="panel staff-table-panel"><PanelHeading title="Aktivitas terbaru tim" action="Minggu ini ▾" /><div className="staff-rows">{staffLogs.map((log, index) => <StaffRow key={`${log.name}-${log.time}-${index}`} {...log} />)}</div></div></> : activeTab === 'hari-ini' ? <StaffActivityTable logs={todayLogs} title="Aktivitas yang dicatat hari ini" onEdit={openEditStaffActivity} onDelete={handleDeleteStaffActivity} /> : <StaffActivityTable logs={staffLogs} title="Seluruh aktivitas pegawai" withFilters onEdit={openEditStaffActivity} onDelete={handleDeleteStaffActivity} />}{showActivityModal && <StaffActivityModal logs={staffLogs} key={editingStaffActivity?.id ?? 'new'} activity={editingStaffActivity} onClose={() => { setShowActivityModal(false); setEditingStaffActivity(null) }} onSubmit={handleAddStaffActivity} />}</div>
}

export function StaffActivityTable({ logs, title, withFilters = false, onEdit, onDelete }) {
  const [month, setMonth] = useState('Semua')
  const [quarter, setQuarter] = useState('Semua')
  const [employee, setEmployee] = useState('Semua')
  const [team, setTeam] = useState('Semua')
  const [dateFilter, setDateFilter] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 5
  const employeeOptions = [...new Set(logs.map((log) => log.name))]
  const teamOptions = [...new Set(logs.map((log) => log.team).filter(Boolean))]
  const filteredLogs = logs.filter((log) => {
    const logDate = log.date || todayStaffDate
    const date = new Date(`${logDate}T00:00:00`)
    const logMonth = date.getMonth() + 1
    const logQuarter = `TW ${Math.ceil(logMonth / 3)}`
    return (!withFilters || dateFilter === '' || logDate === dateFilter) && (month === 'Semua' || Number(month) === logMonth) && (quarter === 'Semua' || quarter === logQuarter) && (employee === 'Semua' || log.name === employee) && (team === 'Semua' || log.team === team)
  })
  const pageCount = Math.max(1, Math.ceil(filteredLogs.length / pageSize))
  const visibleLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize)
  const updateFilter = (setter) => (event) => { setter(event.target.value); setPage(1) }
  const handleDownload = () => downloadExcel('aktivitas-pegawai.xlsx',
    ['Tanggal', 'Nama pegawai', 'Jabatan', 'Aktivitas', 'Sasaran', 'Target', 'Realisasi', 'Satuan', 'Lokasi pekerjaan', 'Tim', 'Link bukti kegiatan'],
    filteredLogs.map(log => [
      formatDisplayDate(log.date || todayStaffDate), log.name, log.role, log.activity,
      log.objective, log.target, log.actual, log.unit, log.location, log.team || 'Belum ditentukan', log.evidenceLink,
    ]),
  )
  return <div className="panel staff-activity-table-panel"><div className="table-toolbar"><strong>{title}</strong>{withFilters && <div className="staff-activity-filters"><label className="date-filter"><span>Tanggal</span><input type="date" value={dateFilter} onChange={(event) => { setDateFilter(event.target.value); setPage(1) }} aria-label="Filter tanggal" /></label><div className="select-wrap"><select value={month} onChange={updateFilter(setMonth)} aria-label="Filter bulan"><option value="Semua">Semua bulan</option>{['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map((label, index) => <option key={label} value={index + 1}>{label}</option>)}</select><ChevronDown size={14} /></div><div className="select-wrap"><select value={quarter} onChange={updateFilter(setQuarter)} aria-label="Filter triwulan"><option value="Semua">Semua triwulan</option><option value="TW 1">Triwulan I</option><option value="TW 2">Triwulan II</option><option value="TW 3">Triwulan III</option><option value="TW 4">Triwulan IV</option></select><ChevronDown size={14} /></div><div className="select-wrap"><select value={employee} onChange={updateFilter(setEmployee)} aria-label="Filter nama pegawai"><option value="Semua">Semua pegawai</option>{employeeOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={14} /></div><div className="select-wrap"><select value={team} onChange={updateFilter(setTeam)} aria-label="Filter tim"><option value="Semua">Semua tim</option>{teamOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={14} /></div><button className="button button-secondary" onClick={handleDownload}><Download size={15} />Download Excel</button></div>}</div><div className="table-scroll"><table><thead><tr><th>Tanggal</th><th>Nama pegawai</th><th>Jabatan</th><th>Aktivitas</th>
    <th>Sasaran</th><th>Target</th><th>Realisasi</th><th>Satuan</th>
    <th>Lokasi pekerjaan</th><th>Tim</th><th>Link bukti kegiatan</th><th>Aksi</th></tr></thead><tbody>{visibleLogs.length > 0 ? visibleLogs.map((log, index) => <tr key={`${log.id || log.name}-${log.date}-${log.time}-${index}`}><td>{formatDisplayDate(log.date || todayStaffDate)}</td><td><strong>{log.name}</strong></td><td>{log.role}</td><td>{log.activity}</td>
    <td>{log.objective || '—'}</td><td>{log.target ?? '—'}</td>
      <td>{log.actual ?? '—'}</td><td>{log.unit || '—'}</td>
    <td>{log.location}</td><td>{log.team || 'Belum ditentukan'}</td><td>{log.evidenceLink ? <a className="evidence-link" href={log.evidenceLink} target="_blank" rel="noreferrer">Lihat bukti</a> : <span>Belum ada</span>}</td><td><div className="row-actions"><button className="more-button" aria-label={`Edit ${log.activity}`} title="Edit aktivitas" onClick={() => onEdit?.(log)}><Edit3 size={16} /></button><button className="more-button danger-action" aria-label={`Hapus ${log.activity}`} title="Hapus aktivitas" onClick={() => onDelete?.(log.id)}><Trash2 size={16} /></button></div></td></tr>) : <tr><td colSpan={12} className="empty-state">{withFilters ? 'Tidak ada aktivitas yang sesuai dengan filter.' : 'Belum ada aktivitas hari ini.'}</td></tr>}</tbody></table></div>{withFilters && <div className="pagination"><span>Menampilkan {filteredLogs.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, filteredLogs.length)} dari {filteredLogs.length} aktivitas</span><div><button className="button button-secondary" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Sebelumnya</button><b>Halaman {page} dari {pageCount}</b><button className="button button-secondary" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Berikutnya</button></div></div>}</div>
}
export function TaskItem({ name, owner, progress, color }) { return <div className="task-item"><div className="task-top"><div><strong>{name}</strong><span>{owner}</span></div><b>{progress}%</b></div><div className="progress-track"><div className={color} style={{ width: `${progress}%` }} /></div></div> }
export function StaffRow({ initials, name, role, activity, location, time, tone }) { return <div className="staff-row"><div className={`avatar ${tone}`}>{initials}</div><div><strong>{name}</strong><span>{role}</span></div><p>{activity}</p><span className={`location-label ${location === 'Tugas Luar Kantor' ? 'outside' : ''}`}>{location || 'Sedang di Kantor'}</span><time>{time}</time></div> }

export function StaffActivityModal({ onClose, onSubmit, activity: previous, logs = [] }) {
  const [employeeId, setEmployeeId] = useState(previous?.employeeId ?? employees[0].id)
  const [role, setRole] = useState(previous?.role ?? 'Analis Kebijakan')
  const [activity, setActivity] = useState(previous?.activity ?? '')
  const [location, setLocation] = useState(previous?.location ?? 'Sedang di Kantor')
  const [team, setTeam] = useState(previous?.team ?? 'Subbagian Umum')
  const [evidenceLink, setEvidenceLink] = useState(previous?.evidenceLink ?? '')
  const [date, setDate] = useState(previous?.date ?? localDate())
  const teamOptions = ['Subbagian Umum', 'Fungsi Statistik Sosial', 'Fungsi Statistik Produksi', 'Fungsi Statistik Distribusi', 'Fungsi Neraca Wilayah', 'Fungsi IPDS']
  const selectedEmployee = employees.find(option => option.id === employeeId)
  const employee = selectedEmployee.name
  const lockedLocation = existingLocation(logs, employeeId, date, previous?.id)
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{previous ? 'EDIT AKTIVITAS' : 'AKTIVITAS BARU'}</p><h2>{previous ? 'Edit aktivitas' : 'Catat aktivitas'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">Isi rincian pekerjaan dan hasil yang dicapai.</p><form onSubmit={event => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    // TODO FastAPI: Kirim data ke POST /api/pegawai/activities atau PUT /api/pegawai/activities/{id}.
    onSubmit({
      initials: employee.split(' ').map(word => word[0]).join('').slice(0, 2),
      employeeId, name: employee, role, activity, location: lockedLocation ?? location, team, evidenceLink, date,
      objective: fields.get('objective').trim(),
      target: Number(fields.get('target')),
      actual: Number(fields.get('actual')),
      unit: fields.get('unit').trim(),
      time: previous?.time ?? new Date().toTimeString().slice(0, 5),
      tone: selectedEmployee?.tone ?? previous?.tone,
    })
  }}><label>Nama pegawai<div className="select-wrap"><select value={employeeId} onChange={event => {
    const next = employees.find(option => option.id === event.target.value)
    setEmployeeId(next.id)
    setRole(next.role)
  }}>{employees.map(option => <option key={option.id} value={option.id}>{option.name}</option>)}</select><ChevronDown size={16} /></div></label><label>Aktivitas yang dilakukan<input autoFocus value={activity} onChange={(event) => setActivity(event.target.value)} placeholder="Contoh: Menyelesaikan rekap laporan..." required /></label>
    <label>Sasaran<input name="objective" defaultValue={previous?.objective} required pattern=".*\S.*" /></label>
    <div className="date-fields">
      <label>Target<input name="target" type="number" min="0" step="any" defaultValue={previous?.target} required /></label>
      <label>Realisasi<input name="actual" type="number" min="0" step="any" defaultValue={previous?.actual} required /></label>
    </div>
    <label>Satuan<input name="unit" defaultValue={previous?.unit} placeholder="Contoh: Dokumen" required pattern=".*\S.*" /></label>
    <label>Jabatan<input value={role} onChange={(event) => setRole(event.target.value)} /></label><label>Tim<div className="select-wrap"><select value={team} onChange={(event) => setTeam(event.target.value)} required>{teamOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={16} /></div></label><label>Lokasi Pekerjaan<div className="select-wrap"><select disabled={Boolean(lockedLocation)} value={lockedLocation ?? location} onChange={(event) => setLocation(event.target.value)} required><option>Tugas Luar Kantor</option><option>Sedang di Kantor</option></select><ChevronDown size={16} /></div></label>
    {lockedLocation && <small role="status">Lokasi mengikuti catatan lain pegawai ini pada tanggal yang sama.</small>}
    <label>Link bukti kegiatan<input type="url" value={evidenceLink} onChange={(event) => setEvidenceLink(event.target.value)} placeholder="https://..." /></label><label>Tanggal<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{previous ? 'Simpan perubahan' : 'Simpan aktivitas'} <ArrowUpRight size={16} /></button></div></form></div></div> }

export function RequestModal({ request, onClose, onSubmit }) { const [kind, setKind] = useState(request?.kind ?? 'Surat Keluar'); const [sequence, setSequence] = useState(request?.sequence ?? ''); const [number, setNumber] = useState(request?.number ?? ''); const [subject, setSubject] = useState(request?.subject ?? ''); const [requester, setRequester] = useState(request?.requester ?? 'Andi Ramadhan'); const [date, setDate] = useState(toDateInputValue(request?.date)); const isEditing = Boolean(request); return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">{isEditing ? 'EDIT PENGAJUAN' : 'PENGAJUAN BARU'}</p><h2>{isEditing ? 'Edit pengajuan administrasi' : 'Buat pengajuan administrasi'}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><p className="modal-intro">Isi informasi singkat di bawah. Anda dapat melengkapinya nanti sebelum dikirim.</p><form onSubmit={(event) => { event.preventDefault(); onSubmit({ subject: subject || 'Pengajuan tanpa judul', kind, sequence: sequence ? Number(sequence) : undefined, number: number || undefined, requester, date: formatDisplayDate(date), status: request?.status ?? 'Menunggu persetujuan' }) }}><label>Jenis dokumen<div className="select-wrap"><select value={kind} onChange={(event) => setKind(event.target.value)}><option>Surat Keluar</option><option>Surat Keputusan</option><option>Surat Tugas</option></select><ChevronDown size={16} /></div></label><label>Nomor urut surat<input type="number" min="1" value={sequence} onChange={(event) => setSequence(event.target.value)} placeholder="Contoh: 19" /></label><label>Nomor surat<input value={number} onChange={(event) => setNumber(event.target.value)} placeholder="Contoh: SK/OUT/2024/019" /></label><label>Perihal pengajuan<input autoFocus value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Contoh: Undangan rapat koordinasi..." /></label><label>Nama pengaju<input value={requester} onChange={(event) => setRequester(event.target.value)} /></label><label>Tanggal pengajuan<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required={isEditing} /></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{isEditing ? 'Simpan perubahan' : 'Simpan pengajuan'} <ArrowUpRight size={16} /></button></div></form></div></div> }

export function AccessNotice({ onClose }) { return <div className="modal-backdrop access-notice-backdrop" onMouseDown={onClose}><div className="access-notice" onMouseDown={(event) => event.stopPropagation()}><div className="access-notice-icon"><LockKeyhole size={22} /></div><h2>Login diperlukan</h2><p>Menu ini hanya dapat diakses setelah Anda login. Silakan gunakan menu Login pada sidebar untuk masuk ke aplikasi.</p><button className="button button-primary" onClick={onClose}>Mengerti</button></div></div> }

export function LoginModal({ onClose, onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submitLogin = (event) => {
    event.preventDefault()
    const result = onLogin({ username, password })
    if (!result.success) setError(result.message)
  }

  return <div className="modal-backdrop login-backdrop" onMouseDown={onClose}><div className="login-card" onMouseDown={(event) => event.stopPropagation()}><button className="icon-button login-close" onClick={onClose}><X size={19} /></button><div className="login-brand"><img className="brand-mark" src="/ruang-monev.svg" alt="" /></div><p className="eyebrow login-eyebrow">RUANG MONEV</p><h2>Masuk ke ruang kerja</h2><p className="login-intro">Silakan login untuk mengakses menu pekerjaan dan data kantor.</p><form onSubmit={submitLogin}><label>Username<input autoFocus value={username} onChange={(event) => { setUsername(event.target.value); setError('') }} placeholder="Masukkan username" /></label><label>Password<input type="password" value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} placeholder="Masukkan password" /></label>{error && <div className="login-error"><AlertCircle size={15} />{error}</div>}<button className="button button-primary login-submit" type="submit">Masuk ke aplikasi <ArrowUpRight size={16} /></button></form><div className="demo-credential"><span>Akun demo</span><strong>admin</strong><small>password: monev2024</small></div></div></div>
}
