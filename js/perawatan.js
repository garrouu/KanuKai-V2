// =========================================================
// FORMULIR PERAWATAN FURNITURE (perawatan.html)
// Mendukung parameter ?jenis= dari shortcut beranda
// =========================================================

var fotoPerawatanData = [];

function ubahEstimasiRawat() {
  var furniture = document.getElementById("furniture-rawat").value;
  var jenis = document.getElementById("jenis-rawat").value;

  var waktu = "2–4 hari";
  var minHarga = 250000;
  var maxHarga = 450000;

  if (jenis === "Finishing / Pengecatan") {
    waktu = "3–6 hari";
    minHarga = 350000;
    maxHarga = 650000;
  } else if (jenis === "Perawatan Permukaan") {
    waktu = "1–2 hari";
    minHarga = 180000;
    maxHarga = 320000;
  }

  if (furniture === "Lemari" || furniture === "Dipan") {
    minHarga += 100000;
    maxHarga += 200000;
  }

  document.getElementById("est-rawat-waktu").textContent = waktu;
  document.getElementById("est-rawat-harga").textContent = formatRupiah(minHarga) + " – " + formatRupiah(maxHarga);
}

function previewFotoPerawatan() {
  var input = document.getElementById("foto-kondisi");
  var wadah = document.getElementById("preview-perawatan");
  wadah.innerHTML = "";

  bacaFileGambar(input.files, function (hasil) {
    fotoPerawatanData = hasil;
    hasil.forEach(function (src) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = "Kondisi furniture";
      wadah.appendChild(img);
    });
  });
}

function kirimFormPerawatan(event) {
  event.preventDefault();

  var furniture = document.getElementById("furniture-rawat").value;
  var jenis = document.getElementById("jenis-rawat").value;
  var kayu = document.getElementById("kayu-rawat").value;
  var lokasi = document.getElementById("lokasi-rawat").value;
  var kondisi = document.getElementById("kondisi-rawat").value.trim();

  var detail = [
    "Furniture: " + furniture,
    "Jenis perawatan: " + jenis,
    "Jenis kayu: " + kayu,
    "Lokasi layanan: " + lokasi,
    "Kondisi: " + kondisi
  ];

  var pesananBaru = simpanPesanan("Perawatan", furniture + " - " + jenis, detail, fotoPerawatanData);
  location.href = "customer.html?baru=" + pesananBaru.id;
}

document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(location.search);
  var jenisParam = params.get("jenis");
  if (jenisParam) {
    var sel = document.getElementById("jenis-rawat");
    if (jenisParam === "Finishing") {
      sel.value = "Finishing / Pengecatan";
    } else if (jenisParam === "Perbaikan") {
      sel.value = "Perbaikan";
    }
  }
  ubahEstimasiRawat();
});
