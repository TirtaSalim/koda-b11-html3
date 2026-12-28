const dataMentah = [
    ["Andi Pratama", "27", "Laki-Laki", "Ya", "Gudang Garam Filter, Marlboro"],
    ["Siti Rahmawati", "24", "Perempuan", "Tidak", "-"],
    ["Budi Santoso", "34", "Laki-Laki", "Ya", "Gudang Garam Filter, Lucky Strike, Marlboro"],
    ["Nadia Putri", "22", "Perempuan", "Ya", "Esse"],
    ["Rizky Ramadhan", "29", "Laki-Laki", "Ya", "Marlboro, Lucky Strike"],
    ["Dewi Lestari", "31", "Perempuan", "Tidak", "-"],
    ["Fajar Nugroho", "26", "Laki-Laki", "Ya", "Gudang Garam Filter, Lucky Strike, Marlboro, Esse"],
    ["Rina Marlina", "25", "Perempuan", "Ya", "Esse, Marlboro"],
    ["Hendra Wijaya", "41", "Laki-Laki", "Ya", "Gudang Garam Filter"],
    ["Tania Maharani", "21", "Perempuan", "Tidak", "-"],
    ["Diko", "37", "Laki-Laki", "Ya", "Esse"],
    ["Wahyu", "47", "Laki-Laki", "Ya", "Gudang Garam"],
    ["Alfandi", "57", "Laki-Laki", "Ya", "Lucky Strike"]
];

const kolom = ["nama", "umur", "jenisKelamin", "perokok", "rokok"];

const dataAwal = dataMentah.map(function (baris) {
    return Object.fromEntries(
        kolom.map(function (namaKolom, idx) {
            return [namaKolom, baris[idx]];
        })
    );
});

const isiTabel = document.getElementById("isiTabel");
const teksNamaTerakhir = document.getElementById("namaTerakhir");
const tombolReset = document.getElementById("resetData");

const dataTersimpan = JSON.parse(window.localStorage.getItem("dataSurvey")) || [];
const semuaData = dataAwal.concat(dataTersimpan);

function buatSel(teks) {
    const td = document.createElement("td");
    td.className = "td";
    td.textContent = teks;
    return td;
}
if (isiTabel) {
    for (let i = 0; i < semuaData.length; i++) {
        const item = semuaData[i];
        const tr = document.createElement("tr");

        if ((i + 1) % 2 === 0) {
            tr.className = "baris-genap";
        }
        tr.appendChild(buatSel(i + 1));

        const nilaiPerKolom = {};
        for (const [key, val] of Object.entries(item)) {
            nilaiPerKolom[key] = val;
        }
        for (const namaKolom of kolom) {
            tr.appendChild(buatSel(nilaiPerKolom[namaKolom] || "-"));
        }
        isiTabel.appendChild(tr);
    }
}

if (teksNamaTerakhir) {
    const namaTerakhir = window.localStorage.getItem("namaTerakhir");
    if (namaTerakhir) {
        teksNamaTerakhir.textContent = "Pengirim terakhir: " + namaTerakhir;
    } else if (semuaData.length > 0) {
        teksNamaTerakhir.textContent = "Pengirim terakhir: " + semuaData[semuaData.length - 1].nama;
    }
}

