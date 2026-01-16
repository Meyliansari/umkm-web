const produk = [
  {
    id: 1,
    nama: "Keripik Pisang",
    umkm: "Snack Lampung",
    harga: "Rp20.000",
    lokasi: "Lampung",
    deskripsi: "Keripik pisang renyah khas Lampung.",
    img: "https://media.istockphoto.com/id/1315105687/id/foto/keripik-pisang-makanan-sehat-buah-buahan-kering-dan-keripik-sayuran-sehat-camilan-vegan-sehat.jpg?s=1024x1024&w=is&k=20&c=h4NSZ0a_3Ene9xH2Mz1hrLAoK8nXRNB_tZVBh9eBv2U="
  },
  {
    id: 2,
    nama: "Rendang Kemasan",
    umkm: "Minang Food",
    harga: "Rp60.000",
    lokasi: "Padang",
    deskripsi: "Rendang asli Minang siap santap.",
    img: "https://media.istockphoto.com/id/2161659672/id/foto/babi-rendang.jpg?s=1024x1024&w=is&k=20&c=LepqPiaR55AfT96qnhTd4saCzAkp2SOeFyChIdE-5qA="
  },
  {
    id: 3,
    nama: "Sambal Ijo",
    umkm: "Dapoer Uni",
    harga: "Rp25.000",
    lokasi: "Bukittinggi",
    deskripsi: "Sambal ijo khas Minang.",
    img: "https://media.istockphoto.com/id/2189197081/id/foto/sambal-ijo-atau-saus-cabai-hijau-tradisional-di-atas-lesung-batu-bumbu-makanan-tradisional.jpg?s=1024x1024&w=is&k=20&c=LZErrb6dxozK-skOLnogSCop7YOnGtc9VaWA4UzdxQM="
  },
  {
    id: 4,
    nama: "Dodol Garut",
    umkm: "Garut Manis",
    harga: "Rp18.000",
    lokasi: "Garut",
    deskripsi: "Dodol tradisional legit.",
    img: "https://images.unsplash.com/photo-1615484478243-c94e896edbae?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    nama: "Hijab Handmade",
    umkm: "Hijab Cantik",
    harga: "Rp45.000",
    lokasi: "Depok",
    deskripsi: "Hijab handmade berkualitas.",
    img: "https://media.istockphoto.com/id/1321677050/id/foto/potret-wanita-muslim-muda-yang-tersenyum-mengenakan-hijab-merah-muda-di-atas-studio-latar.jpg?s=1024x1024&w=is&k=20&c=H1u7vCrLXk_EQYhBqOoZVMItpjwOni2XL8JhhWcTzBw="
  },
  {
    id: 6,
    nama: "Kalung Etnik",
    umkm: "Etnik Craft",
    harga: "Rp55.000",
    lokasi: "Jogja",
    deskripsi: "Kalung etnik buatan tangan.",
    img: "https://images.unsplash.com/photo-1617038260897-41a1f14a1f9e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    nama: "Dompet Kulit",
    umkm: "Kulit Asli",
    harga: "Rp150.000",
    lokasi: "Garut",
    deskripsi: "Dompet kulit asli UMKM.",
    img: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&q=80"
  }
];

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const data = produk.find(p => p.id === id);

if (data) {
  document.getElementById("imgProduk").src = data.img;
  document.getElementById("namaProduk").innerText = data.nama;
  document.getElementById("umkmProduk").innerText = data.umkm;
  document.getElementById("hargaProduk").innerText = data.harga;
  document.getElementById("lokasiProduk").innerText = data.lokasi;
  document.getElementById("deskripsiProduk").innerText = data.deskripsi;

  document.getElementById("btnHubungi").href =
    `contact.html?id=${data.id}`;
}