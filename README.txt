Portfolio Hasanuddin Salim
Buka index.html di browser.

Yang bisa Anda ganti:
- assets/foto-profil.webp : foto profil
- assets/cv-hasanuddin-salim.pdf : CV yang diunduh pengunjung
- assets/thumb-*.webp (kartu galeri) dan assets/full-*.webp (tampilan penuh di lightbox): tangkapan layar proyek. Untuk menggantinya, timpa file dengan nama yang sama.
- script.js, bagian items : daftar proyek dan tautan demo
- script.js, bagian certificates : daftar sertifikat. Tambahkan HANYA sertifikat asli yang menyebut penerbitnya.
- Nomor WhatsApp : cari 6285213750235 di index.html dan script.js

WAJIB setelah website di-upload ke hosting:
1. Di index.html, ganti semua "DOMAIN-ANDA" dengan alamat website Anda (contoh: https://namaanda.netlify.app). Ini membuat pratinjau saat tautan dibagikan (og:image, twitter:image) tampil benar.
2. Aktifkan (hapus tanda komentar) baris canonical dan og:url di index.html, juga dengan alamat yang benar.
3. Baca ulang privasi.html dan pastikan isinya masih sesuai keadaan Anda. Isinya bukan nasihat hukum.

Perubahan pada versi ini (agar lebih resmi):
- Pemutar musik YouTube, karakter band, maskot, layar loader, efek mengetik, dan pemilih warna aksen dihapus.
- Font Outfit kini disajikan dari folder assets/fonts (tanpa Google Fonts). Lisensi: assets/fonts/OFL.txt.
- Estimator tidak lagi menampilkan harga. Tombolnya menjadi "Minta Penawaran".
- Daftar sertifikat hanya berisi dokumen yang benar-benar sertifikat.
- Teks keahlian memakai kata "pelajari dan gunakan"; chip tanpa bukti proyek dihapus (UI/UX Wireframing, Web Accessibility). Tambahkan kembali jika sudah ada buktinya di proyek atau repositori.
- Bagian Testimoni dan Catatan yang kosong dihapus. Jika nanti ada testimoni ASLI (dengan izin pemberi), tambahkan sebagai bagian baru.
- Opsional: tambahkan tautan profil yang bisa diverifikasi (LinkedIn atau halaman profil kampus) di bagian Kontak.

Catatan tambahan:
- Kartu galeri "Praktikum Pemrograman & Kegiatan Kampus" dihapus karena folder fotonya kosong. Tambahkan lagi di script.js (items) setelah foto asli dimasukkan ke assets/dokumentasi/praktikum-web/.
- Foto seminar memuat wajah peserta lain. Sebaiknya minta izin mereka, atau buramkan wajahnya, sebelum website dipublikasikan.
- Formulir kontak kini memakai kotak persetujuan dan punya tombol kirim lewat WhatsApp atau Email (tujuan email: leidonghasansalim@gmail.com, ubah di script.js bagian sendForm).
- Kartu proyek menampilkan periode "Semester III, 2026". Untuk menampilkan tombol "Lihat Kode di GitHub", hapus tanda // pada baris "repo:" di tiap proyek (script.js, bagian items) dan isi alamat repositori yang benar.
- tentang-website.html berisi catatan perubahan. Tambahkan entri baru di sana setiap kali website diperbarui.

Keamanan & aksesibilitas (versi ini):
- File _headers berisi Content-Security-Policy dan header keamanan lain. File ini otomatis dibaca oleh Netlify. Di hosting lain, file ini diabaikan: minta penyedia hosting menambahkan header yang sama.
- CSP sengaja TIDAK ditaruh di dalam HTML agar website tetap bisa dibuka dengan klik ganda dari komputer. Jika hosting Anda tidak mendukung header, Anda bisa menambahkan tag <meta http-equiv="Content-Security-Policy" content="..."> dengan isi yang sama dengan _headers (tanpa bagian frame-ancestors), tetapi jangan dipakai saat mengetes lewat file lokal.
- CSP mengizinkan iframe demo hanya dari freshmart-1.netlify.app, looknovel.netlify.app, dan troisco.netlify.app. Jika alamat demo berubah atau ada proyek baru, tambahkan alamatnya pada frame-src di _headers.
- Setelah di-upload, tes dengan membuka: pratinjau CV, sertifikat PDF, lightbox proyek + tombol demo, dan ganti bahasa/tema. Buka Console browser (F12): tidak boleh ada tulisan "Refused to ...". Jika ada, kirimkan pesannya.
- File .well-known/security.txt berlaku sampai 15 Desember 2027. Perbarui tanggal Expires sebelum itu.
- Keyboard: Tab/Shift+Tab, Escape (tutup jendela/menu), panah kiri/kanan (pratinjau proyek).

Fitur tambahan (verifikasi, studi kasus, testimoni):
- Verifikasi Identitas (bagian Kontak): daftar kanal resmi ada di script.js, bagian verifyLinks. Tambahkan LinkedIn atau profil kampus dengan menghapus tanda // pada barisnya dan mengisi alamat yang benar. Kode QR muncul otomatis, berisi alamat website, setelah website dibuka lewat http/https (tidak muncul saat dibuka dari file lokal).
- Studi kasus mendalam: tambahkan objek "study" pada proyek di script.js (format contoh ada di atas "const items"): keputusan desain, kendala & solusi, dan gambar sebelum/sesudah. Bagian yang kosong tidak ditampilkan. Isi hanya dengan keterangan yang benar.
- Testimoni: isi daftar "testimonials" di script.js dengan testimoni ASLI. Hanya entri dengan consent: true yang tampil, dan consent: true hanya boleh diisi jika pemberi testimoni sudah mengizinkan secara tertulis (simpan buktinya). Selama daftar kosong, bagian Testimoni tidak muncul.
- Pustaka QR (assets/vendor) berlisensi MIT, lisensinya disertakan.

Pembaruan tampilan (responsif mobile & desktop):
- Hero di HP: foto bulat dengan cincin aksen, teks rata tengah, tombol utama selebar layar.
- Animasi muncul halus saat scroll (otomatis nonaktif jika perangkat memakai "kurangi gerakan").
- Navigasi bawah di layar <= 860px (Home, About, Services, Gallery, Contact) yang mengikuti section aktif.
- Header kaca (blur) yang mengecil saat di-scroll.
- Galeri: desktop (>= 1024px) kartu unggulan lebar + 3 kolom; tablet 2 kolom; HP carousel geser dengan titik indikator.

Pembaruan tampilan tahap 2:
- Breakpoint baru: tablet portrait (700-860px) kartu 2 kolom, proses kerja 2/4 kolom, desktop lebar >= 1280px dan >= 1680px, HP sangat kecil <= 360px, dan HP landscape (hero 2 kolom, navigasi bawah ringkas, area aman notch).
- Latar hero: tiga blob gradien yang bergeser pelan (mati otomatis jika perangkat memakai "kurangi gerakan").
- Skeleton (kilau) pada kartu galeri sampai gambar selesai dimuat; foto profil hero di-preload agar tampil lebih cepat.

Pembaruan tampilan tahap 3:
- Tombol kembali ke atas memiliki cincin progres yang terisi sesuai posisi scroll.
- Ganti tema terang/gelap kini berupa lingkaran yang melebar dari tombol tema (View Transitions API). Peramban yang belum mendukung, atau perangkat dengan "kurangi gerakan", berganti tema langsung tanpa animasi.

Pembersihan tahap 4 (penghapusan):
- Dihapus: sisa CSS pemutar musik dan karakter band, sisa efek foto profil karakter, kelas sertifikat dan PDF yang tidak terpakai (sekitar 4 KB).
- Dihapus: tombol email mengambang (email tetap bisa disalin lewat tombol "Salin Email" di hero dan bagian Kontak).
- Dihapus: efek sentuhan percikan bintang dan gelembung di HP (riak air dan tekan-tahan tetap ada).
- Dihapus: menu burger. Di layar <= 860px navigasi memakai bar bawah; di desktop tetap tautan di header.

Pembaruan tahap 5:
- Statistik angka berhitung diganti deretan teknologi statis (HTML5, CSS3, JavaScript, Git & GitHub, Responsive Design, APK Builder). "APK Builder (Android)" juga ditambahkan ke daftar Keahlian & Teknologi di bagian Tentang.
- Bar progres tipis di atas layar dihapus; penunjuk scroll tinggal cincin progres pada tombol kembali ke atas.

Pembaruan tahap 6 (pemeriksaan responsif & pembersihan):
- Diuji di 12 ukuran layar (320px sampai 1920px, termasuk tablet dan HP landscape): tidak ada layar yang bergeser ke samping.
- Perbaikan bug: setelah ganti bahasa ke English lalu kembali ke Indonesia, bagian Sertifikat dan Estimator tetap berbahasa Inggris. Kunci teksnya kini berada di dalam i18n.id (script.js).
- Bagian Layanan: urutan kini kartu layanan, estimator, lalu Proses Kerja (sebelumnya estimator di atas sehingga layanan terdorong jauh ke bawah di HP).
- Tablet dan HP (<= 960px): formulir kontak dan estimator satu kolom.
- HP (<= 860px): footer diberi ruang bawah agar tautan Kebijakan Privasi dan lainnya tidak tertutup tombol panah dan WhatsApp.
- Area sentuh tautan footer, verifikasi, dan syarat minimal 44px; teks kecil dinaikkan ke minimal 12px (label navigasi bawah 11px).
- Kartu sertifikat dibatasi lebarnya di desktop. Tinggi layar memakai 100dvh agar pas di browser HP.
- Dihapus: sisa CSS .note-card yang tidak dipakai, serta komentar catatan lama di script.js.
- Catatan: daftar teknologi (bagian Tentang) dan chip Keahlian & Teknologi masih memuat item yang sama (HTML, CSS, JavaScript, Git, APK Builder). Jika ingin lebih ringkas, hapus salah satunya.

Sertifikat baru (20 Desember 2026):
- Webinar Nasional Public Speaking, Entrepreneur Training Center, 19 Desember 2026 (file: assets/sertifikat-public-speaking-etc.webp untuk pratinjau dan .pdf untuk dokumen penuh). Data ada di script.js, bagian certificates.
- Untuk sertifikat berikutnya: salin satu blok di certificates, isi badge/date/title/desc dua bahasa, type: 'image' (dengan file gambar dan download PDF) atau type: 'pdf'.

Tahap 7 (20 Desember 2026):
- Panel proyek (lightbox): HP = bottom sheet yang bisa ditarik ke bawah, desktop = dua kolom. Alur Masalah, Solusi, Hasil. Solusi memakai field solution jika diisi, jika tidak memakai deskripsi proyek (d).
- Tab "Tentang saya" (<= 700px): Biodata, Keahlian, Linimasa. Tanpa JavaScript semua panel tampil.
- Sertifikat: thumbnail (assets/thumb-sertifikat-*.webp) dan pengelompokan per tahun. Sertifikat baru: isi field thumb, file, download, type di script.js bagian certificates.
- Perbaikan: tombol sekunder di panel proyek kini terbaca jelas, dan tombol GitHub yang kosong tidak lagi muncul samar.
