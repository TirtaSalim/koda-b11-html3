const form = document.getElementById("formSurvey");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const nama = (formData.get("nama") || "").toString().trim();
    const umur = (formData.get("umur") || "").toString();
    const perokok = (formData.get("perokok") || "").toString();
    const jkList = formData.getAll("jenis_kelamin[]");
    const rokokList = formData.getAll("rokok[]");
    const dataLama = JSON.parse(localStorage.getItem("dataSurvey")) || [];
    const dataBaru = {
        nama: nama,
        umur: umur,
        jenisKelamin: jkList.length > 0 ? jkList.join(", ") : "-",
        perokok: perokok,
        rokok: rokokList.length > 0 ? rokokList.join(", ") : "-"
    };

    dataLama.push(dataBaru);
    localStorage.setItem("dataSurvey", JSON.stringify(dataLama));
    localStorage.setItem("namaTerakhir", nama);

    window.location.href = "dataSurvey.html";
});

console.log(window.localStorage.getItem("dataSurvey"));
console.log(window.localStorage.getItem("namaTerakhir"));
