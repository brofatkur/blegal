# B-Legal

Situs jasa legalitas B-Legal (`blegal.co.id`). Harga layanan diatur di `src/config/prices.ts`.

## Menampilkan atau menyembunyikan Artikel

Fitur Artikel dikontrol oleh satu flag di `src/config/features.ts`:

```ts
export const SHOW_ARTICLES = false;
```

- `false` (saat ini): menu Artikel disembunyikan dari header, menu mobile, dan footer. Halaman `/artikel/` tetap ada di repo dan hasil build, tetapi memakai `noindex` dan tidak masuk `sitemap.xml`. CMS di `/admin` dan file Markdown tetap dipertahankan.
- `true`: menu Artikel muncul lagi, halaman artikel boleh diindeks, dan masuk sitemap.

Setelah mengubah flag, commit lalu biarkan Vercel build ulang.

## Cara menulis artikel

Artikel dikelola lewat CMS di `/admin`. Tidak perlu database. Setiap artikel disimpan sebagai file Markdown di folder `content/artikel/`, lalu diubah menjadi halaman HTML saat situs di-build.

### Yang perlu disiapkan pemilik (sekali saja)

Login CMS memakai GitHub OAuth. Build situs tidak bergantung pada langkah ini. Tanpa pengaturan di bawah, `/admin` tetap terbuka, tetapi tombol login GitHub belum bisa dipakai.

1. Buka [GitHub Developer settings → OAuth Apps](https://github.com/settings/developers) lalu **New OAuth App**.
2. Isi:
   - **Application name:** `B-Legal CMS`
   - **Homepage URL:** `https://www.blegal.co.id`
   - **Authorization callback URL:** `https://www.blegal.co.id/api/callback`
3. Salin **Client ID**, lalu buat **Client Secret**.
4. Di Vercel, buka project yang menayangkan situs (`blegal` dan, jika masih dipakai, `blegal-nexy`) → **Settings → Environment Variables**.
5. Tambahkan untuk Production (dan Preview jika ingin uji login di preview):
   - `GITHUB_OAUTH_CLIENT_ID` = Client ID
   - `GITHUB_OAUTH_CLIENT_SECRET` = Client Secret
6. Redeploy setelah env disimpan.
7. Pastikan penulis artikel punya akses **Write** ke repo `brofatkur/blegal`.

Catatan:

- Callback GitHub harus sama persis dengan domain yang dipakai. Jika login dilakukan di `https://blegal.co.id`, tambahkan juga callback `https://blegal.co.id/api/callback`, atau pakai satu domain kanonis.
- URL preview Vercel berubah-ubah, jadi login OAuth paling andal di domain produksi.
- CMS menulis ke branch `main`. Setelah artikel disimpan, Vercel akan build ulang. Halaman artikel baru tampil ke pengunjung hanya jika `SHOW_ARTICLES` bernilai `true`.

### Menulis artikel baru

1. Buka `https://www.blegal.co.id/admin`.
2. Login dengan GitHub.
3. Pilih **Artikel** → **New Artikel**.
4. Isi judul, slug, meta deskripsi, gambar sampul, tanggal, penulis, kategori, tag, dan isi artikel.
5. Biarkan **Draf** tidak dicentang jika artikel siap tayang.
6. Centang **Artikel contoh** hanya untuk tulisan contoh.
7. Klik **Publish** / **Save**.

Slug menjadi alamat halaman, misalnya slug `pendirian-pt-bali` terbit di `/artikel/pendirian-pt-bali/`.

### Mengubah atau menghapus artikel

Buka artikel yang sama di `/admin`, ubah isinya, lalu simpan. Untuk menyembunyikan artikel tanpa menghapus file, centang **Draf**.

### Uji coba di komputer sendiri

```bash
npm install
npm run dev
```

Buka `http://localhost:3000/admin`. Mode lokal Sveltia dapat dipakai untuk menyunting file di repo tanpa login GitHub, jika proxy lokal CMS dijalankan sesuai dokumentasi Sveltia. Untuk melihat halaman artikel, buka `http://localhost:3000/artikel/`.

## Halaman artikel

- Daftar: `/artikel`
- Satu artikel: `/artikel/<slug>`
- Kategori: `/artikel/kategori/<kategori>`

Setiap artikel punya title, meta description, canonical, Open Graph, dan data terstruktur Article. Daftar artikel ikut masuk `sitemap.xml` saat build.
