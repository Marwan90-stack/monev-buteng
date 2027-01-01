# Ruang Monev — BPS Kabupaten Buton Tengah

Ruang Monev membantu pegawai memantau pekerjaan rutin kantor, mulai dari
pengajuan surat dan penugasan petugas hingga realisasi anggaran dan
kelengkapan dokumen pertanggungjawaban (SPJ).

> **Versi demo.** Aplikasi React ini menggunakan data contoh dan belum
> terhubung ke FastAPI. Perubahan data akan hilang saat halaman dimuat
> ulang. Gunakan data uji, bukan data pegawai atau dokumen rahasia.

## Cara mengakses

Jika aplikasi sudah dijalankan oleh pengelola, buka alamat yang diberikan
pengelola di peramban. Halaman pertama yang tampil adalah **Ringkasan**.
Untuk menjalankan aplikasi di komputer sendiri, ikuti [panduan lokal](#menjalankan-aplikasi-secara-lokal).

## Login dan hak akses

| Pengguna | Akses |
| --- | --- |
| Pengunjung | Ringkasan dan Pusat Bantuan. Aksi cepat dinonaktifkan. |
| Administrator demo | Seluruh menu, termasuk Admin, serta aksi cepat dan fitur pengelolaan data yang tersedia. |

1. Pilih **Login** di bagian bawah menu samping. Jika muncul pesan saat membuka menu terkunci, tutup pesan lalu pilih **Login**.
2. Masukkan nama pengguna `admin` dan kata sandi `monev2024` khusus untuk demo.
3. Setelah login berhasil, Anda kembali ke **Ringkasan**. Pilih menu yang ingin digunakan.
4. Pilih **Keluar dari akun** setelah selesai, terutama pada komputer bersama.

Status login tersimpan di peramban dan tetap aktif setelah halaman dimuat
ulang. Setelah keluar, Anda perlu login kembali. Keluar dari akun tidak
menghapus data yang sedang ditampilkan di Ringkasan.

**Batas otorisasi:** pemeriksaan login hanya dilakukan di peramban.
Belum ada pemisahan hak akses antarpegawai atau pemeriksaan izin di server.
Sebelum digunakan untuk operasional kantor, terapkan autentikasi dan
otorisasi di backend untuk setiap permintaan data.

## Fungsi menu

| Menu | Kegunaan |
| --- | --- |
| Ringkasan | Lihat indikator pekerjaan, grafik bulanan, kalender penugasan, dan hal yang perlu ditindaklanjuti. |
| Aktivitas Pegawai | Catat pekerjaan harian, lokasi, target, realisasi, dan tautan bukti. Pantau aktivitas yang belum selesai atau belum memiliki bukti. |
| Administrasi Surat | Usulkan surat dan SK, lihat rekomendasi nomor, serta kelola referensi kode arsip. |
| Monitoring Kegiatan | Catat kegiatan rutin dan pantau progres berdasarkan target serta realisasi. Klik kartu status untuk membuka daftar tersaring. |
| Monitoring Petugas | Hubungkan petugas dengan kegiatan, lalu pantau tim, periode penugasan, progres, dan tenggat. |
| Penggunaan Anggaran | Kelola pagu per RO (Rincian Output), rekam belanja, dan lihat realisasi anggaran. |
| Monitoring SPJ | Pantau status, tenggat, dan lokasi dokumen SPJ per tahun. |
| Template Dokumen | Unduh contoh Excel atau kelola tautan template yang digunakan tim. |
| Admin | Lihat ringkasan modul dan pengaturannya. Pengelolaan data masih dilakukan di menu masing-masing. |
| Pusat Bantuan | Baca petunjuk penggunaan setiap menu. |

## Contoh penggunaan

1. Buka **Monitoring Kegiatan → Daftar kegiatan → Tambah kegiatan**. Isi rincian, target, dan realisasi, lalu simpan.
2. Buka **Monitoring Petugas → Kelola Petugas → Tambah petugas**. Pilih kegiatan tadi, isi data petugas dan periode penugasan, lalu simpan.
3. Kembali ke **Ringkasan**. Untuk penugasan berstatus **Berjalan**, sorot atau ketuk tanggal berwarna di kalender untuk melihat nama petugas dan kegiatannya.

Tanda bintang merah menandai isian wajib. Pada tabel, gunakan ikon pensil
untuk mengedit dan ikon tempat sampah untuk menghapus setelah konfirmasi.
Jika tersedia, gunakan filter sebelum memilih **Download Excel** untuk
mengunduh hasil yang sesuai dalam format `.xlsx`.

## Menjalankan aplikasi secara lokal

Siapkan Node.js 22.12 atau lebih baru dan npm. Buka terminal di folder
frontend yang berisi [package.json](./package.json), lalu jalankan:

```sh
npm ci
npm run dev
```

Buka alamat **Local** yang muncul di terminal, biasanya
[http://localhost:5173](http://localhost:5173). Alamat ini hanya berlaku
di komputer yang menjalankan aplikasi. Biarkan terminal terbuka selama
aplikasi digunakan. Tekan **Ctrl+C** untuk menghentikannya.

Backend dan basis data tidak diperlukan untuk mencoba versi demo.
