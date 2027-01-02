import {
  ArrowUpRight, CalendarRange, CircleHelp, Download, Edit3, FileCheck2, FileText, Filter,
  Handshake, LayoutDashboard, LogIn, LogOut, Moon, Plus, Search, ShieldCheck, Trash2, Users, Wallet,
} from 'lucide-react'
import { HelpAction } from './HelpAction.jsx'
import { PageIntro } from './PageIntro.jsx'
import { letterTypes, sections } from './letterFields.js'

const guides = [
  {
    title: 'Ringkasan', icon: LayoutDashboard, tone: 'teal', access: 'Semua pengguna',
    purpose: 'Lihat gambaran pekerjaan kantor, anggaran, aktivitas terbaru, dan pekerjaan yang perlu perhatian.',
    steps: [
      [Search, 'Baca grafik', 'Pilih tahun dan sorot batang grafik untuk melihat jumlah kegiatan per status. Setiap kegiatan dihitung sekali pada bulan akhir periodenya.'],
      [CalendarRange, 'Kalender penugasan', 'Sorot atau ketuk tanggal berwarna untuk melihat nama petugas berstatus Berjalan dari tanggal mulai hingga tenggat. Gunakan panah untuk berpindah bulan dan Hari ini untuk kembali ke bulan berjalan.'],
      [ArrowUpRight, 'Gunakan Aksi cepat', 'Setelah login, pilih Ajukan nomor surat untuk membuka form surat. Dua pintasan lainnya membuka Aktivitas Pegawai dan Penggunaan Anggaran.'],
      [Edit3, 'Ubah atau hapus data', 'Buka tabel di menu asal. Kartu Ringkasan hanya menampilkan informasi.'],
    ],
  },
  {
    title: 'Aktivitas Pegawai', icon: Users, tone: 'blue',
    purpose: 'Ringkasan hari ini menghitung setiap pegawai satu kali. Tidak ada catatan adalah jumlah pegawai terdaftar dikurangi pegawai di kantor dan yang bertugas di luar.',
    steps: [
      [Plus, 'Catat aktivitas', 'Pilih pegawai dan tanggal. Isi aktivitas, sasaran, target dan realisasi dalam angka, satuan, jabatan, tim, serta lokasi. Tambahkan link bukti jika tersedia.'],
      [Edit3, 'Edit atau hapus', 'Buka Aktivitas hari ini atau Semua aktivitas. Di kolom Aksi, pilih pensil untuk mengubah catatan atau tempat sampah untuk menghapusnya.'],
      [Users, 'Mengapa lokasi terkunci?', 'Semua aktivitas satu pegawai pada tanggal yang sama harus memakai lokasi yang sama. Form mengikuti catatan lain pada hari tersebut.'],
      [Filter, 'Cari dan unduh', 'Di Semua aktivitas, pilih tanggal, bulan, triwulan, nama pegawai, atau tim. Pilih Download Excel untuk menyimpan hasilnya.'],
    ],
  },
  {
    title: 'Administrasi Surat', icon: FileText, tone: 'blue',
    purpose: 'Klik kartu di Ringkasan untuk melihat usulan berdasarkan jenisnya. ID dibuat otomatis dan berbeda dari nomor urut serta nomor surat.',
    steps: [
      [Plus, sections.letters.title, `Pilih ${sections.letters.add}, lalu pilih jenis surat (${letterTypes.join(', ')}). Pilih klasifikasi T (Tertutup) atau B (Biasa) dan kode arsip dari tab Referensi. Periksa nomor urut, isi nomor surat, tanggal, perihal, dan nama pengusul.`],
      [FileCheck2, sections.decisions.title, 'Pilih Usul SK. Periksa nomor urut, lalu isi tanggal surat, nomor surat, perihal, dan nama pengusul. Contoh nomor SK adalah 1/TAHUN 2026.'],
      [Edit3, 'Link lokasi surat', 'Usulan surat dan SK bisa disimpan tanpa link. Setelah dokumen selesai, pilih Edit, tempel tautan, lalu simpan perubahan. Klik Buka surat untuk melihat dokumen.'],
      [Search, 'Referensi', 'Pilih Tambah Referensi untuk mencatat kode, klasifikasi keamanan, dan nama klasifikasi. Cari berdasarkan kode, nama, atau tingkat keamanan.'],
      [Edit3, 'Cari, ubah, atau hapus', 'Saring usulan menurut bulan, nomor, perihal, atau pengusul. Usulan Surat juga bisa disaring menurut jenis. Ketiga tabel menyediakan Edit, Hapus, dan Download Excel.'],
    ],
  },
  {
    title: 'Monitoring Kegiatan', icon: CalendarRange, tone: 'violet',
    purpose: 'Pantau kegiatan rutin, progres, dan jumlah kegiatan yang belum mulai, berjalan, atau selesai. Nama kegiatan juga menjadi pilihan saat menambah petugas.',
    steps: [
      [Plus, 'Tambah kegiatan', 'Isi rincian kegiatan, target lebih dari nol, dan realisasi minimal nol. Progres dihitung dari realisasi dibagi target, maksimal 100%.'],
      [Edit3, 'Perbarui data atau status', 'Pada progres 0%, pilih Belum Mulai atau Berjalan di form atau Flag Status. Di atas 0% dan di bawah 100%, status otomatis Berjalan. Pada 100%, status Selesai. Flag Belum Mulai mengatur realisasi ke nol dan Selesai menyamakannya dengan target.'],
      [Filter, 'Cari dan unduh', 'Pilih penanggung jawab, status kegiatan, atau keduanya. Download Excel mengikuti hasil filter. Untuk melihat seluruh daftar, pilih Semua penanggung jawab dan Semua pada filter status.'],
      [Trash2, 'Hapus kegiatan', 'Klik tempat sampah pada baris kegiatan, periksa nama yang muncul, lalu konfirmasi.'],
    ],
  },
  {
    title: 'Monitoring Petugas', icon: Handshake, tone: 'orange',
    purpose: 'Sedang bertugas menampilkan petugas berstatus Berjalan. Kelola Petugas memuat semua penugasan.',
    steps: [
      [Plus, 'Tambah petugas', 'Di Kelola Petugas, pilih Tambah petugas. Isi nama, pilih Pegawai Organik atau Mitra, lalu lengkapi kegiatan, penanggung jawab, tim, target, realisasi, tanggal mulai, tenggat, dan status. Jika kegiatan belum ada, tambahkan di Monitoring Kegiatan.'],
      [Edit3, 'Perbarui progres', 'Klik pensil untuk mengubah target atau realisasi. Progres dihitung dari realisasi dibagi target × 100%. Misalnya, 60 dari 80 berarti 75%.'],
      [Filter, 'Ubah status dan cari data', 'Flag Selesai menyamakan realisasi dengan target. Belum Mulai mengubahnya menjadi nol. Gabungkan filter kegiatan dan status sebelum memilih Download Excel.'],
      [Trash2, 'Hapus penugasan', 'Pilih tempat sampah di kolom Aksi, periksa nama petugas, lalu konfirmasi.'],
    ],
  },
  {
    title: 'Penggunaan Anggaran', icon: Wallet, tone: 'teal',
    purpose: 'Ringkasan anggaran menampilkan total pagu dan realisasi menurut kategori, program, rincian output (RO), sumber dana, dan metode pembayaran.',
    steps: [
      [Plus, 'Catat pagu per RO', 'Buka Pagu per RO dan pilih Tambah data. Masukkan kode RO, program, nama RO, dan total pagu dalam rupiah.'],
      [Wallet, 'Rekam belanja baru', 'Di Daftar belanja, pilih Rekam belanja baru. Isi tanggal, uraian, RO, kode akun, pelaksana atau vendor, dan nilai. Program otomatis mengikuti Pagu per RO dan kategori mengikuti kode akun.'],
      [Filter, 'Bedakan sumber dana dan metode', 'Pilih UP, TUP, LS, atau LS Bendahara sebagai sumber dana. Pilih Tunai, KKP, atau CMS sebagai metode pembayaran.'],
      [Download, 'Cari dan unduh belanja', 'Saring berdasarkan tanggal, uraian, kategori, atau pelaksana. Total mengikuti hasil filter. Download Excel menyimpan semua halaman sesuai filter dan urutan tabel. Pilih Reset filter untuk melihat seluruh belanja.'],
      [Edit3, 'Edit atau hapus', 'Gunakan kolom Aksi di Daftar belanja atau Pagu per RO. Setelah menyimpan atau menghapus, periksa kembali total di atas tabel.'],
    ],
  },
  {
    title: 'Monitoring SPJ', icon: FileCheck2, tone: 'blue',
    purpose: 'Pilih Tahun SPJ untuk melihat jumlah dokumen pertanggungjawaban per status. Ringkasan menampilkan SPJ berjalan serta SPJ yang belum mulai dan sudah jatuh tempo.',
    steps: [
      [Plus, 'Tambah SPJ', 'Di Daftar SPJ pilih Tambah SPJ. Pilih RO dari Pagu per RO, lalu isi kategori, akun, deskripsi, tanggal SPJ, tenggat, link lokasi, dan status. Tahun mengikuti tanggal SPJ. ID Pengusul otomatis mengikuti pengguna yang terakhir menyimpan data atau mengubah status.'],
      [Edit3, 'Perbarui atau hapus', 'Ubah Flag Status langsung di tabel. Untuk rincian lain pilih pensil. Gunakan tempat sampah untuk menghapus setelah memeriksa ID dan deskripsi.'],
      [Download, 'Cari dan unduh', 'Gabungkan filter kategori, bulan, tim, dan status. Download Excel mengikuti hasilnya. Reset filter menampilkan seluruh data tahun terpilih.'],
    ],
  },
  {
    title: 'Template Dokumen', icon: FileText, tone: 'teal',
    purpose: 'Temukan dan unduh format dokumen kerja. Template contoh bukan formulir resmi kantor.',
    steps: [
      [Download, 'Cari dan unduh', 'Ketik kategori atau nama dokumen di pencarian atas. Pilih Unduh contoh untuk Excel atau Buka template untuk mengakses tautan yang disediakan.'],
      [Plus, 'Tambah template', 'Isi kategori, nama dokumen, dan link yang dapat diakses tim. Nama dan ID pengusul mengikuti akun yang login dan tidak berubah saat template diedit.'],
      [Edit3, 'Edit atau hapus', 'Pilih pensil untuk mengganti informasi atau link. Tombol tempat sampah menghapus entri dari daftar, bukan file aslinya.'],
    ],
  },
  {
    title: 'Admin', icon: ShieldCheck, tone: 'violet', access: 'Akun admin setelah login',
    purpose: 'Tinjau pengaturan pegawai, kegiatan rutin, petugas, surat, anggaran, dan aktivitas pegawai.',
    steps: [
      [Search, 'Pilih modul', 'Pilih salah satu modul untuk melihat informasi dan daftar pengaturannya. Lihat panduan membuka Pusat Bantuan.'],
      [Edit3, 'Pengelolaan data', 'Tombol Tambah data di Admin belum aktif. Gunakan menu masing-masing untuk menambah, mengedit, atau menghapus catatan. Daftar pegawai masih berupa data contoh.'],
    ],
  },
  {
    title: 'Login dan tampilan', icon: LogIn, tone: 'orange', access: 'Semua pengguna',
    purpose: 'Ringkasan dan Pusat Bantuan dapat dibuka tanpa login. Jika muncul pemberitahuan akses, tutup pesan lalu pilih Login di sidebar.',
    steps: [
      [LogIn, 'Masuk', 'Isi username dan password, lalu pilih Masuk ke aplikasi. Anda akan kembali ke Ringkasan. Sesi tetap aktif saat halaman dimuat ulang.'],
      [Moon, 'Profil dan tema', 'Klik panah di samping avatar untuk melihat nama, jabatan, dan peran. Gunakan ikon bulan atau matahari di bagian atas untuk mengganti tema seluruh halaman.'],
      [LogOut, 'Keluar', 'Pilih Keluar dari akun di bagian bawah sidebar. Anda perlu login kembali untuk membuka menu kerja.'],
    ],
  },
]

export function HelpPage() {
  return <div className="page-wrap">
    <PageIntro eyebrow="PANDUAN APLIKASI" title="Pusat Bantuan"
      description="Temukan panduan sesuai nama menu di sidebar." />
    <div className="help-intro">
      <div className="help-intro-icon"><CircleHelp size={21} /></div>
      <div>
        <strong>Data masih bersifat sementara</strong>
        <p>Perubahan dapat hilang saat berpindah menu atau memuat ulang halaman. Jika tersedia, gunakan Download Excel untuk menyimpan seluruh hasil filter dari semua halaman dalam file .xlsx.</p>
        <p>Klik judul kolom berikon panah untuk mengurutkan data. Klik lagi untuk membalik urutan. Gunakan Sebelumnya dan Berikutnya untuk berpindah halaman.</p>
        <p>Di kolom Aksi, pilih pensil lalu simpan perubahan. Untuk menghapus, pilih tempat sampah dan konfirmasi setelah memeriksa data.</p>
      </div>
    </div>
    <div className="help-grid">
      {guides.map(({ title, icon: Icon, tone, access, purpose, steps }) =>
        <article className="panel help-card" key={title}>
          <div className="help-card-head">
            <div className={`help-icon ${tone}`}><Icon size={18} /></div>
            <div>
              <h2>{title}</h2>
              <span className="access-badge"><ShieldCheck size={12} />{access ?? 'Pengguna yang sudah login'}</span>
            </div>
          </div>
          <p className="help-function">{purpose}</p>
          <div className="help-actions">
            {steps.map(([icon, label, text]) => <HelpAction key={label} title={label} text={text} icon={icon} />)}
          </div>
        </article>
      )}
    </div>
  </div>
}
