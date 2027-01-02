import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight, Bell, BriefcaseBusiness, CalendarDays, ChevronDown, ClipboardCheck,
  Clock3, Download, FileCheck2, FilePlus2, FileText, Handshake, LayoutDashboard, LogIn, LogOut,
  Menu, MoreHorizontal, Search, ShieldCheck, Sparkles, TrendingUp, Users, Wallet, Edit3, Trash2, Files,
  X, CircleHelp, CheckCircle2, AlertCircle, Plus, Filter, LockKeyhole, CalendarRange, Moon, Sun
} from 'lucide-react'
import './styles.css'
import { Dashboard } from './components/Dashboard.jsx'
import { activityProgress } from './components/activityProgress.js'
import { DocumentTemplates, sampleTemplates } from './components/DocumentTemplates.jsx'
import { StatCard } from './components/StatCard.jsx'
import { PanelHeading } from './components/PanelHeading.jsx'
import { QuickAction } from './components/QuickAction.jsx'
import { ActivityRow } from './components/ActivityRow.jsx'
import { Administration } from './components/Administration.jsx'
import { SortableHeader } from './components/SortableHeader.jsx'
import { StatusBadge } from './components/StatusBadge.jsx'
import { PageIntro } from './components/PageIntro.jsx'
import { PartnerMonitoring } from './components/PartnerMonitoring.jsx'
import { PartnerCard } from './components/PartnerCard.jsx'
import { PartnerManagementTable } from './components/PartnerManagementTable.jsx'
import { StatusFlagMenu } from './components/StatusFlagMenu.jsx'
import { PartnerModal } from './components/PartnerModal.jsx'
import { ActivityMonitoring } from './components/ActivityMonitoring.jsx'
import { ActivitySummary } from './components/ActivitySummary.jsx'
import { ActivityProgressRow } from './components/ActivityProgressRow.jsx'
import { ActivityTable } from './components/ActivityTable.jsx'
import { ActivityStatus } from './components/ActivityStatus.jsx'
import { ActivityModal } from './components/ActivityModal.jsx'
import { AdminPage } from './components/AdminPage.jsx'
import { AdminChecklist } from './components/AdminChecklist.jsx'
import { HelpPage } from './components/HelpPage.jsx'
import { HelpAction } from './components/HelpAction.jsx'
import { BudgetMonitoring } from './components/BudgetMonitoring.jsx'
import { BudgetRealizationByProgramRO } from './components/BudgetRealizationByProgramRO.jsx'
import { ROBudgetTable } from './components/ROBudgetTable.jsx'
import { ROBudgetModal } from './components/ROBudgetModal.jsx'
import { BudgetSummary } from './components/BudgetSummary.jsx'
import { ExpenseTable } from './components/ExpenseTable.jsx'
import { ExpenseModal } from './components/ExpenseModal.jsx'
import { BudgetLine } from './components/BudgetLine.jsx'
import { StaffActivity } from './components/StaffActivity.jsx'
import { initialStaffLogs as staffActivitySeed } from './components/all.jsx'
import { SpjMonitoring, createSampleSpj, countCurrentSpjFollowUp } from './components/SpjMonitoring.jsx'
import { TaskItem } from './components/TaskItem.jsx'
import { StaffRow } from './components/StaffRow.jsx'
import { StaffActivityModal } from './components/StaffActivityModal.jsx'
import { AccessNotice } from './components/AccessNotice.jsx'
import { LoginModal } from './components/LoginModal.jsx'

// TODO FastAPI: Gunakan id dan name dari profil GET /api/auth/me setelah login dan saat memulihkan sesi.
const demoUser = { id: 'admin', name: 'Marwan' }
const navItems = [
  { id: 'dashboard', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'pegawai', label: 'Aktivitas Pegawai', icon: Users },
  { id: 'administrasi', label: 'Administrasi Surat', icon: FileText, badge: '3' },
  { id: 'kegiatan', label: 'Monitoring Kegiatan', icon: CalendarRange },
  { id: 'mitra', label: 'Monitoring Petugas', icon: Handshake },
  { id: 'anggaran', label: 'Penggunaan Anggaran', icon: Wallet },
  { id: 'spj', label: 'Monitoring SPJ', icon: FileCheck2 },
  { id: 'templates', label: 'Template Dokumen', icon: Files },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
]

// Data dummy untuk aktivitas terbaru. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/dashboard/activities agar daftar aktivitas terbaru selalu menampilkan data terbaru dari server.
const recentActivities = [
  { type: 'surat', title: 'Pengajuan surat keluar baru', desc: 'Bagian Umum · B-01/81010/KP.650/2026', time: '12 menit lalu', tone: 'purple' },
  { type: 'mitra', title: 'Laporan mitra diperbarui', desc: 'PT Nusantara Data · Proyek Satu Data', time: '1 jam lalu', tone: 'orange' },
  { type: 'budget', title: 'Realisasi anggaran dicatat', desc: 'Kegiatan Rapat Koordinasi', time: '3 jam lalu', tone: 'green' },
  { type: 'staff', title: 'Dina menyelesaikan tugas', desc: 'Rekap evaluasi mingguan', time: 'Kemarin, 16:40', tone: 'blue' },
]

// Data dummy untuk pengajuan surat, mitra, belanja, dan kegiatan rutin. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/requests agar tabel selalu menampilkan data terbaru dari server.
const initialRequests = [
  { id: 'REQ-0001', sequence: 1, classification: 'B', archiveCode: 'KP.650', number: 'B-01/81010/KP.650/2026', subject: 'Undangan Rapat Koordinasi Triwulan IV', kind: 'Surat Keluar', requester: 'Budi Santoso', date: '2026-12-16', status: 'Menunggu persetujuan' },
  { id: 'REQ-0002', sequence: 88, number: 'SK/2024/088', subject: 'Penetapan Tim Pelaksana Kegiatan', kind: 'Surat Keputusan', requester: 'Siti Aminah', date: '2024-12-17', status: 'Disetujui' },
  { id: 'REQ-0003', sequence: 2, classification: 'B', archiveCode: 'KP.650', number: 'B-02/81010/KP.650/2026', subject: 'Perjalanan Dinas Monitoring Mitra', kind: 'Surat Tugas', requester: 'Rudi Hartono', date: '2026-12-18', status: 'Menunggu persetujuan' },
]

// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/partners agar tabel selalu menampilkan data terbaru dari server.
const allPartners = [
  { name: 'PT Nusantara Data', staffType: 'Mitra', project: 'Pengembangan Sistem Informasi', person: 'Andi Wijaya', team: 'Subbagian Umum', start: '02 Des 2026', target: 100, actual: 78, status: 'Berjalan', due: '28 Des 2026', color: 'teal' },
  { name: 'CV Bina Karya', staffType: 'Mitra', project: 'Pemeliharaan Infrastruktur', person: 'Maya Putri', team: 'Fungsi Statistik Produksi', start: '18 Okt 2026', target: 100, actual: 54, status: 'Berjalan', due: '14 Des 2026', color: 'violet' },
  { name: 'PT Solusi Mandiri', staffType: 'Mitra', project: 'Konsultansi Evaluasi', person: 'Fajar Nugroho', team: 'Fungsi Statistik Distribusi', start: '01 Des 2026', target: 100, actual: 100, status: 'Selesai', due: '20 Des 2026', color: 'blue' },
  { name: 'CV Arunika Jaya', staffType: 'Mitra', project: 'Penyediaan Alat Tulis Kantor', person: 'Nadia Safitri', team: 'Fungi Statistik Sosial', start: '12 Nov 2026', target: 100, actual: 35, status: 'Berjalan', due: '24 Des 2026', color: 'orange' },
  { name: 'PT Karya Utama', staffType: 'Mitra', project: 'Jasa Konsultansi Perencanaan', person: 'Rizky Pratama', team: 'Fungsi IPDS', start: '06 Jan 2026', target: 100, actual: 0, status: 'Belum Mulai', due: '10 Feb 2026', color: 'blue' },
]


// Data dummy untuk belanja dan pagu RO. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/expenses agar tabel selalu menampilkan data terbaru dari server.
const initialExpenses = [
  { id: 'BLJ/2024/041', date: '18 Des 2024', description: 'Pengadaan ATK rapat koordinasi', ro: 'RO.001', account: '521211', sourceFund: 'LS', paymentMethod: 'CMS', vendor: 'CV Arunika Jaya', amount: 12500000 },
  { id: 'BLJ/2024/040', date: '16 Des 2024', description: 'Perjalanan dinas monitoring mitra', ro: 'RO.002', account: '524111', sourceFund: 'UP', paymentMethod: 'Tunai', vendor: 'Rudi Hartono', amount: 8400000 },
  { id: 'BLJ/2024/039', date: '12 Des 2024', description: 'Konsumsi rapat evaluasi bulanan', ro: 'RO.003', account: '521219', sourceFund: 'TUP', paymentMethod: 'KKP', vendor: 'PT Sajian Nusantara', amount: 6750000 },
]

const initialROBudgets = [
  { id: 'RO-001', code: 'RO.001', program: 'Program Dukungan Manajemen', name: 'Layanan administrasi perkantoran', amount: 650000000 },
  { id: 'RO-002', code: 'RO.002', program: 'Program Penyediaan dan Pelayanan Informasi Statistik', name: 'Penyediaan data dan informasi statistik', amount: 600000000 },
  { id: 'RO-003', code: 'RO.003', program: 'Program Dukungan Manajemen', name: 'Dukungan operasional kegiatan kantor', amount: 570000000 },
]

// Data dummy untuk kegiatan rutin. Data ini hanya untuk demo dan akan diganti dengan API FastAPI saat backend siap.
// TODO API FastAPI: Ganti data lokal ini dengan GET /api/administrasi/activities agar tabel selalu menampilkan data terbaru dari server.
const initialActivities = [
  { id: 'KGT/2024/021', name: 'Rapat Koordinasi Evaluasi Triwulan IV', frequency: 'Triwulanan', start: '18 Des 2026', end: '20 Des 2026', owner: 'Subbagian Umum', target: 100, actual: 65 },
  { id: 'KGT/2024/020', name: 'Monitoring dan Evaluasi Mitra', frequency: 'Bulanan', start: '10 Des 2026', end: '28 Des 2026', owner: 'Subbagian Umum', target: 100, actual: 42 },
  { id: 'KGT/2024/019', name: 'Penyusunan Laporan Tahunan', frequency: 'Tahunan', start: '02 Des 2026', end: '15 Des 2026', owner: 'Fungsi Statistik Sosial', target: 100, actual: 100 },
  { id: 'KGT/2025/001', name: 'Penyusunan Rencana Kerja 2025', frequency: 'Tahunan', start: '06 Jan 2026', end: '20 Jan 2026', owner: 'Fungsi IPDS', target: 100, actual: 0 },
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


function App() {
  // TODO FastAPI: Muat daftar dari GET /api/templates setelah login.
  const [templates, setTemplates] = useState(sampleTemplates)
  const [partnerList, setPartnerList] = useState(allPartners)
  const [expenses, setExpenses] = useState(initialExpenses)
  const [roBudgets, setRoBudgets] = useState(initialROBudgets)
  const [activePage, setActivePage] = useState('dashboard')
  // TODO FastAPI: Muat data SPJ melalui GET /api/spj setelah login.
  const [spjRows, setSpjRows] = useState(createSampleSpj)
  const [staffLogs, setStaffLogs] = useState(staffActivitySeed)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickStart, setQuickStart] = useState(false)
  // TODO FastAPI: Muat daftar klasifikasi melalui GET /api/administrasi/references.
  const [references, setReferences] = useState([
    { id: 'REF-0001', code: 'KP.650', security: 'Biasa', name: 'Contoh klasifikasi KP.650' },
  ])
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('ruang-monev-theme') === 'dark')
  // TODO API FastAPI: Ganti pemulihan status lokal ini dengan pemeriksaan access token melalui GET /api/auth/me.
  const [currentUser, setCurrentUser] = useState(() =>
    localStorage.getItem('ruang-monev-authenticated') === 'true' ? demoUser : null)
  const isAuthenticated = Boolean(currentUser)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showAccessNotice, setShowAccessNotice] = useState(false)
  const [pendingPage, setPendingPage] = useState(null)
  const [toast, setToast] = useState('')
  const [requests, setRequests] = useState(initialRequests)
  // TODO API FastAPI: Ganti state lokal ini dengan GET /api/kegiatan agar pilihan proyek selalu berasal dari data kegiatan terbaru.
  const [activityRows, setActivities] = useState(initialActivities)
  const activities = activityRows.map(row => ({
    ...row, ...activityProgress(row.target, row.actual, row.started),
  }))

  // TODO API FastAPI: Ganti data lokal dengan fetch('/api/dashboard/summary') saat backend siap.
  // TODO API FastAPI: Panggil fungsi ini ketika halaman dibuka untuk mengambil ringkasan terbaru.
  const refreshDashboardData = () => setToast('Data ringkasan diperbarui (mode demo)')

  const openNewRequestModal = () => {
    if (!isAuthenticated) return
    setQuickStart(true)
    setSearchTerm('')
    setActivePage('administrasi')
  }

  const handleNavigate = (pageId) => {
    if (pageId === 'dashboard' || pageId === 'help' || isAuthenticated) {
      setActivePage(pageId)
      setQuickStart(false)
      setSearchTerm('')
      setSidebarOpen(false)
      return
    }
    setShowAccessNotice(true)
    setSidebarOpen(false)
  }

  // TODO API FastAPI: Ganti validasi lokal ini dengan POST /api/auth/login dan simpan access token secara aman.
  // TODO API FastAPI: Setelah berhasil login, ambil profil pengguna dari GET /api/auth/me untuk menampilkan nama dan peran.
  const handleLogin = ({ username, password }) => {
    if (username !== demoUser.id || password !== 'monev2024') return { success: false, message: 'Username atau password belum benar.' }
    setCurrentUser(demoUser)
    localStorage.setItem('ruang-monev-authenticated', 'true')
    setActivePage('dashboard')
    setPendingPage(null)
    setShowLoginModal(false)
    setToast('Login berhasil. Selamat datang kembali!')
    return { success: true }
  }

  const handleLogout = () => {
    // TODO API FastAPI: Panggil POST /api/auth/logout dan hapus access token saat backend autentikasi sudah tersedia.
    setCurrentUser(null)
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
          <img className="brand-mark" src="/ruang-monev.svg" alt="" />
          <div><strong>ruang<span>monev</span></strong><small>BPS Kabupaten Buton Tengah</small></div>
          <button className="icon-button mobile-close" onClick={() => setSidebarOpen(false)}><X size={19} /></button>
        </div>
        <div className="workspace-label">WORKSPACE BPS BUTENG</div>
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
          <div className="profile-card"><div className="avatar avatar-small">M</div><div><strong>{currentUser?.name ?? 'Pengunjung'}</strong><small>{isAuthenticated ? 'Administrator' : 'Belum login'}</small></div><MoreHorizontal size={18} /></div>
          {isAuthenticated && <button className="logout-button" onClick={handleLogout}><LogOut size={16} /><span>Keluar dari akun</span></button>}
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumb"><span>Ruang Monev</span><b>/</b><strong>{currentPageTitle}</strong></div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={17} /><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)}
              placeholder={activePage === 'templates' ? 'Cari kategori atau dokumen...' : 'Cari surat atau klasifikasi...'}
              aria-label={activePage === 'templates' ? 'Cari kategori atau nama dokumen' : 'Cari surat atau klasifikasi'} /></div>
            <button className="icon-button theme-toggle" onClick={toggleTheme} title={isDarkMode ? 'Gunakan mode terang' : 'Gunakan mode gelap'} aria-label={isDarkMode ? 'Gunakan mode terang' : 'Gunakan mode gelap'}>{isDarkMode ? <Sun size={19} /> : <Moon size={19} />}</button>
            <div className="notification-wrap">
              <button className="icon-button notification-button" onClick={() => setShowNotifications(!showNotifications)}><Bell size={19} /><i /></button>
              {showNotifications && <div className="notification-popover"><strong>Notifikasi</strong><p>3 pengajuan membutuhkan persetujuan Anda.</p><button onClick={() => setShowNotifications(false)}>Tandai sudah dibaca</button></div>}
            </div>
            <div className="profile-trigger-wrap"><button className="profile-trigger" onClick={() => setShowProfile((current) => !current)} aria-label="Tampilkan profil pengguna" aria-expanded={showProfile}><div className="top-avatar avatar">M</div><ChevronDown size={15} className="chevron" /></button>{showProfile && <div className="profile-popover"><div className="profile-popover-head"><div className="avatar">M</div><div><strong>{currentUser?.name ?? 'Pengunjung'}</strong><span>{isAuthenticated ? 'Administrator' : 'Belum login'}</span></div></div><div className="profile-details"><div><small>Nama</small><strong>{currentUser?.name ?? 'Pengunjung'}</strong></div><div><small>Jabatan</small><strong>{isAuthenticated ? 'Administrator' : 'Belum tersedia'}</strong></div><div><small>Role</small><strong>{isAuthenticated ? 'Administrator' : 'Pengunjung'}</strong></div></div></div>}</div>
          </div>
        </header>

        {activePage === 'dashboard' && <Dashboard
          routineActivities={activities} staffLogs={staffLogs} partnerList={partnerList}
          expenses={expenses} roBudgets={roBudgets} spjFollowUpCount={countCurrentSpjFollowUp(spjRows)}
          activities={recentActivities} onNew={openNewRequestModal} onNavigate={handleNavigate}
          isAuthenticated={isAuthenticated} onRefresh={refreshDashboardData} />}
        {activePage === 'administrasi' && <Administration requests={requests} setRequests={setRequests}
          references={references} setReferences={setReferences} searchTerm={searchTerm}
          clearSearch={() => setSearchTerm('')} quickStart={quickStart} notify={setToast} />}
        {activePage === 'mitra' && <PartnerMonitoring activities={activities} partnerList={partnerList} setPartnerList={setPartnerList} />}
        {activePage === 'kegiatan' && <ActivityMonitoring activities={activities} onActivitiesChange={setActivities} />}
        {activePage === 'anggaran' && <BudgetMonitoring expenses={expenses} setExpenses={setExpenses}
          roBudgets={roBudgets} setRoBudgets={setRoBudgets} />}
        {activePage === 'pegawai' && <StaffActivity staffLogs={staffLogs} setStaffLogs={setStaffLogs} />}
        {activePage === 'spj' && currentUser && <SpjMonitoring currentUser={currentUser} rows={spjRows} setRows={setSpjRows} roBudgets={roBudgets} />}
        {activePage === 'templates' && currentUser && <DocumentTemplates currentUser={currentUser} rows={templates} setRows={setTemplates}
          searchTerm={searchTerm} setSearchTerm={setSearchTerm} notify={setToast} />}
        {activePage === 'admin' && <AdminPage onNavigate={handleNavigate} />}
        {activePage === 'help' && <HelpPage />}
        <footer className="app-footer">Dikembangkan oleh Marwan dengan ☕️ | Copyright © {new Date().getFullYear()}</footer>
      </main>

      {showLoginModal && <LoginModal onClose={() => { setShowLoginModal(false); setPendingPage(null) }} onLogin={handleLogin} />}
      {showAccessNotice && <AccessNotice onClose={() => setShowAccessNotice(false)} />}
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
