// ================= DATA PRODUK =================
const produkDefault = [
  // ===== MAKANAN =====
  {
    id: 1,
    nama: "Keripik Pisang",
    umkm: "Snack Lampung",
    harga: "Rp20.000",
    lokasi: "Lampung",
    kategori: "makanan",
    img: "https://media.istockphoto.com/id/1315105687/id/foto/keripik-pisang-makanan-sehat-buah-buahan-kering-dan-keripik-sayuran-sehat-camilan-vegan-sehat.jpg?s=1024x1024&w=is&k=20&c=h4NSZ0a_3Ene9xH2Mz1hrLAoK8nXRNB_tZVBh9eBv2U=",
    telp: "6281329649479"
  },
  {
    id: 2,
    nama: "Rendang Kemasan",
    umkm: "Minang Food",
    harga: "Rp60.000",
    lokasi: "Padang",
    kategori: "makanan",
    img: "https://media.istockphoto.com/id/2161659672/id/foto/babi-rendang.jpg?s=1024x1024&w=is&k=20&c=LepqPiaR55AfT96qnhTd4saCzAkp2SOeFyChIdE-5qA=",
    telp: "6281329649479"
  },
  {
    id: 3,
    nama: "Dodol Garut",
    umkm: "Garut Manis",
    harga: "Rp18.000",
    lokasi: "Garut",
    kategori: "makanan",
    img: "https://media.istockphoto.com/id/2253387001/id/foto/tumpukan-toffee-hijau-manis-yang-disebut-dodol-garut-dalam-bungkus-plastik-bening-oleh-oleh.jpg?s=1024x1024&w=is&k=20&c=OFF3hJwDebR5pKlRdGuHUvZF9u2vmql1EcjuLPyznIw=",
    telp: "6281329649479"
  },

  // ===== FASHION =====
  {
    id: 4,
    nama: "Hijab Handmade",
    umkm: "Hijab Cantik",
    harga: "Rp45.000",
    lokasi: "Depok",
    kategori: "fashion",
    img: "https://media.istockphoto.com/id/1321677050/id/foto/potret-wanita-muslim-muda-yang-tersenyum-mengenakan-hijab-merah-muda-di-atas-studio-latar.jpg?s=1024x1024&w=is&k=20&c=H1u7vCrLXk_EQYhBqOoZVMItpjwOni2XL8JhhWcTzBw=",
    telp: "6281329649479"
  },
  {
    id: 5,
    nama: "Batik Tulis",
    umkm: "Batik Nusantara",
    harga: "Rp180.000",
    lokasi: "Solo",
    kategori: "fashion",
    img: "https://media.istockphoto.com/id/1338352314/id/foto/tempat-ritel-tailor-studio-tempat-kerja-tradisi-batik-kain-tampilan-ritel-lokakarya-fashion.jpg?s=1024x1024&w=is&k=20&c=JMiL-2VCl85ZqFCprM2W4xy-al4IDT0Zt0DceJAOu4Q=",
    telp: "6281329649479"
  },
  {
    id: 6,
    nama: "Tas Anyaman",
    umkm: "Anyam Lokal",
    harga: "Rp95.000",
    lokasi: "Bali",
    kategori: "fashion",
    img: "https://media.istockphoto.com/id/1223818711/id/foto/tas-keranjang-jerami-sumbu-terisolasi-di-latar-belakang-putih-pantai-musim-panas-atau-tas.jpg?s=1024x1024&w=is&k=20&c=8rZKzGc44acGms5jUmcb1fAbLNgIr4bY7jVMKegMwfU=",
    telp: "6281329649479"
  },
  {
    id: 7,
    nama: "Dompet Kulit Handmade",
    umkm: "Kulit Asli Garut",
    harga: "Rp150.000",
    lokasi: "Garut",
    kategori: "fashion",
    img: "https://media.istockphoto.com/id/180756294/id/foto/dompet.jpg?s=1024x1024&w=is&k=20&c=tyfp6ZY-2Kr171G5KqmLMF0JJk3DEbHMN_oePgdMgjc=",
    telp: "6281329649479"
  },

  // ===== AKSESORIS =====
  {
    id: 8,
    nama: "Kalung Etnik",
    umkm: "Etnik Craft",
    harga: "Rp55.000",
    lokasi: "Yogyakarta",
    kategori: "aksesoris",
    img: "https://media.istockphoto.com/id/1212379279/id/vektor/koleksi-perhiasan-kalung.jpg?s=1024x1024&w=is&k=20&c=B43EhsElv5YIYqon-JIv_H6zmXSzDDQ6BhRzqkXKl38=",
    telp: "6281329649479"
  },
  {
    id: 9,
    nama: "Gelang Manik-Manik",
    umkm: "Manik Nusantara",
    harga: "Rp30.000",
    lokasi: "NTT",
    kategori: "aksesoris",
    img: "https://media.istockphoto.com/id/1623448376/id/vektor/gelang-dengan-kata-kata-selamanya-sinar-matahari-sahabat-dingin-keren.jpg?s=1024x1024&w=is&k=20&c=Hd0BAl4J6jvFZo0dmHdXQTYE9PCgHHLQAEtlQATQ-gs=",
    telp: "6281329649479"
  },
  {
    id: 10,
    nama: "Gantungan Kunci Kayu",
    umkm: "Kayu Kreatif",
    harga: "Rp15.000",
    lokasi: "Jepara",
    kategori: "aksesoris",
    img: "https://media.istockphoto.com/id/1144604540/id/foto/kunci-rumah-dengan-rantai-kunci-berbentuk-rumah.jpg?s=1024x1024&w=is&k=20&c=Ynk1ns84nzC6ZwS-Nor1AmHe7rA49iWrvAmEn8v1v80=",
    telp: "6281329649479"
  },
  {
    id: 11,
    nama: "Kain Tenun Ikat",
    umkm: "Tenun Palembang",
    harga: "Rp250.000",
    lokasi: "Palembang",
    kategori: "fashion",
    img: "https://media.istockphoto.com/id/1486716489/id/foto/sarung-untuk-dipakai-dalam-berbagai-warna-itu-indah-di-toko-toko-menunggu-untuk-dijual.jpg?s=1024x1024&w=is&k=20&c=6ZWY5owwggHQSG3iBSaQAlBp8nGLjjawQBQQOmrEutg=",
    telp: "6281329649479"
  }

];

// ================= LOCAL STORAGE =================
let produkUMKM = JSON.parse(localStorage.getItem("produkUMKM")) || [];
let kategoriAktif = "all";

// ================= RENDER PRODUK =================
function renderProduk() {
  const list = document.getElementById("produk-list");
  list.innerHTML = "";

  const searchText = document.getElementById("searchInput").value.toLowerCase();

  const semuaProduk = [...produkDefault, ...produkUMKM];

  const hasil = semuaProduk.filter(p =>
    (kategoriAktif === "all" || p.kategori === kategoriAktif) &&
    (p.nama.toLowerCase().includes(searchText) ||
     p.umkm.toLowerCase().includes(searchText))
  );

  if (hasil.length === 0) {
    list.innerHTML = `<p class="text-center text-muted">Produk tidak ditemukan</p>`;
    return;
  }

  hasil.forEach((p, index) => {
    list.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">

          <img 
            src="${p.img}" 
            class="card-img-top"
            style="height:200px;object-fit:cover"
            onerror="this.src='https://via.placeholder.com/300'"
          >

          <div class="card-body">
            <span class="badge bg-secondary mb-2">${p.kategori}</span>
            <h5>${p.nama}</h5>
            <p class="text-muted mb-1">${p.umkm}</p>
            <p class="fw-bold">Rp ${p.harga}</p>
            <p><i class="bi bi-geo-alt"></i> ${p.lokasi}</p>

            <div class="d-flex gap-2">
              <a
                href="contact.html?nama=${encodeURIComponent(p.umkm)}
                &produk=${encodeURIComponent(p.nama)}
                &harga=Rp%20${p.harga}
                &alamat=${encodeURIComponent(p.lokasi)}
                &telp=${p.telp}"
                class="btn btn-success btn-sm w-100"
              >
                Pesan
              </a>

              ${
                index >= produkDefault.length
                  ? `<button class="btn btn-danger btn-sm" onclick="hapusProduk(${index - produkDefault.length})">
                      <i class="bi bi-trash"></i>
                    </button>`
                  : ""
              }
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

// ================= TAMBAH PRODUK =================
document.getElementById("formProduk").addEventListener("submit", function (e) {
  e.preventDefault();

  const produkBaru = {
    nama: nama.value,
    umkm: umkm.value,
    harga: harga.value,
    lokasi: lokasi.value,
    kategori: kategori.value,
    img: img.value,
    telp: telp.value
  };

  produkUMKM.push(produkBaru);
  localStorage.setItem("produkUMKM", JSON.stringify(produkUMKM));

  this.reset();
  bootstrap.Modal.getInstance(document.getElementById("modalProduk")).hide();
  renderProduk();
});

// ================= HAPUS PRODUK =================
function hapusProduk(index) {
  if (confirm("Yakin hapus produk ini?")) {
    produkUMKM.splice(index, 1);
    localStorage.setItem("produkUMKM", JSON.stringify(produkUMKM));
    renderProduk();
  }
}

// ================= FILTER & SEARCH =================
function filterProduk(kategori) {
  kategoriAktif = kategori;
  renderProduk();
}

function searchProduk() {
  renderProduk();
}

// ================= LOAD AWAL =================
renderProduk();