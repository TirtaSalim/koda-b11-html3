$(function() {

const dataAwal = [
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
].map(([nama, umur, jenisKelamin, perokok,rokok]) => ({
    nama,umur,jenisKelamin,perokok,rokok

}));

const dataTersimpan = JSON.parse(window.localStorage.getItem("dataSurvey")) || [];
const semuaData = [...dataAwal, ...dataTersimpan]
const rows = semuaData.map((item, i) => `
<tr class="${(i+ 1) % 2 === 0 ? "baris-genap" : ""}">
<td class="td">${i + 1} </td>
<td class="td">${item.nama || "-"}</td>
<td class="td">${item.umur || "-"}</td>
<td class="td">${item.jenisKelamin || "-"}</td>
<td class="td">${item.perokok || "-"}</td>
<td class="td">${item.rokok || "-"}</td>
</tr>
`).join("");

$("#isiTabel").html(rows);

const namaTerakhir = localStorage.getItem("namaTerakhir") || semuaData[semuaData.length - 1]?.nama;
if (namaTerakhir) {
    $("#namaTerakhir").text("Pengirim terakhir: " + namaTerakhir);
}


});