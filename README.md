# Scooter Coffee di Vercel

Gunakan proyek Vercel yang sudah terhubung dengan domain Anda. Cadangkan versi lama. Ganti isi root repositori dengan isi paket ini. Hapus index.html lama di root. Halaman baru berada di public/index.html. Pertahankan folder api, public, package.json dan vercel.json bersama di root.

1. Di Storage, buat Blob dengan akses Private khusus situs ini. Hubungkan ke proyek untuk Production. Pastikan variabel BLOB_READ_WRITE_TOKEN tersedia.
2. Di Settings > Environment Variables, buat ADMIN_PASSWORD untuk Production. Gunakan kata sandi acak panjang minimal 16 karakter ASCII tanpa spasi. Jangan masukkan rahasia ke Git atau folder public.
3. Gunakan preset Other, output public, dan pengaturan instalasi serta build otomatis. Push ke branch produksi atau jalankan npx vercel link dari folder ini, pilih proyek lama, kemudian npx vercel --prod. Deploy ulang setelah mengubah variabel.
4. Buka /customize. Isi profil dan tautan, lihat pratinjau, masukkan kata sandi dan pilih Terbitkan. Buka / di tab baru untuk memeriksa hasilnya. Penyimpanan pertama membuat scooter/profile.json. Situs akan memakai profil awal jika penyimpanan tidak dapat diakses.
5. Untuk mengganti kata sandi, ubah ADMIN_PASSWORD lalu deploy ulang. Batasi akses ke deployment lama di Vercel.

## Penggunaan

Editor bisa dibuka siapa saja. Hanya kata sandi yang benar dapat menerbitkan perubahan. Semua konten yang diterbitkan bersifat publik. Draf hilang saat halaman dimuat ulang. Publikasi terbaru mengganti seluruh profil.

Pakai URL HTTPS lengkap, misalnya https://wa.me/6281234567890 untuk WhatsApp (ganti nomor). Tombol Ikuti dan tautan Instagram memiliki tujuan masing-masing. Ikon kosong memakai simbol Instagram, kartu kosong memakai logo profil. Gambar dari URL harus berupa tautan langsung. Unggahan diperkecil di browser. Maksimal 40 tautan dan 3 MB untuk seluruh profil. Ubah urutan di dalam kelompok ikon atau kelompok tombol dan kartu.

Jika versi sebelumnya memakai folder output khusus, nonaktifkan override tersebut. Jangan mengunggah hanya folder public karena API juga diperlukan.
