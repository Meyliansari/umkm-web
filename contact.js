// Ambil parameter dari URL
const params = new URLSearchParams(window.location.search);

const namaUMKM = params.get("nama");
const telpUMKM = params.get("telp");
const alamatUMKM = params.get("alamat");
const produkUMKM = params.get("produk");
const hargaUMKM = params.get("harga");

// Tampilkan ke halaman
document.getElementById("namaUMKM").textContent = namaUMKM || "-";
document.getElementById("telpUMKM").textContent = telpUMKM || "-";
document.getElementById("alamatUMKM").textContent = alamatUMKM || "-";
document.getElementById("produkUMKM").textContent = produkUMKM || "-";
document.getElementById("hargaUMKM").textContent = hargaUMKM || "-";

// Pesan otomatis WhatsApp
const pesanWA = `
Halo ${namaUMKM},
saya tertarik dengan produk berikut:

📦 Produk: ${produkUMKM}
💰 Harga: ${hargaUMKM}
📍 Lokasi: ${alamatUMKM}

Apakah produk ini masih tersedia?
`;

// Link WhatsApp
const linkWA = `https://wa.me/${telpUMKM}?text=${encodeURIComponent(pesanWA)}`;

// Set tombol WhatsApp
document.getElementById("btnWA").href = linkWA;