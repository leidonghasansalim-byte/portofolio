# Portfolio Hasanuddin Salim

Website portofolio statis (HTML, CSS, JavaScript murni, tanpa framework dan tanpa build step). Pemilik: Hasanuddin Salim, mahasiswa AMIK ITMI Medan. Bahasa antarmuka: Indonesia (default) dan English. Balas pengguna dalam bahasa Indonesia, ramah, jelas, dan lugas.

## Struktur file
- `index.html`: satu halaman dengan section Home, About, Services (kartu layanan, estimator, proses kerja), Gallery, Sertifikat, Contact.
- `privasi.html` dan `tentang-website.html`: halaman legal dan catatan perubahan.
- `style.css`: seluruh gaya. Blok "PENYESUAIAN RESPONSIF AKHIR" di paling bawah sengaja menimpa aturan sebelumnya. Tambahkan aturan responsif baru di sana.
- `script.js`: i18n (objek `id` dan `en`), data proyek (`items`), sertifikat (`certificates`), kanal verifikasi (`verifyLinks`), testimoni, lightbox, filter, estimator, formulir.
- `theme-init.js`, `noscript.css`, `_headers` (CSP untuk Netlify), `.well-known/security.txt`.
- `assets/`: foto, thumbnail proyek, font Outfit lokal, PDF CV dan sertifikat.

## Aturan wajib
1. **CSP ketat** (`_headers`): tidak boleh ada `<script>` atau `style=""` inline, tidak boleh memuat sumber luar (CDN, Google Fonts). Semua JS dan CSS di file terpisah.
2. **Teks dua bahasa**: setiap teks baru ditambahkan ke `i18n.id` DAN `i18n.en`, lalu dipasang lewat atribut `data-i18n`. Kunci harus berada di dalam objek bahasanya (bug lama: kunci di luar `id` membuat teks tidak kembali ke Indonesia).
3. **Konten jujur**: jangan tambah sertifikat, testimoni, klaim keahlian, atau harga yang tidak asli. Testimoni hanya tampil jika `consent: true` dengan izin tertulis.
4. **Kontak asli** (jangan diubah tanpa diminta): WhatsApp 085213750235 (`6285213750235`), email leidonghasansalim@gmail.com, GitHub leidonghasansalim-byte.
5. Tema terang/gelap memakai variabel CSS di `:root` dan `[data-theme="dark"]`. Jangan hard-code warna.
6. Setiap perubahan dicatat di `tentang-website.html` (entri baru + tanggal "Terakhir diperbarui") dan `README.txt`.

## Standar responsif
- Breakpoint utama: 360, 560, 740, 860 (navigasi bawah muncul), 960 (formulir dan estimator satu kolom), 1024 (galeri bento), 1280, 1680. HP landscape: `max-height: 500px`.
- Tidak boleh ada scroll horizontal di lebar 320 sampai 1920px.
- Area sentuh tautan atau tombol berdiri sendiri minimal 44px. Teks minimal 12px (label navigasi bawah 11px).
- Tombol melayang (panah atas + WhatsApp) tidak boleh menutupi konten; footer diberi `padding-bottom` di layar <= 860px.
- Hormati `prefers-reduced-motion` dan `env(safe-area-inset-*)`.

## Cara menguji
```bash
npx serve .                 # atau buka index.html langsung (QR dan sebagian fitur butuh http)
npm i -D playwright && npx playwright install chromium
node tools/audit-responsif.mjs http://localhost:3000
```
Skrip audit memeriksa scroll horizontal, tombol terlalu kecil, dan teks terlalu kecil di 12 ukuran layar, lalu menyimpan tangkapan layar ke `tools/shots/`. Setelah mengubah tampilan, jalankan audit dan lihat tangkapan layar di 390px, 768px, dan 1280px.

## Uji fungsi manual
Ganti bahasa ID, EN, lalu ID lagi; filter galeri; buka lightbox dan tombol demo; centang estimator; kirim formulir kosong (harus muncul pesan error); pratinjau CV dan sertifikat. Console browser harus bersih dari "Refused to ...".

## Komponen penting (tahap 7)
- **Panel proyek** (`#lb` / `#lb-card`): HP <= 700px = bottom sheet (grip `#sheet-grip` bisa ditarik ke bawah), >= 900px = grid dua kolom (area bar, media, thumbs, ctrl, cap). Mode demo menambah kelas `demo-on` agar layar demo lebar. Aturan CSS dibatasi `#lb` supaya modal sertifikat dan CV tidak ikut berubah.
- **Alur studi kasus**: `problem` -> `solution` (opsional, default memakai `d`) -> `result`; `role` dan `tech` tampil sebagai kartu kecil. Proyek tanpa `problem` hanya menampilkan ringkasan `d`.
- **Tab Tentang** (`#about-tabs`, `.about-panel`): tab hanya tampil <= 700px; di atasnya semua panel tampil dalam grid. Teks tab: kunci `tabBio`, `tabSkills`, `tabTimeline` di i18n.
- **Sertifikat**: data di `certificates` (badge, date, issuer, title, desc, thumb, file, download, type). Dikelompokkan otomatis per tahun dari field `date`. Buat thumbnail lebar ~900px berformat WebP.
