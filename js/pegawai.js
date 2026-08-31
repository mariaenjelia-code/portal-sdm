// =====================================
// DATA PEGAWAI - PORTAL SDM
// =====================================

// URL Google Apps Script
const API_PEGAWAI = "https://script.google.com/macros/s/AKfycbzQ-wAnHvynLflkW12sCi2G8FeBcWrzQSM6EqJJ_aOg03Jxcu3-3777VVk183rFYOET/exec";
console.log("API PEGAWAI:", API_PEGAWAI);

// Menyimpan seluruh data pegawai
let dataPegawai = [];

// =====================================
// MEMBUKA HALAMAN DATA PEGAWAI
// =====================================
function loadPegawai() {

    document.getElementById("pageContent").innerHTML = `

    <div class="container-fluid">

        <div class="card shadow-sm">

            <div class="card-body">

                <div class="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h3 class="fw-bold">
                            <i class="bi bi-people-fill"></i>
                            Data Pegawai
                        </h3>

                        <small class="text-muted">
                            Portal SDM BPK PENABUR Bandar Lampung
                        </small>

                    </div>

                     <button
                     type="button"
                     class="btn btn-primary"
                     onclick="loadTambahPegawai()">

                     <i class="bi bi-plus-circle"></i>
                     Tambah Pegawai

                     </button>

                </div>

<div class="row mb-3 g-2">

    <!-- SEARCH NAMA -->
    <div class="col-md-4">

        <div class="input-group">

            <span class="input-group-text">
                <i class="bi bi-search"></i>
            </span>

            <input
                id="searchPegawai"
                type="text"
                class="form-control"
                placeholder="Cari nama pegawai...">

        </div>

    </div>


    <!-- FILTER UNIT -->
    <div class="col-md-3">

        <select
            id="filterUnit"
            class="form-select">

            <option value="">Semua Unit</option>

            <option value="TKK">TKK</option>
            <option value="SDK">SDK</option>
            <option value="SMPK">SMPK</option>
            <option value="SMAK">SMAK</option>
            <option value="SMKK">SMKK</option>
            <option value="SEKRETARIAT">SEKRETARIAT</option>

        </select>

    </div>


    <!-- FILTER STATUS -->
    <div class="col-md-3">

        <select
            id="filterStatus"
            class="form-select">

            <option value="">Semua Status</option>

            <option value="PKWT">PKWT</option>
            <option value="PKWTT">PKWTT</option>
            <option value="HONOR">HONOR</option>
            <option value="EXPATRIATE">EXPATRIATE</option>

        </select>

    </div>

</div>

                <div class="table-responsive">

                    <table class="table table-bordered table-hover align-middle">

                        <thead class="table-primary">

                            <tr>

                                <th width="60">No</th>
                                <th>NIK</th>
                                <th>Nama</th>
                                <th>Unit</th>
                                <th>Gol</th>
                                <th>Status</th>
                                <th width="180" class="text-center">Aksi</th>

                            </tr>

                        </thead>

                        <tbody id="pegawaiBody">

                            <tr>

                                <td colspan="7" class="text-center">

                                    Memuat data...

                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>

    `;

    // Ambil data dari Google Apps Script
    getPegawai();

}

// =====================================
// AMBIL DATA DARI GOOGLE APPS SCRIPT
// =====================================
async function getPegawai() {

    try {

        const response = await fetch(API_PEGAWAI, {
    method: "GET",
    redirect: "follow",
    cache: "no-store"
});

        if (!response.ok) {
            throw new Error("HTTP Error : " + response.status);
        }

        dataPegawai = await response.json();

        console.log("DATA PEGAWAI :", dataPegawai);
        console.log("ARRAY ?", Array.isArray(dataPegawai));

        renderPegawai();

    }

    catch(err){

    console.error("Gagal mengambil data pegawai:", err);

    // Jangan tampilkan alert jika pengguna sudah pindah
    // dari halaman Data Pegawai
    if (document.getElementById("pegawaiBody")) {

        alert("Gagal mengambil data pegawai.");

    }

}

}

// =====================================
// MENAMPILKAN DATA KE TABEL
// =====================================
function renderPegawai(){

    const tbody = document.getElementById("pegawaiBody");

    if (!tbody) {
        return;
    }

    const searchInput =
        document.getElementById("searchPegawai");

    const filterUnit =
        document.getElementById("filterUnit");

    const filterStatus =
        document.getElementById("filterStatus");


    const keyword = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const unit = filterUnit
        ? filterUnit.value.toLowerCase()
        : "";

    const status = filterStatus
        ? filterStatus.value.toLowerCase()
        : "";


    // =====================================
    // FILTER DATA
    // =====================================

    const hasilFilter = dataPegawai.filter(function(pegawai){

        const nama =
            String(pegawai.nama || "").toLowerCase();

        const unitPegawai =
            String(pegawai.unit || "").toLowerCase();

        const statusPegawai =
            String(
                pegawai.statusKepegawaian || ""
            ).toLowerCase();


        const cocokNama =
            nama.includes(keyword);

        const cocokUnit =
            unit === "" ||
            unitPegawai === unit;

        const cocokStatus =
            status === "" ||
            statusPegawai === status;


        return (
            cocokNama &&
            cocokUnit &&
            cocokStatus
        );

    });


    // =====================================
    // KOSONGKAN TABEL
    // =====================================

    tbody.innerHTML = "";


    // =====================================
    // JIKA TIDAK ADA DATA
    // =====================================

    if (hasilFilter.length === 0) {

        tbody.innerHTML = `

        <tr>

            <td
                colspan="7"
                class="text-center text-muted py-4">

                <i class="bi bi-search fs-3 d-block mb-2"></i>

                Data pegawai tidak ditemukan.

            </td>

        </tr>

        `;

        return;
    }


    // =====================================
    // TAMPILKAN DATA
    // =====================================

    hasilFilter.forEach(function(pegawai) {

        const index =
            dataPegawai.indexOf(pegawai);


        tbody.innerHTML += `

        <tr>

            <td>
                ${index + 1}
            </td>

            <td>
                ${pegawai.nik || "-"}
            </td>

            <td>
                ${pegawai.nama || "-"}
            </td>

            <td>
                ${pegawai.unit || "-"}
            </td>

            <td>
                ${pegawai.gol || "-"}
            </td>

            <td>
                ${pegawai.statusKepegawaian || "-"}
            </td>

             <!-- KOLOM AKSI -->
            <td class="text-center">

                <div class="d-flex justify-content-center align-items-center gap-1">

                    <button
                        type="button"
                        class="btn btn-sm btn-primary"
                        onclick="detailPegawai(${index})"
                        title="Lihat Detail">

                        <i class="bi bi-eye"></i>
                        Detail

                    </button>

                    <button
                        type="button"
                        class="btn btn-sm btn-warning"
                        onclick="editPegawai(${index})"
                        title="Edit Data">

                        <i class="bi bi-pencil"></i>
                        Edit

                    </button>

                </div>

            </td>


        </tr>

        `;

    });

}


// =====================================
// SEARCH & FILTER
// =====================================

document.addEventListener("input", function(e){

    if(e.target.id === "searchPegawai"){

        renderPegawai();

    }

});


document.addEventListener("change", function(e){

    if(
        e.target.id === "filterUnit" ||
        e.target.id === "filterStatus"
    ){

        renderPegawai();

    }

});


    function detailPegawai(index) {

    const pegawai = dataPegawai[index];

    if (!pegawai) {
        alert("Data pegawai tidak ditemukan.");
        return;
    }

    const modalHTML = `

    <div class="modal fade" id="modalDetailPegawai" tabindex="-1">

        <div class="modal-dialog modal-lg modal-dialog-scrollable">

            <div class="modal-content">

                <div class="modal-header bg-primary text-white">

                    <h5 class="modal-title">

                        <i class="bi bi-person-vcard"></i>

                        Detail Pegawai

                    </h5>

                    <button
                        type="button"
                        class="btn-close btn-close-white"
                        data-bs-dismiss="modal">
                    </button>

                </div>


                <div class="modal-body">

                    <!-- DATA PRIBADI -->

                    <h6 class="fw-bold text-primary mb-3">

                        <i class="bi bi-person"></i>
                        Data Pribadi

                    </h6>

                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="text-muted small">
                                Nama
                            </label>

                            <div class="fw-semibold">
                                ${pegawai.nama || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                NIK
                            </label>

                            <div>
                                ${pegawai.nik || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                No. KTP
                            </label>

                            <div>
                                ${pegawai.noKtp || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Jenis Kelamin
                            </label>

                            <div>
                                ${pegawai.lp || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Tempat / Tanggal Lahir
                            </label>

                            <div>
                                ${pegawai.ttl || "-"}
                            </div>

                        </div>


<!-- USIA -->
<div class="col-md-6">

    <label class="text-muted small">
        Usia
    </label>

    <div class="fw-semibold">
        ${pegawai.usia || "-"}
    </div>

</div>

                        <div class="col-md-6">

                            <label class="text-muted small">
                                Agama
                            </label>

                            <div>
                                ${pegawai.agama || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Suku
                            </label>

                            <div>
                                ${pegawai.suku || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Status Pernikahan
                            </label>

                            <div>
                                ${pegawai.statusPernikahan || "-"}
                            </div>

                        </div>

                                                <div class="col-md-12">

                            <label class="text-muted small">
                                Email
                            </label>

                            <div>
                                ${pegawai.email || "-"}
                            </div>

                        </div>

                         <div class="col-md-12">

                            <label class="text-muted small">
                                NPWP
                            </label>

                            <div>
                                ${pegawai.npwp || "-"}
                            </div>

                        </div>

                    </div>


                    <hr class="my-4">


                    <!-- DATA KEPEGAWAIAN -->

                    <h6 class="fw-bold text-primary mb-3">

                        <i class="bi bi-briefcase"></i>
                        Data Kepegawaian

                    </h6>


                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="text-muted small">
                                Unit
                            </label>

                            <div class="fw-semibold">
                                ${pegawai.unit || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Status Kepegawaian
                            </label>

                            <div>
                                ${pegawai.statusKepegawaian || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Jabatan
                            </label>

                            <div>
                                ${pegawai.jabatan || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Golongan
                            </label>

                            <div>
                                ${pegawai.gol || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Mulai Bekerja
                            </label>

                            <div>
                                ${pegawai.mulaiBekerja || "-"}
                            </div>

                        </div>


<!-- LAMA KERJA -->
<div class="col-md-6">

    <label class="text-muted small">
        Lama Kerja
    </label>

    <div class="fw-semibold">
        ${pegawai.lamaKerja || "-"}
    </div>

</div>

                        <div class="col-md-6">

                            <label class="text-muted small">
                                Tanggal SK
                            </label>

                            <div>
                                ${pegawai.tanggalSK || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Tanggal Pensiun
                            </label>

                            <div>
                                ${pegawai.tanggalPensiun || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                NUPTK
                            </label>

                            <div>
                                ${pegawai.nuptk || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Sertifikasi
                            </label>

                            <div>
                                ${pegawai.sertifikasi || "-"}
                            </div>

                        </div>

                    </div>


                    <hr class="my-4">


                    <!-- PENDIDIKAN -->

                    <h6 class="fw-bold text-primary mb-3">

                        <i class="bi bi-mortarboard"></i>
                        Pendidikan

                    </h6>


                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="text-muted small">
                                Pendidikan Terakhir
                            </label>

                            <div>
                                ${pegawai.pendidikanTerakhir || "-"}
                            </div>

                        </div>


                        <div class="col-md-6">

                            <label class="text-muted small">
                                Pendidikan
                            </label>

                            <div>
                                ${pegawai.pendidikan || "-"}
                            </div>

                        </div>


                        <div class="col-md-12">

                            <label class="text-muted small">
                                Universitas / Institusi
                            </label>

                            <div>
                                ${pegawai.universitas || "-"}
                            </div>

                        </div>


                    </div>

                </div>


                <div class="modal-footer">

                    <button
                        type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal">

                        Tutup

                    </button>

                </div>

            </div>

        </div>

    </div>

    `;


    // Hapus modal lama jika ada

    const modalLama =
        document.getElementById("modalDetailPegawai");

    if (modalLama) {
        modalLama.remove();
    }


    // Tambahkan modal ke body

    document.body.insertAdjacentHTML(
        "beforeend",
        modalHTML
    );


    // Tampilkan modal

    const modalElement =
        document.getElementById("modalDetailPegawai");

    const modal =
        new bootstrap.Modal(modalElement);

    modal.show();

}


// =====================================
// HITUNG USIA
// =====================================

function hitungUsia(tanggalLahir) {

    if (!tanggalLahir) {
        return "";
    }

    const lahir = new Date(tanggalLahir);
    const sekarang = new Date();

    let usia =
        sekarang.getFullYear() -
        lahir.getFullYear();

    const bulan =
        sekarang.getMonth() -
        lahir.getMonth();

    if (
        bulan < 0 ||
        (
            bulan === 0 &&
            sekarang.getDate() < lahir.getDate()
        )
    ) {
        usia--;
    }

    return usia + " tahun";
}


// =====================================
// HITUNG LAMA KERJA
// =====================================

function hitungLamaKerja(tanggalMulai) {

    if (!tanggalMulai) {
        return "";
    }

    const mulai = new Date(tanggalMulai);
    const sekarang = new Date();

    let tahun =
        sekarang.getFullYear() -
        mulai.getFullYear();

    let bulan =
        sekarang.getMonth() -
        mulai.getMonth();

    let hari =
        sekarang.getDate() -
        mulai.getDate();

    if (hari < 0) {
        bulan--;
    }

    if (bulan < 0) {
        tahun--;
        bulan += 12;
    }

    return (
        tahun +
        " tahun " +
        bulan +
        " bulan"
    );
}

// =====================================
// FORMAT TANGGAL UNTUK INPUT TYPE="DATE"
// =====================================

function formatTanggalInput(tanggal) {

    if (!tanggal) return "";

    tanggal = String(tanggal).trim();

    // Jika sudah format YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
        return tanggal;
    }

    // Format MM/DD/YYYY (Google Sheets)
    let m = tanggal.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) {
        return `${m[3]}-${m[1].padStart(2,"0")}-${m[2].padStart(2,"0")}`;
    }

    // Format MM-DD-YYYY
    m = tanggal.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (m) {
        return `${m[3]}-${m[1].padStart(2,"0")}-${m[2].padStart(2,"0")}`;
    }

    return "";
}

function loadTambahPegawai() {

    const content = document.getElementById("pageContent");

    if (!content) {
        console.error("Element #content tidak ditemukan");
        return;
    }

    content.innerHTML = `

        <div class="container-fluid">

            <!-- HEADER -->
            <div class="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h3 class="mb-1">
                        <i class="fa-solid fa-user-plus me-2"></i>
                        Tambah Pegawai
                    </h3>

                    <p class="text-muted mb-0">
                        Tambahkan data pegawai baru
                    </p>
                </div>

                <button
                    type="button"
                    class="btn btn-secondary"
                    onclick="loadPegawai()">

                    <i class="fa-solid fa-arrow-left me-2"></i>
                    Kembali

                </button>

            </div>


            <!-- FORM -->
            <div class="card shadow-sm">

                <div class="card-body">

                    <form id="formTambahPegawai">

                        <div class="row g-3">

                            <!-- UNIT -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Unit <span class="text-danger">*</span>
                                </label>

                                <select
                                    class="form-select"
                                    id="unit"
                                    required>

                                    <option value="">
                                        -- Pilih Unit --
                                    </option>

                                    <option value="TKK">TKK</option>
                                    <option value="SDK">SDK</option>
                                    <option value="SMPK">SMPK</option>
                                    <option value="SMAK">SMAK</option>
                                    <option value="SMKK">SMKK</option>
                                    <option value="SEKRETARIAT">
                                        SEKRETARIAT
                                    </option>

                                </select>

                            </div>


                            <!-- NO KTP -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    No. KTP
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="noKtp">

                            </div>


                            <!-- NAMA -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Nama Lengkap
                                    <span class="text-danger">*</span>
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="nama"
                                    required>

                            </div>


                            <!-- L/P -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    L/P
                                </label>

                                <select
                                    class="form-select"
                                    id="lp">

                                    <option value="">
                                        -- Pilih --
                                    </option>

                                    <option value="L">Laki-laki</option>
                                    <option value="P">Perempuan</option>

                                </select>

                            </div>


                            <!-- TEMPAT LAHIR -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Tempat Lahir
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="tempatLahir">

                            </div>


<!-- TANGGAL LAHIR -->
<div class="col-md-6">

    <label class="form-label">
        Tanggal Lahir
    </label>

    <input
        type="date"
        class="form-control"
        id="tanggalLahir">

</div>


<!-- USIA -->
<div class="col-md-6">

    <label class="form-label">
        Usia
    </label>

    <input
        type="text"
        class="form-control"
        id="usia"
        readonly
        placeholder="Otomatis">

</div>


                            <!-- AGAMA -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Agama
                                </label>

                                <select
                                    class="form-select"
                                    id="agama">

                                    <option value="">
                                        -- Pilih Agama --
                                    </option>

                                    <option>Kristen</option>
                                    <option>Katolik</option>
                                    <option>Islam</option>
                                    <option>Hindu</option>
                                    <option>Buddha</option>
                                    <option>Konghucu</option>

                                </select>

                            </div>


                            <!-- SUKU -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Suku
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="suku">

                            </div>


                            <!-- PENDIDIKAN TERAKHIR -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Pendidikan Terakhir
                                </label>

                                <select
                                    class="form-select"
                                    id="pendidikanTerakhir">

                                    <option value="">
                                        -- Pilih Pendidikan --
                                    </option>

                                    <option>SD</option>
                                    <option>SMP</option>
                                    <option>SMA</option>
                                    <option>SMK</option>
                                    <option>D1</option>
                                    <option>D2</option>
                                    <option>D3</option>
                                    <option>D4</option>
                                    <option>S1</option>
                                    <option>S2</option>
                                    <option>S3</option>

                                </select>

                            </div>


                            <div class="col-md-6">

                            <label class="form-label">
                              NIK
                            </label>

                            <input
                             type="text"
                            class="form-control"
                            id="nik"
                            autocomplete="off">

                            <small id="nikWarning" class="d-block mt-1"></small>

                             </div>


                            <!-- STATUS KEPEGAWAIAN -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Status Kepegawaian
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="statusKepegawaian">

                            </div>


                            <!-- STATUS PERNIKAHAN -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Status Pernikahan
                                </label>

                                <select
                                    class="form-select"
                                    id="statusPernikahan">

                                    <option value="">
                                        -- Pilih Status --
                                    </option>

                                    <option>Belum Menikah</option>
                                    <option>Menikah</option>
                                    <option>Cerai</option>
                                    <option>Cerai Mati</option>

                                </select>

                            </div>


<!-- MULAI BEKERJA -->
<div class="col-md-6">

    <label class="form-label">
        Mulai Bekerja
    </label>

    <input
        type="date"
        class="form-control"
        id="mulaiBekerja">

</div>


<!-- LAMA KERJA -->
<div class="col-md-6">

    <label class="form-label">
        Lama Kerja
    </label>

    <input
        type="text"
        class="form-control"
        id="lamaKerja"
        readonly
        placeholder="Otomatis">

</div>




                            <!-- TANGGAL SK -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Tanggal SK
                                </label>

                                <input
                                    type="date"
                                    class="form-control"
                                    id="tanggalSK">

                            </div>


                            <!-- GOL -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Golongan
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="gol">

                            </div>


                            <!-- TANGGAL PENSIUN -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Tanggal Pensiun
                                </label>

                                <input
                                    type="date"
                                    class="form-control"
                                    id="tanggalPensiun">

                            </div>


                            <!-- JABATAN -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Jabatan
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="jabatan">

                            </div>


                            <!-- NUPTK -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    NUPTK
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="nuptk">

                            </div>


                            <!-- SERTIFIKASI -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Sertifikasi
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="sertifikasi">

                            </div>


                            <!-- PENDIDIKAN -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Pendidikan
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="pendidikan">

                            </div>


                            <!-- UNIVERSITAS -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Universitas
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="universitas">

                            </div>

                            <!-- EMAIL -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    Email
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="email">

                            </div>

                            <!-- NPWP -->
                            <div class="col-md-6">

                                <label class="form-label">
                                    NPWP
                                </label>

                                <input
                                    type="text"
                                    class="form-control"
                                    id="npwp">

                            </div>

                        </div>


                        <!-- TOMBOL -->
                        <div class="d-flex justify-content-end gap-2 mt-4">

                            <button
                                type="button"
                                class="btn btn-secondary"
                                onclick="loadPegawai()">

                                Batal

                            </button>

                            <button
                                type="submit"
                                class="btn btn-primary">

                                <i class="fa-solid fa-floppy-disk me-2"></i>
                                Simpan

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    `;

    // =====================================
// OTOMATIS HITUNG USIA
// =====================================

const tanggalLahirInput =
    document.getElementById("tanggalLahir");

const usiaInput =
    document.getElementById("usia");

if (tanggalLahirInput && usiaInput) {

    tanggalLahirInput.addEventListener("change", function () {

        usiaInput.value =
            hitungUsia(this.value);

    });

}

// =====================================
// OTOMATIS HITUNG LAMA KERJA
// =====================================

const mulaiBekerjaInput =
    document.getElementById("mulaiBekerja");

const lamaKerjaInput =
    document.getElementById("lamaKerja");

if (mulaiBekerjaInput && lamaKerjaInput) {

    mulaiBekerjaInput.addEventListener("change", function () {

        lamaKerjaInput.value =
            hitungLamaKerja(this.value);

    });

}

// =====================================
// VALIDASI NIK REALTIME
// =====================================

const nikInput = document.getElementById("nik");
const nikWarning = document.getElementById("nikWarning");
const btnSimpan = document.querySelector('#formTambahPegawai button[type="submit"]');

if (nikInput && nikWarning && btnSimpan) {

    nikInput.addEventListener("input", function () {

        const nik = this.value.trim();

        // Kosong
        if (nik === "") {
            nikWarning.textContent = "";
            btnSimpan.disabled = false;
            return;
        }

        // Cek di dataPegawai
        const sudahAda = dataPegawai.some(function (pegawai) {
            return String(pegawai.nik || "").trim() === nik;
        });

        if (sudahAda) {

            nikWarning.innerHTML =
                '<span class="text-danger"><i class="bi bi-x-circle-fill me-1"></i>NIK sudah digunakan.</span>';

            btnSimpan.disabled = true;

        } else {

            nikWarning.innerHTML =
                '<span class="text-success"><i class="bi bi-check-circle-fill me-1"></i>NIK tersedia.</span>';

            btnSimpan.disabled = false;

        }

    });

}


document
    .getElementById("formTambahPegawai")
    .addEventListener("submit", async function(e) {

        e.preventDefault();

        // =====================================
        // TOMBOL SIMPAN
        // =====================================

        const tombolSimpan =
            this.querySelector('button[type="submit"]');

        tombolSimpan.disabled = true;
        tombolSimpan.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2"></span>
            Menyimpan...
        `;


        // =====================================
        // AMBIL DATA FORM
        // =====================================

        const formData = new FormData(this);

        const data = new URLSearchParams();

        formData.forEach((value, key) => {
            data.append(key, value);
        });


        // =====================================
        // KARENA FORM MENGGUNAKAN ID,
        // KITA MASUKKAN DATA SECARA MANUAL
        // =====================================

        data.set(
            "unit",
            document.getElementById("unit").value
        );

        data.set(
            "noKtp",
            document.getElementById("noKtp").value
        );

        data.set(
            "nama",
            document.getElementById("nama").value
        );

        data.set(
            "lp",
            document.getElementById("lp").value
        );

        data.set(
            "tempatLahir",
            document.getElementById("tempatLahir").value
        );

        data.set(
            "tanggalLahir",
            document.getElementById("tanggalLahir").value
        );

        data.set(
            "agama",
            document.getElementById("agama").value
        );

        data.set(
            "suku",
            document.getElementById("suku").value
        );

        data.set(
            "pendidikanTerakhir",
            document.getElementById("pendidikanTerakhir").value
        );

        data.set(
            "nik",
            document.getElementById("nik").value
        );

        data.set(
            "statusKepegawaian",
            document.getElementById("statusKepegawaian").value
        );

        data.set(
            "statusPernikahan",
            document.getElementById("statusPernikahan").value
        );

        data.set(
            "mulaiBekerja",
            document.getElementById("mulaiBekerja").value
        );

        data.set(
            "tanggalSK",
            document.getElementById("tanggalSK").value
        );

        data.set(
            "gol",
            document.getElementById("gol").value
        );

        data.set(
            "tanggalPensiun",
            document.getElementById("tanggalPensiun").value
        );

        data.set(
            "jabatan",
            document.getElementById("jabatan").value
        );

        data.set(
            "nuptk",
            document.getElementById("nuptk").value
        );

        data.set(
            "sertifikasi",
            document.getElementById("sertifikasi").value
        );

        data.set(
            "pendidikan",
            document.getElementById("pendidikan").value
        );

        data.set(
            "universitas",
            document.getElementById("universitas").value
        );

                data.set(
            "email",
            document.getElementById("email").value
        );

                data.set(
            "npwp",
            document.getElementById("npwp").value
        );

// =====================================
// HITUNG USIA & LAMA KERJA
// =====================================

const tanggalLahir =
    document.getElementById("tanggalLahir").value;

const mulaiBekerja =
    document.getElementById("mulaiBekerja").value;


const usia =
    hitungUsia(tanggalLahir);

const lamaKerja =
    hitungLamaKerja(mulaiBekerja);


data.set("usia", usia);

data.set("lamaKerja", lamaKerja);


        // =====================================
        // KIRIM KE GOOGLE APPS SCRIPT
        // =====================================

        try {

            const response = await fetch(API_PEGAWAI, {

                method: "POST",

                body: data

            });


            const hasil = await response.json();

            console.log("RESPONSE GOOGLE APPS SCRIPT:", hasil);


            // =====================================
            // CEK HASIL
            // =====================================

            if (!hasil.success) {

                throw new Error(
                    hasil.message || "Gagal menyimpan data."
                );

            }


            // =====================================
            // BERHASIL
            // =====================================

            alert(
                "Data pegawai berhasil disimpan ke Google Sheets."
            );


            // Kembali ke halaman Data Pegawai

            loadPegawai();


        }

        catch (error) {

            console.error(
                "ERROR SIMPAN PEGAWAI:",
                error
            );

            alert(
                "Gagal menyimpan data pegawai.\n\n" +
                error.message
            );

            tombolSimpan.disabled = false;

            tombolSimpan.innerHTML = `
                <i class="fa-solid fa-floppy-disk me-2"></i>
                Simpan
            `;

        }

    });

}

function editPegawai(index) {

    async function simpanEditPegawai(pegawai, modal) {

            // Konfirmasi dulu
    if (!window.confirm("Apakah Anda yakin ingin menyimpan perubahan data pegawai ini?")) {
        return;
    }

    const btn = document.getElementById("btnSimpanEdit");
    

    btn.disabled = true;
    btn.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2"></span>Menyimpan...';

    const data = new URLSearchParams();

    data.set("action", "update");
    data.set("unit", pegawai.unit);
    data.set("nikLama", pegawai.nik);

    data.set("nama", document.getElementById("editNama").value);
    data.set("nik", document.getElementById("editNik").value);
    data.set("noKtp", document.getElementById("editNoKtp").value);
    data.set("lp", document.getElementById("editLp").value);

    data.set("tempatLahir", document.getElementById("editTempatLahir").value);
    data.set("tanggalLahir", document.getElementById("editTanggalLahir").value);

    data.set("usia", document.getElementById("editUsia").value);
    data.set("agama", document.getElementById("editAgama").value);
    data.set("suku", document.getElementById("editSuku").value);
    data.set("pendidikanTerakhir", document.getElementById("editPendidikanTerakhir").value);

    data.set("statusKepegawaian", document.getElementById("editStatusKepegawaian").value);
    data.set("statusPernikahan", document.getElementById("editStatusPernikahan").value);

    data.set("mulaiBekerja", document.getElementById("editMulaiBekerja").value);
    data.set("lamaKerja", document.getElementById("editLamaKerja").value);

    data.set("tanggalSK", document.getElementById("editTanggalSK").value);
    data.set("gol", document.getElementById("editGol").value);
    data.set("tanggalPensiun", document.getElementById("editTanggalPensiun").value);

    data.set("jabatan", document.getElementById("editJabatan").value);
    data.set("nuptk", document.getElementById("editNuptk").value);
    data.set("sertifikasi", document.getElementById("editSertifikasi").value);

    data.set("pendidikan", document.getElementById("editPendidikan").value);
    data.set("universitas", document.getElementById("editUniversitas").value);

    data.set("email", document.getElementById("editEmail").value);
    data.set("npwp", document.getElementById("editNPWP").value);

    try {

        const response = await fetch(API_PEGAWAI, {
            method: "POST",
            body: data
        });

        const hasil = await response.json();

        if (!hasil.success) {
            throw new Error(hasil.message);
        }

        alert("Data pegawai berhasil diperbarui.");

        modal.hide();

        getPegawai();

    } catch (err) {

        alert("Gagal memperbarui data.\n\n" + err.message);

    } finally {

        btn.disabled = false;
        btn.innerHTML =
            '<i class="bi bi-floppy me-1"></i>Simpan Perubahan';

    }

}

    const pegawai = dataPegawai[index];

    if (!pegawai) {
        alert("Data pegawai tidak ditemukan.");
        return;
    }

    const ttl = String(pegawai.ttl || "").split(",");

    const tempatLahir = ttl[0] ? ttl[0].trim() : "";
    const tanggalLahir = ttl[1] ? ttl[1].trim() : "";

    const tanggalLahirInput = pegawai.tanggalLahirISO || "";
    const mulaiBekerjaInput = pegawai.mulaiBekerjaISO || "";
    const tanggalSKInput = pegawai.tanggalSKISO || "";
    const tanggalPensiunInput = pegawai.tanggalPensiunISO || "";

    const modalHTML = `

    <div class="modal fade" id="modalEditPegawai" tabindex="-1">

        <div class="modal-dialog modal-lg">

            <div class="modal-content">

                <div class="modal-header bg-warning">

                    <h5 class="modal-title">
                        <i class="bi bi-pencil-square me-2"></i>
                        Edit Pegawai
                    </h5>

                    <button type="button"
                            class="btn-close"
                            data-bs-dismiss="modal">
                    </button>

                </div>

                <div class="modal-body">

                    <div class="row g-3">

    <!-- Nama -->
    <div class="col-md-6">
        <label class="form-label">Nama</label>
        <input id="editNama"
               type="text"
               class="form-control"
               value="${pegawai.nama || ""}">
    </div>

    <!-- NIK -->
    <div class="col-md-6">
        <label class="form-label">NIK</label>
        <input id="editNik"
               type="text"
               class="form-control"
               value="${pegawai.nik || ""}">
    </div>

    <!-- Tempat Lahir -->
    <div class="col-md-6">
    <label class="form-label">Tempat Lahir</label>
    <input id="editTempatLahir"
           type="text"
           class="form-control"
           value="${tempatLahir}">
    </div>

    <!-- Tanggal Lahir -->
    <div class="col-md-6">
    <label class="form-label">Tanggal Lahir</label>
    <input id="editTanggalLahir"
       type="date"
       class="form-control"
       value="${pegawai.tanggalLahirISO || ""}">
    </div>

    <!-- Usia -->
<div class="col-md-6">
    <label class="form-label">Usia</label>
    <input id="editUsia"
           type="text"
           class="form-control"
           value="${pegawai.usia || ""}"
           readonly>
</div>

    <!-- Agama -->
    <div class="col-md-6">
        <label class="form-label">Agama</label>
        <input id="editAgama"
               type="text"
               class="form-control"
               value="${pegawai.agama || ""}">
    </div>

    <!-- Suku -->
    <div class="col-md-6">
        <label class="form-label">Suku</label>
        <input id="editSuku"
               type="text"
               class="form-control"
               value="${pegawai.suku || ""}">
    </div>

    <!-- Status Pernikahan -->
    <div class="col-md-6">
        <label class="form-label">Status Pernikahan</label>

        <select id="editStatusPernikahan"
                class="form-select">

            <option value="">-- Pilih Status --</option>

            <option value="Belum Menikah"
                ${pegawai.statusPernikahan === "Belum Menikah" ? "selected" : ""}>
                Belum Menikah
            </option>

            <option value="Menikah"
                ${pegawai.statusPernikahan === "Menikah" ? "selected" : ""}>
                Menikah
            </option>

            <option value="Cerai"
                ${pegawai.statusPernikahan === "Cerai" ? "selected" : ""}>
                Cerai
            </option>

            <option value="Cerai Mati"
                ${pegawai.statusPernikahan === "Cerai Mati" ? "selected" : ""}>
                Cerai Mati
            </option>

        </select>

    </div>

    </div>

    <hr class="my-4">

    <h6 class="fw-bold text-primary mb-3">
        <i class="bi bi-briefcase me-2"></i>
        Data Kepegawaian
    </h6>

    <div class="row g-3">

        <div class="col-md-6">
            <label class="form-label">Unit</label>
            <input id="editUnit"
                   type="text"
                   class="form-control"
                   value="${pegawai.unit || ""}"
                   readonly>
        </div>

        <div class="col-md-6">
            <label class="form-label">Status Kepegawaian</label>
            <input id="editStatusKepegawaian"
                   type="text"
                   class="form-control"
                   value="${pegawai.statusKepegawaian || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Jabatan</label>
            <input id="editJabatan"
                   type="text"
                   class="form-control"
                   value="${pegawai.jabatan || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Golongan</label>
            <input id="editGol"
                   type="text"
                   class="form-control"
                   value="${pegawai.gol || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Mulai Bekerja</label>
           <input id="editMulaiBekerja"
                  type="date"
                  class="form-control"
                  value="${pegawai.mulaiBekerjaISO || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Lama Kerja</label>
            <input id="editLamaKerja"
                   type="text"
                   class="form-control"
                   value="${pegawai.lamaKerja || ""}"
                   readonly>
        </div>

    </div>

    <hr class="my-4">

    <h6 class="fw-bold text-primary mb-3">
        <i class="bi bi-mortarboard me-2"></i>
        Data Pendukung
    </h6>

    <div class="row g-3">

        <div class="col-md-6">
            <label class="form-label">No. KTP</label>
            <input id="editNoKtp"
                   type="text"
                   class="form-control"
                   value="${pegawai.noKtp || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Jenis Kelamin</label>
            <select id="editLp" class="form-select">
                <option value="">-- Pilih --</option>
                <option value="L" ${pegawai.lp === "L" ? "selected" : ""}>Laki-laki</option>
                <option value="P" ${pegawai.lp === "P" ? "selected" : ""}>Perempuan</option>
            </select>
        </div>

        <div class="col-md-6">
            <label class="form-label">Pendidikan Terakhir</label>
            <input id="editPendidikanTerakhir"
                   type="text"
                   class="form-control"
                   value="${pegawai.pendidikanTerakhir || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Tanggal SK</label>
            <input id="editTanggalSK"
                   type="date"
                   class="form-control"
                   value="${pegawai.tanggalSKISO || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Tanggal Pensiun</label>
            <input id="editTanggalPensiun"
                   type="date"
                   class="form-control"
                   value="${tanggalPensiunInput}">
        </div>

        <div class="col-md-6">
            <label class="form-label">NUPTK</label>
            <input id="editNuptk"
                   type="text"
                   class="form-control"
                   value="${pegawai.nuptk || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Sertifikasi</label>
            <input id="editSertifikasi"
                   type="text"
                   class="form-control"
                   value="${pegawai.sertifikasi || ""}">
        </div>

        <div class="col-md-6">
            <label class="form-label">Pendidikan</label>
            <input id="editPendidikan"
                   type="text"
                   class="form-control"
                   value="${pegawai.pendidikan || ""}">
        </div>

        <div class="col-md-12">
            <label class="form-label">Universitas</label>
            <input id="editUniversitas"
                   type="text"
                   class="form-control"
                   value="${pegawai.universitas || ""}">
        </div>

            <div class="col-md-12">
            <label class="form-label">Email</label>
            <input id="editEmail"
                   type="text"
                   class="form-control"
                   value="${pegawai.email || ""}">
        </div>

            <div class="col-md-12">
            <label class="form-label">NPWP</label>
            <input id="editNPWP"
                   type="text"
                   class="form-control"
                   value="${pegawai.npwp || ""}">
        </div>

    </div>

</div>

<div class="modal-footer">

    <button type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal">
        Batal
    </button>

    <button type="button"
            class="btn btn-primary"
            id="btnSimpanEdit">
        <i class="bi bi-floppy me-1"></i>
        Simpan Perubahan
    </button>

</div>

            </div>

        </div>

    </div>`;

    const modalLama = document.getElementById("modalEditPegawai");
    if (modalLama) modalLama.remove();

    document.body.insertAdjacentHTML("beforeend", modalHTML);

    const modal = new bootstrap.Modal(
        document.getElementById("modalEditPegawai")
    );

    modal.show();

    // =====================================
// OTOMATIS HITUNG USIA DI FORM EDIT
// =====================================

document.getElementById("editTanggalLahir")
    .addEventListener("change", function () {

        document.getElementById("editUsia").value =
            hitungUsia(this.value);

    });

// =====================================
// OTOMATIS HITUNG LAMA KERJA DI FORM EDIT
// =====================================

document.getElementById("editMulaiBekerja")
    .addEventListener("change", function () {

        document.getElementById("editLamaKerja").value =
            hitungLamaKerja(this.value);

    });

document.getElementById("btnSimpanEdit")
    .addEventListener("click", function () {
        simpanEditPegawai(pegawai, modal);
    });

    document.getElementById("btnSimpanEdit")
    .addEventListener("click", function () {
        simpanEditPegawai(pegawai, modal);
    });
}