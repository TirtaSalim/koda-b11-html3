$(function () {
    $("#formSurvey").on("submit", function (event) {
        event.preventDefault();

        const nama = $('input[name="nama"]').val().trim();
        const umur = $('input[name="umur"]').val();
        const perokok = $('input[name="perokok"]:checked').val() || "";

        const jkList = [];
        $('input[name="jenis_kelamin[]"]:checked').each(function () {
            jkList.push($(this).val());
        });

        const rokokList = [];
        $('input[name="rokok[]"]:checked').each(function () {
            rokokList.push($(this).val());
        });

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
});
