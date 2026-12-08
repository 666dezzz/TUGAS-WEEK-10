# API Perpustakaan — Latihan Mandiri Pertemuan 10

REST API sederhana untuk resource **buku** (`id`, `judul`, `penulis`, `stok`) memakai Node.js + Express.
Data disimpan di array (hilang saat server di-restart). Ada frontend sederhana sebagai tugas tambahan.

## Cara menjalankan

```bash
npm install          # sekali saja, memasang Express
node server.js       # atau: npm start
```

Buka **http://localhost:3000** di browser (jangan membuka `index.html` langsung dari file explorer).

## Endpoint

| Method | URL           | Fungsi                  | Status sukses | Status gagal |
|--------|---------------|-------------------------|---------------|--------------|
| GET    | `/buku`       | Ambil semua buku        | 200           | –            |
| GET    | `/buku/:id`   | Ambil satu buku         | 200           | 404          |
| POST   | `/buku`       | Tambah buku             | 201           | 400          |
| PUT    | `/buku/:id`   | Ganti data buku         | 200           | 400, 404     |
| DELETE | `/buku/:id`   | Hapus buku              | 200           | 404          |

Body untuk POST dan PUT (Body → raw → JSON di Postman):

```json
{
  "judul": "Pemrograman Web",
  "penulis": "Dina Putri",
  "stok": 7
}
```

## Aturan validasi (di server)

- `judul` dan `penulis`: teks, tidak boleh kosong / hanya spasi
- `stok`: bilangan bulat ≥ 0
- Body bukan JSON yang valid → 400

## Pengujian Postman

1. Jalankan server (`node server.js`).
2. Import `API-Perpustakaan.postman_collection.json` ke Postman.
3. Klik **Run collection**. Ada 11 request dengan test otomatis untuk status code.
   Collection dijalankan berurutan pada data awal, jadi restart server sebelum menjalankan ulang.

## Struktur folder

```
api-perpustakaan/
├── server.js
├── package.json
├── API-Perpustakaan.postman_collection.json
├── README.md
└── public/
    └── index.html      ← frontend daftar buku (tambah, edit, hapus)
```
