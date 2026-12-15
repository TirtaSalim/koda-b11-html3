# Form Survey Perokok HTML

Proyek ini terdiri dari dua halaman HTML sederhana tanpa CSS (`<style>` maupun file `.css` eksternal) dan tanpa atribut `style`: halaman formulir survei (`index.html`) dan halaman tabel rekapitulasi hasil survei (`dataSurvey.html`).

## Struktur File
* **`index.html`:** Halaman formulir survei perokok dengan input nama, umur, jenis kelamin (*radio*), status perokok (*radio*), merek rokok yang pernah dicoba (*checkbox*), tombol **Submit** dan **Reset**, serta *hyperlink* menuju `dataSurvey.html`.
* **`dataSurvey.html`:** Halaman tabel hasil survei yang memuat 10 baris data contoh yang sesuai dengan kolom form, serta *hyperlink* kembali ke `index.html`.

## Struktur & Elemen Utama
* **`<form>`:** Membungkus seluruh input dan tombol aksi dalam satu formulir tunggal (tanpa `<form>` bersarang).
* **`<label>` & `for`:** Menghubungkan keterangan teks dengan `id` masing-masing input agar label dapat diklik langsung.
* **`<input>` (`text`, `number`, `radio`, `checkbox`):** Mengambil isian teks, angka dengan batas `min`/`max`, pilihan tunggal, serta pilihan ganda (`name="smoke[]"`).
* **`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`:** Menyusun data hasil survei ke dalam format baris dan kolom yang rapi.
* **`<button>`:**
  * `type="submit"` (`Submit`) untuk mengirim data formulir.
  * `type="reset"` (`Reset`) untuk mengembalikan isian formulir ke kondisi awal.

![Form Survey Perokok](image.png)
![Data survey perokok](image-1.png)