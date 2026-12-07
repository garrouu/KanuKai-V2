// =========================================================
// FORMULIR PEMBUATAN FURNITURE (pembuatan.html)
// Mendukung parameter ?jenis= dari shortcut beranda
// =========================================================

var fotoPembuatanData = [];

function pilihKayuUI() {
  var labels = document.querySelectorAll("#opsi-kayu label");
  labels.forEach(function (lbl) {
    var radio = lbl.querySelector("input");
    if (radio && radio.checked) {
      lbl.classList.add("terpilih");
    } else {
      lbl.classList.remove("terpilih");
    }
  });
  ubahEstimasi();
}

function ubahEstimasi() {
  var jenis = document.getElementById("jenis").value;
  var kayuEl = document.querySelector('input[name="kayu"]:checked');
  var kayu = kayuEl ? kayuEl.value : "Jati";

  var waktu = "14–25 hari";
  var hargaDasar = 1600000;

  if (jenis === "Meja") {
    waktu = "14–25 hari";
    hargaDasar = 1600000;
  } else if (jenis === "Rak") {
    waktu = "10–18 hari";
    hargaDasar = 1100000;
  } else if (jenis === "Lemari") {
    waktu = "21–35 hari";
    hargaDasar = 2800000;
  } else if (jenis === "Kursi") {
    waktu = "7–14 hari";
    hargaDasar = 750000;
  } else if (jenis === "Dipan") {
    waktu = "18–30 hari";
    hargaDasar = 2400000;
  }

  var faktor = 1;
  if (kayu === "Jati") faktor = 1.45;
  else if (kayu === "Mahoni") faktor = 1.2;
  else if (kayu === "Pinus") faktor = 0.95;
  else if (kayu === "Plywood") faktor = 0.85;

  var minHarga = Math.round((hargaDasar * faktor) / 50000) * 50000;
  var maxHarga = Math.round((minHarga * 1.45) / 50000) * 50000;

  document.getElementById("est-waktu").textContent = waktu;
  document.getElementById("est-harga").textContent = formatRupiah(minHarga) + " – " + formatRupiah(maxHarga);
}

function previewFotoPembuatan() {
  var input = document.getElementById("foto-desain");
  var wadah = document.getElementById("preview-pembuatan");
  wadah.innerHTML = "";

  bacaFileGambar(input.files, function (hasil) {
    fotoPembuatanData = hasil;
    hasil.forEach(function (src) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = "Referensi desain";
      wadah.appendChild(img);
    });
  });
}

function kirimFormPembuatan(event) {
  event.preventDefault();
  var err = document.getElementById("form-error");
  err.style.display = "none";

  var kayuDipilih = document.querySelector('input[name="kayu"]:checked');
  if (!kayuDipilih) {
    err.textContent = "Silakan pilih jenis kayu terlebih dahulu.";
    err.style.display = "block";
    return;
  }

  var jenis = document.getElementById("jenis").value;
  var judulCustom = document.getElementById("judul-custom").value.trim() || jenis;
  var p = document.getElementById("panjang").value;
  var l = document.getElementById("lebar").value;
  var t = document.getElementById("tinggi").value;
  var warna = document.getElementById("warna").value.trim();
  var laci = document.getElementById("jumlah-laci").value;
  var cara = document.getElementById("cara-terima").value;
  var deskripsi = document.getElementById("deskripsi").value.trim();

  var detail = [
    "Jenis: " + jenis,
    "Ukuran: " + p + " x " + l + " x " + t + " cm",
    "Jenis kayu: " + kayuDipilih.value,
    "Warna: " + (warna || "Natural"),
    "Jumlah laci/rak: " + (laci || "0"),
    "Cara menerima: " + cara,
    "Deskripsi: " + (deskripsi || "-")
  ];

  var pesananBaru = simpanPesanan("Pembuatan", judulCustom, detail, fotoPembuatanData);
  location.href = "customer.html?baru=" + pesananBaru.id;
}

document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(location.search);
  var jenisParam = params.get("jenis");
  if (jenisParam) {
    var sel = document.getElementById("jenis");
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === jenisParam) {
        sel.value = jenisParam;
        break;
      }
    }
  }
  ubahEstimasi();
});
