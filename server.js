// ============================================================
// Latihan Mandiri - API Perpustakaan (Pertemuan 10)
// Resource : buku  { id, judul, penulis, stok }
// Endpoint : GET/POST /buku  dan  GET/PUT/DELETE /buku/:id
// ============================================================
const express = require("express");
const path = require("path");
const app = express();

// Middleware: membaca body JSON -> req.body
app.use(express.json());
// Middleware: menyajikan frontend dari folder public
app.use(express.static(path.join(__dirname, "public")));

// ------------------------------------------------------------
// Struktur data (array of object, belum memakai database)
// ------------------------------------------------------------
let buku = [
  { id: 1, judul: "Laskar Pelangi", penulis: "Andrea Hirata", stok: 5 },
  { id: 2, judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", stok: 3 },
  { id: 3, judul: "Negeri 5 Menara", penulis: "Ahmad Fuadi", stok: 0 }
];
let nextId = 4;

// ------------------------------------------------------------
// Validasi input (dilakukan di server)
//  - judul   : teks, tidak kosong
//  - penulis : teks, tidak kosong
//  - stok    : bilangan bulat >= 0
// ------------------------------------------------------------
const validasi = d =>
  d &&
  typeof d.judul === "string" &&
  d.judul.trim() !== "" &&
  typeof d.penulis === "string" &&
  d.penulis.trim() !== "" &&
  typeof d.stok === "number" &&
  Number.isInteger(d.stok) &&
  d.stok >= 0;

// ------------------------------------------------------------
// READ: GET semua buku
// ------------------------------------------------------------
app.get("/buku", (req, res) => {
  res.json(buku);
});

// ------------------------------------------------------------
// READ: GET buku berdasarkan ID
// ------------------------------------------------------------
app.get("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  const b = buku.find(b => b.id === id);
  if (!b) return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  res.json(b);
});

// ------------------------------------------------------------
// CREATE: POST buku baru  -> 201 Created
// ------------------------------------------------------------
app.post("/buku", (req, res) => {
  if (!validasi(req.body))
    return res.status(400).json({
      pesan: "Input salah: judul & penulis harus teks tidak kosong, stok harus bilangan bulat >= 0"
    });
  const { judul, penulis, stok } = req.body;
  const data = { id: nextId++, judul: judul.trim(), penulis: penulis.trim(), stok };
  buku.push(data);
  res.status(201).json({ pesan: "Berhasil ditambahkan", data });
});

// ------------------------------------------------------------
// UPDATE: PUT mengganti data buku
// ------------------------------------------------------------
app.put("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  const i = buku.findIndex(b => b.id === id);
  if (i === -1) return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  if (!validasi(req.body))
    return res.status(400).json({
      pesan: "Input salah: judul & penulis harus teks tidak kosong, stok harus bilangan bulat >= 0"
    });
  const { judul, penulis, stok } = req.body;
  buku[i] = { id, judul: judul.trim(), penulis: penulis.trim(), stok };
  res.json({ pesan: "Berhasil diubah", data: buku[i] });
});

// ------------------------------------------------------------
// DELETE: hapus buku berdasarkan ID
// ------------------------------------------------------------
app.delete("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!buku.find(b => b.id === id))
    return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  buku = buku.filter(b => b.id !== id);
  res.json({ pesan: "Berhasil dihapus" });
});

// ------------------------------------------------------------
// Penanganan error: JSON rusak di body -> 400 (bukan 500)
// ------------------------------------------------------------
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ pesan: "Format JSON tidak valid" });
  console.error(err);
  res.status(500).json({ pesan: "Kesalahan server" });
});

// ------------------------------------------------------------
// Jalankan server
// ------------------------------------------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});

module.exports = app;
