// =====================================
// DATA SURAT - PORTAL SDM
// =====================================

// URL Google Apps Script SURAT
const API_SURAT =
    "https://script.google.com/macros/s/AKfycbzF5JO1zSu93k9lRR6tIJ_tweOfvEMaBlqCs7cwtbS2B-II9wDSKwFgKESzPbLJz9AF/exec";

console.log("API SURAT:", API_SURAT);


// =====================================
// DATA SURAT
// =====================================

let dataSurat = [];
let dataRiwayatSurat = [];


// =====================================
// AMBIL DATA SURAT DARI API
// =====================================

async function getDataSurat() {

    try {

        console.log("Mengambil data surat...");

        const response = await fetch(API_SURAT, {
            method: "GET",
            redirect: "follow",
            cache: "no-store"
        });

        console.log(
            "STATUS API SURAT:",
            response.status
        );

        console.log(
            "OK:",
            response.ok
        );

        if (!response.ok) {

            throw new Error(
                "HTTP Error: " + response.status
            );

        }

        console.log(
    "STATUS RESPONSE:",
    response.status
);

const responseText =
    await response.text();

console.log(
    "RESPONSE API:",
    responseText
);

const hasil =
    JSON.parse(responseText);


        console.log(
            "HASIL API SURAT:",
            hasil
        );


        // =====================================
        // CEK RESPONSE
        // =====================================

        if (!hasil.success) {

            throw new Error(
                hasil.message ||
                "API Surat gagal mengambil data."
            );

        }


        // =====================================
        // SIMPAN DATA
        // =====================================

        dataSurat =
            Array.isArray(hasil.surat)
                ? hasil.surat
                : [];


        dataRiwayatSurat =
            Array.isArray(hasil.riwayat)
                ? hasil.riwayat
                : [];


        // =====================================
        // DEBUG
        // =====================================

        console.log(
            "DATA SURAT:",
            dataSurat
        );

        console.log(
            "RIWAYAT SURAT:",
            dataRiwayatSurat
        );

        console.log(
            "JUMLAH SURAT:",
            dataSurat.length
        );

        console.log(
            "JUMLAH RIWAYAT:",
            dataRiwayatSurat.length
        );


        // =====================================
        // TAMPILKAN DATA
        // =====================================

        renderSurat();


    }
    catch (error) {

        console.error(
            "ERROR DATA SURAT:",
            error
        );


        const tbody =
            document.getElementById("suratBody");


        if (tbody) {

            tbody.innerHTML = `

                <tr>

                    <td
                        colspan="11"
                        class="text-center text-danger py-4">

                        <i class="bi bi-exclamation-triangle me-2"></i>

                        Gagal mengambil data surat.

                    </td>

                </tr>

            `;

        }

    }

}


// =====================================
// MEMBUKA HALAMAN TANDA TERIMA SURAT
// =====================================

function loadSurat() {

    console.log(
        "=== LOAD SURAT BERHASIL DIPANGGIL ==="
    );


    const content =
        document.getElementById("pageContent");


    if (!content) {

        console.error(
            "Element #pageContent tidak ditemukan."
        );

        return;

    }


    content.innerHTML = `

        <div class="container-fluid">

            <div class="card shadow-sm">

                <div class="card-body">


                    <!-- ================================= -->
                    <!-- HEADER -->
                    <!-- ================================= -->

                    <div
                        class="d-flex justify-content-between align-items-center mb-4">

                        <div>

                            <h3 class="fw-bold mb-1">

                                <i
                                    class="fa-solid fa-file-signature me-2">
                                </i>

                                Tanda Terima Surat

                            </h3>


                            <small class="text-muted">

                                Tahun Ajaran 2026/2027

                            </small>

                        </div>


                        <div class="d-flex gap-2">

                            <button
                            type="button"
                            class="btn btn-success"
                            onclick="pengembalianSurat()">

                            <i class="bi bi-arrow-return-left me-2"></i>

                            Pengembalian Surat

                            </button>


                            <button
                            type="button"
                            class="btn btn-primary"
                            onclick="tambahSurat()">

                            <i class="bi bi-plus-circle me-2"></i>

                            Tambah Surat

                            </button>

                            </div>

                    </div>


                    <!-- ================================= -->
                    <!-- SEARCH & FILTER -->
                    <!-- ================================= -->

                    <div class="row mb-3 g-2">


                        <!-- SEARCH -->

                        <div class="col-md-5">

                            <div class="input-group">

                                <span
                                    class="input-group-text">

                                    <i
                                        class="bi bi-search">
                                    </i>

                                </span>


                                <input
                                    id="searchSurat"
                                    type="text"
                                    class="form-control"
                                    placeholder="Cari No. Surat atau Nama Surat...">

                            </div>

                        </div>


                        <!-- FILTER UNIT -->

                        <div class="col-md-3">

                            <select
                                id="filterUnitSurat"
                                class="form-select">

                                <option value="">
                                    Semua Unit
                                </option>

                                <option value="TKK">
                                    TKK
                                </option>

                                <option value="SDK">
                                    SDK
                                </option>

                                <option value="SMPK">
                                    SMPK
                                </option>

                                <option value="SMAK">
                                    SMAK
                                </option>

                                <option value="SMKK">
                                    SMKK
                                </option>

                                <option value="SEKRETARIAT">
                                    SEKRETARIAT
                                </option>

                               <option value="ALL UNIT">
                                     All Unit
                                </option>

                            </select>

                        </div>

                    </div>


                    <!-- ================================= -->
                    <!-- TABEL -->
                    <!-- ================================= -->

                    <div class="table-responsive">

                        <table
                            class="table table-bordered table-hover align-middle">

                            <thead class="table-primary">

                                <tr>

                                    <th width="50">
                                        No
                                    </th>

                                    <th>
                                        No. Surat
                                    </th>

                                    <th>
                                        Nama Surat
                                    </th>

                                    <th>
                                        Unit Pengirim
                                    </th>

                                    <th>
                                        Ketua
                                    </th>

                                    <th>
                                        Sekretaris
                                    </th>

                                    <th>
                                        SARPRAS
                                    </th>

                                    <th>
                                        Pendidikan
                                    </th>

                                    <th>
                                        SDM
                                    </th>

                                    <th>
                                        Penasehat
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th width="100">
                                        Aksi
                                    </th>

                                </tr>

                            </thead>


                            <tbody id="suratBody">

                                <tr>

                                    <td
                                        colspan="11"
                                        class="text-center">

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


    // =====================================
    // AMBIL DATA
    // =====================================

    getDataSurat();

}


// =====================================
// FORMAT RIWAYAT PENGURUS
// =====================================

function formatRiwayatPengurus(
    noSurat,
    namaPengurus
) {

    const riwayat =
        dataRiwayatSurat.filter(function(item) {

            return (

                String(item.noSurat)
                    .trim() ===
                String(noSurat)
                    .trim()

                &&

                String(item.pengurus)
                    .trim()
                    .toLowerCase() ===

                String(namaPengurus)
                    .trim()
                    .toLowerCase()

            );

        });


    // =====================================
    // BELUM PERNAH DIKIRIM
    // =====================================

    if (riwayat.length === 0) {

        return "-";

    }


    let hasil = "";


    // =====================================
    // TAMPILKAN RIWAYAT
    // =====================================

    riwayat.forEach(function(item) {

        const kirim =
            item.tanggalKirim || "-";


        const kembali =
            String(
                item.tanggalKembali || ""
            ).trim();


        hasil += `

            <div class="mb-1">

                <div>

                    <small class="text-muted">
                        Kirim:
                    </small>

                    ${kirim}

                </div>


                <div>

                    <small class="text-muted">
                        Kembali:
                    </small>

                    ${
                        kembali

                        ? kembali

                        : `
                            <span
                                class="text-warning fw-semibold">

                                Masih di sini

                            </span>
                        `
                    }

                </div>

            </div>

        `;

    });


    return hasil;

}


// =====================================
// STATUS SURAT
// =====================================

function getStatusSurat(noSurat) {

    const riwayat =
        dataRiwayatSurat.filter(function(item) {

            return String(item.noSurat)
                .trim() ===
                String(noSurat)
                .trim();

        });


    // Belum pernah dikirim

    if (riwayat.length === 0) {

        return `
            <span class="text-muted">
                Belum dikirim
            </span>
        `;

    }


    // Riwayat terakhir

    const terakhir =
        riwayat[riwayat.length - 1];


    const tanggalKembali =
        String(
            terakhir.tanggalKembali || ""
        ).trim();


    const pengurus =
        String(
            terakhir.pengurus || "-"
        ).trim();


    // Masih berada di pengurus

    if (tanggalKembali === "") {

        return `

            <span
                class="text-warning fw-semibold">

                🟡 Sedang di ${pengurus}

            </span>

        `;

    }


    // Sudah dikembalikan

    return `

        <span class="text-success">

            🟢 Sudah dikembalikan

        </span>

    `;

}



// =====================================
// EVENT SEARCH & FILTER
// =====================================

document.addEventListener("input", function(e) {
    if (e.target && e.target.id === "searchSurat") {
        renderSurat();
    }
});

document.addEventListener("change", function(e) {
    if (e.target && e.target.id === "filterUnitSurat") {
        renderSurat();
    }
});

// =====================================
// HELPER
// =====================================

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function normalisasiTanggalSurat(tanggal) {
    if (!tanggal) return "";

    const nilai = String(tanggal).trim();

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(nilai)) {
        const bagian = nilai.split("/");
        return `${bagian[2]}-${bagian[1]}-${bagian[0]}`;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(nilai)) {
        return nilai;
    }

    if (/^\d{4}-\d{2}-\d{2}T/.test(nilai)) {
        return nilai.substring(0, 10);
    }

    return nilai;
}

function getSuratUnik() {
    const map = new Map();

    dataSurat.forEach(function(surat) {
        const no = String(surat.noSurat ?? "").trim();
        if (!no) return;

        const key = no.toLowerCase();
        if (!map.has(key)) {
            map.set(key, surat);
        }
    });

    return Array.from(map.values());
}

function getRiwayatSurat(noSurat) {
    const key = String(noSurat ?? "").trim().toLowerCase();

    return dataRiwayatSurat.filter(function(item) {
        return String(item.noSurat ?? "").trim().toLowerCase() === key;
    });
}

function getRiwayatTerakhir(noSurat, pengurus) {
    const no = String(noSurat ?? "").trim().toLowerCase();
    const tujuan = String(pengurus ?? "").trim().toLowerCase();

    const riwayat = dataRiwayatSurat.filter(function(item) {
        return (
            String(item.noSurat ?? "").trim().toLowerCase() === no &&
            String(item.pengurus ?? "").trim().toLowerCase() === tujuan
        );
    });

    return riwayat.length ? riwayat[riwayat.length - 1] : null;
}

function formatStatusPengurus(noSurat, pengurus) {
    const terakhir = getRiwayatTerakhir(noSurat, pengurus);

    if (!terakhir) {
        return '<span class="text-muted">-</span>';
    }

    const kembali = String(terakhir.tanggalKembali ?? "").trim();

    if (!kembali) {
        return `
            <span class="text-warning fw-semibold">
                🟡 Sedang di ${escapeHtml(pengurus)}
            </span>
        `;
    }

    return `
        <span class="text-success fw-semibold">
            🟢 Sudah kembali
        </span>
    `;
}

function getStatusSurat(noSurat) {
    const riwayat = getRiwayatSurat(noSurat);

    if (!riwayat.length) {
        return '<span class="text-muted">Belum dikirim</span>';
    }

    const terakhir = riwayat[riwayat.length - 1];
    const kembali = String(terakhir.tanggalKembali ?? "").trim();
    const pengurus = String(terakhir.pengurus ?? "-").trim();

    if (!kembali) {
        return `
            <span class="text-warning fw-semibold">
                🟡 Sedang di ${escapeHtml(pengurus)}
            </span>
        `;
    }

    return '<span class="text-success fw-semibold">🟢 Sudah dikembalikan</span>';
}

function formatRiwayatPengurus(noSurat, namaPengurus) {
    const riwayat = dataRiwayatSurat.filter(function(item) {
        return (
            String(item.noSurat ?? "").trim() === String(noSurat ?? "").trim() &&
            String(item.pengurus ?? "").trim().toLowerCase() ===
                String(namaPengurus ?? "").trim().toLowerCase()
        );
    });

    if (!riwayat.length) return "-";

    return riwayat.map(function(item) {
        const kembali = String(item.tanggalKembali ?? "").trim();

        return `
            <div class="mb-1">
                <div>
                    <small class="text-muted">Kirim:</small>
                    ${escapeHtml(item.tanggalKirim || "-")}
                </div>
                <div>
                    <small class="text-muted">Kembali:</small>
                    ${
                        kembali
                            ? escapeHtml(kembali)
                            : '<span class="text-warning fw-semibold">Masih di sini</span>'
                    }
                </div>
            </div>
        `;
    }).join("");

}

// =====================================
// MEMBUKA HALAMAN TANDA TERIMA SURAT
// =====================================

function loadSurat() {
    console.log("=== LOAD SURAT ===");

    const content = document.getElementById("pageContent");
    if (!content) {
        console.error("Element #pageContent tidak ditemukan.");
        return;
    }

    content.innerHTML = `
        <div class="container-fluid">
            <div class="card shadow-sm">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h3 class="fw-bold mb-1">
                                <i class="fa-solid fa-file-signature me-2"></i>
                                Tanda Terima Surat
                            </h3>
                            <small class="text-muted">Tahun Ajaran 2026/2027</small>
                        </div>

                        <div class="d-flex gap-2">
                            <button type="button" class="btn btn-success" onclick="pengembalianSurat()">
                                <i class="bi bi-arrow-return-left me-2"></i>
                                Pengembalian Surat
                            </button>
                            <button type="button" class="btn btn-primary" onclick="tambahSurat()">
                                <i class="bi bi-plus-circle me-2"></i>
                                Tambah Surat
                            </button>
                        </div>
                    </div>

                    <div class="row mb-3 g-2">
                        <div class="col-md-5">
                            <div class="input-group">
                                <span class="input-group-text"><i class="bi bi-search"></i></span>
                                <input id="searchSurat" type="text" class="form-control"
                                    placeholder="Cari No. Surat atau Nama Surat...">
                            </div>
                        </div>

                        <div class="col-md-3">
                            <select id="filterUnitSurat" class="form-select">
                                <option value="">Semua Unit</option>
                                <option value="TKK">TKK</option>
                                <option value="SDK">SDK</option>
                                <option value="SMPK">SMPK</option>
                                <option value="SMAK">SMAK</option>
                                <option value="SMKK">SMKK</option>
                                <option value="SEKRETARIAT">SEKRETARIAT</option>
                                <option value="ALL UNIT">ALL UNIT</option>
                            </select>
                        </div>
                    </div>

                    <div class="table-responsive">
                        <table class="table table-bordered table-hover align-middle">
                            <thead class="table-primary">
                                <tr>
                                    <th width="50" class="text-center">No</th>
                                    <th>No. Surat</th>
                                    <th>Nama Surat</th>
                                    <th>Unit Pengirim</th>
                                    <th>Ketua</th>
                                    <th>Sekretaris</th>
                                    <th>SARPRAS</th>
                                    <th>Pendidikan</th>
                                    <th>SDM</th>
                                    <th>Penasehat</th>
                                    <th>Status</th>
                                    <th width="100">Aksi</th>
                                </tr>
                            </thead>
                            <tbody id="suratBody">
                                <tr>
                                    <td colspan="11" class="text-center py-4">Memuat data...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;

    getDataSurat();
}

// =====================================
// RENDER TABEL SURAT
// =====================================

function renderSurat() {
    const tbody = document.getElementById("suratBody");
    if (!tbody) return;

    const searchElement = document.getElementById("searchSurat");
    const filterElement = document.getElementById("filterUnitSurat");

    const keyword = searchElement
        ? searchElement.value.trim().toLowerCase()
        : "";

    const filterUnit = filterElement
        ? filterElement.value.trim().toLowerCase()
        : "";

    let daftar = getSuratUnik().filter(function(surat) {
        const no = String(surat.noSurat ?? "").toLowerCase();
        const nama = String(surat.namaSurat ?? "").toLowerCase();
        const unit = String(surat.unitPengirim ?? "").trim().toLowerCase();

        if (keyword && !no.includes(keyword) && !nama.includes(keyword)) {
            return false;
        }

        if (filterUnit && unit !== filterUnit) {
            return false;
        }

        return true;
    });

    if (!daftar.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="11" class="text-center text-muted py-4">
                    <i class="bi bi-inbox fs-3 d-block mb-2"></i>
                    Tidak ada data surat.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = daftar.map(function(surat, index) {
        const no = escapeHtml(surat.noSurat || "-");
        const nama = escapeHtml(surat.namaSurat || "-");
        const unit = escapeHtml(surat.unitPengirim || "-");

        return `
            <tr>
                <td class="text-center">${index + 1}</td>
                <td><strong>${no}</strong></td>
                <td>${nama}</td>
                <td>${unit}</td>
                <td>${formatStatusPengurus(surat.noSurat, "Ketua")}</td>
                <td>${formatStatusPengurus(surat.noSurat, "Sekretaris")}</td>
                <td>${formatStatusPengurus(surat.noSurat, "SARPRAS")}</td>
                <td>${formatStatusPengurus(surat.noSurat, "Pendidikan")}</td>
                <td>${formatStatusPengurus(surat.noSurat, "SDM")}</td>
                <td>${formatStatusPengurus(surat.noSurat, "Penasehat")}</td>
                <td>${getStatusSurat(surat.noSurat)}</td>
                <td class="text-center">
                   <button
                    type="button"
                    class="btn btn-sm btn-outline-primary btn-detail"
                    data-no-surat="${escapeHtml(String(surat.noSurat))}">

                     <i class="bi bi-eye me-1"></i>Detail

                     </button>
                </td>
            </tr>
        `;
    }).join("");
     // =====================================
    // EVENT TOMBOL DETAIL
    // =====================================

    tbody.querySelectorAll(".btn-detail").forEach(
        function(button) {

            button.addEventListener(
                "click",
                function() {

                    const noSurat =
                        this.dataset.noSurat;

                    console.log(
                        "DETAIL DIKLIK:",
                        noSurat
                    );

                    detailSurat(noSurat);

                }
            );

        }
    );

}
// =====================================
// FORM INPUT BATCH SURAT
// =====================================
function tambahSurat() {
    const content = document.getElementById("pageContent");
    if (!content) return;

    content.innerHTML = `
        <div class="container-fluid">
            <div class="card shadow-sm">
                <div class="card-body">
                  <div class="d-flex justify-content-between align-items-center mb-4">
    <div>
        <h3 class="fw-bold mb-1">
            <i class="bi bi-file-earmark-plus me-2"></i>
            Tambah Surat
        </h3>

        <small class="text-muted">
            Tanda Terima Surat Tahun Ajaran 2026/2027
        </small>
    </div>

    <div class="d-flex gap-2">

        <button
            type="button"
            class="btn btn-primary"
            onclick="cetakTandaTerima()">

            <i class="bi bi-printer me-1"></i>
            Cetak Tanda Terima

        </button>

        <button
            type="button"
            class="btn btn-secondary"
            onclick="loadSurat()">

            <i class="bi bi-arrow-left me-1"></i>
            Kembali

        </button>

    </div>
</div>

                    <div class="card border mb-4">
                        <div class="card-header fw-semibold">
                            <i class="bi bi-send me-2"></i>Pengiriman Surat
                        </div>
                        <div class="card-body">
                            <div class="row g-3">
                                <div class="col-md-5">
                                    <label class="form-label fw-semibold">
                                        Tanggal Surat/Kirim <span class="text-danger">*</span>
                                    </label>
                                    <input type="date" id="batchTanggalKirim" class="form-control">
                                </div>

                                <div class="col-md-5">
                                    <label class="form-label fw-semibold">
                                        Pengurus Tujuan <span class="text-danger">*</span>
                                    </label>
                                    <select id="batchPengurusTujuan" class="form-select">
                                        <option value="">Pilih Pengurus</option>
                                        <option value="Ketua">Ketua</option>
                                        <option value="Sekretaris">Sekretaris</option>
                                        <option value="SARPRAS">SARPRAS</option>
                                        <option value="Pendidikan">Pendidikan</option>
                                        <option value="SDM">SDM</option>
                                        <option value="Penasehat">Penasehat</option>
                                    </select>
                                </div>

                                <div class="col-md-2">
                                    <label class="form-label fw-semibold">Jumlah Surat</label>
                                    <div class="form-control bg-light" id="jumlahSuratBatch">0 surat baru</div>
                                </div>
                            </div>

                            <div id="infoTandaTerima" class="mt-3"></div>
                        </div>
                    </div>

                    <div class="card border mb-4">
                        <div class="card-header fw-semibold">
                            <i class="bi bi-list-ul me-2"></i>Daftar Surat
                        </div>
                        <div class="card-body">
                            <div class="table-responsive">
                                <table class="table table-bordered align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th width="60" class="text-center">No.</th>
                                            <th width="180">No. Surat <span class="text-danger">*</span></th>
                                            <th>Nama Surat <span class="text-danger">*</span></th>
                                            <th width="200">Unit Pengirim <span class="text-danger">*</span></th>
                                            <th width="80" class="text-center">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody id="batchSuratBody"></tbody>
                                </table>
                            </div>

                            <button type="button" class="btn btn-outline-primary" onclick="tambahBarisSurat()">
                                <i class="bi bi-plus-circle me-1"></i>Tambah Baris
                            </button>
                        </div>
                    </div>

                    <div class="d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-secondary" onclick="loadSurat()">Batal</button>
                        <button type="button" class="btn btn-primary" onclick="validasiBatchSurat()">
                            <i class="bi bi-save me-1"></i>Simpan Surat
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    const tanggal = document.getElementById("batchTanggalKirim");
    const pengurus = document.getElementById("batchPengurusTujuan");

    if (tanggal) tanggal.addEventListener("change", muatTandaTerimaAktif);
    if (pengurus) pengurus.addEventListener("change", muatTandaTerimaAktif);

    tambahBarisSurat();
}

function muatTandaTerimaAktif() {
    const tanggalElement = document.getElementById("batchTanggalKirim");
    const pengurusElement = document.getElementById("batchPengurusTujuan");
    const tbody = document.getElementById("batchSuratBody");
    const info = document.getElementById("infoTandaTerima");

    if (!tanggalElement || !pengurusElement || !tbody) return;

    const tanggal = normalisasiTanggalSurat(tanggalElement.value);
    const pengurus = pengurusElement.value.trim();

    if (!tanggal || !pengurus) {
        if (info) info.innerHTML = "";
        return;
    }

const riwayatAktif = dataRiwayatSurat.filter(function(item) {

    const tanggalRiwayat =
        normalisasiTanggalSurat(item.tanggalKirim);

    // Cek tanggal normal
    if (
        tanggalRiwayat === tanggal &&
        String(item.pengurus ?? "").trim().toLowerCase() === pengurus.toLowerCase()
    ) {
        return true;
    }

    // Cek alternatif format tanggal MM/DD/YYYY
    const nilaiTanggal =
        String(item.tanggalKirim ?? "").trim();

    let tanggalAlternatif = "";

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(nilaiTanggal)) {
        const bagian = nilaiTanggal.split("/");

        tanggalAlternatif =
            bagian[2] +
            "-" +
            bagian[0] +
            "-" +
            bagian[1];
    }

    return (
        tanggalAlternatif === tanggal &&
        String(item.pengurus ?? "").trim().toLowerCase() === pengurus.toLowerCase()
    );
});

    const nomorSudahAda = [];
    riwayatAktif.forEach(function(item) {
        const no = String(item.noSurat ?? "").trim();
        if (no && !nomorSudahAda.some(x => x.toLowerCase() === no.toLowerCase())) {
            nomorSudahAda.push(no);
        }
    });

    // Hanya muat ulang baris yang sudah tersimpan jika kombinasi tanggal + pengurus berubah.
    const adaBarisInputBaru = Array.from(tbody.children).some(function(row) {
        return row.dataset.sudahTersimpan !== "true" &&
            row.querySelector(".batch-no-surat") &&
            row.querySelector(".batch-no-surat").value.trim();
    });

    if (adaBarisInputBaru) return;

    tbody.innerHTML = "";

    nomorSudahAda.forEach(function(no) {
        const surat = dataSurat.find(function(item) {
            return String(item.noSurat ?? "").trim().toLowerCase() === no.toLowerCase();
        });

        tambahBarisSurat({
            sudahTersimpan: true,
            noSurat: no,
            namaSurat: surat ? surat.namaSurat : "",
            unitPengirim: surat ? surat.unitPengirim : ""
        });
    });

    tambahBarisSurat();

    if (info) {
        if (nomorSudahAda.length) {
            info.innerHTML = `
                <div class="alert alert-info py-2 mb-0">
                    <i class="bi bi-info-circle me-2"></i>
                    Tanda terima <strong>${escapeHtml(tanggalElement.value)}</strong>
                    untuk <strong>${escapeHtml(pengurus)}</strong> sudah memiliki
                    <strong>${nomorSudahAda.length} surat</strong>.
                    Silakan tambahkan surat baru pada baris terakhir.
                </div>
            `;
        } else {
            info.innerHTML = `
                <div class="alert alert-light border py-2 mb-0">
                    Belum ada tanda terima tersimpan untuk tanggal dan pengurus ini.
                </div>
            `;
        }
    }

    updateNomorBarisSurat();
}

function tambahBarisSurat(options) {
    options = options || {};

    const tbody = document.getElementById("batchSuratBody");
    if (!tbody) return;

    const sudahTersimpan = options.sudahTersimpan === true;
    const noSurat = String(options.noSurat ?? "").trim();
    const namaSurat = String(options.namaSurat ?? "").trim();
    const unitPengirim = String(options.unitPengirim ?? "").trim();

    const row = document.createElement("tr");
    row.dataset.sudahTersimpan = sudahTersimpan ? "true" : "false";

if (sudahTersimpan) {
    row.innerHTML = `
        <td class="text-center"></td>
        <td><strong>${escapeHtml(noSurat || "-")}</strong></td>
        <td>${escapeHtml(namaSurat || "-")}</td>
        <td>${escapeHtml(unitPengirim || "-")}</td>
        <td class="text-center">
            <span class="badge bg-success me-2">Tersimpan</span>

            <button
                type="button"
                class="btn btn-sm btn-outline-danger"
                onclick="hapusBarisSurat(this)"
                title="Hapus dari tanda terima">
                <i class="bi bi-trash"></i>
            </button>
        </td>
    `;
}
    else {
        row.innerHTML = `
            <td class="text-center"></td>
            <td>
                <input type="text" class="form-control batch-no-surat"
                    placeholder="No. Surat" oninput="autofillDataSurat(this)">
            </td>
            <td>
                <input type="text" class="form-control batch-nama-surat"
                    placeholder="Nama Surat">
            </td>
            <td>
                <select class="form-select batch-unit-pengirim">
                    <option value="">Pilih Unit</option>
                    <option value="TKK">TKK</option>
                    <option value="SDK">SDK</option>
                    <option value="SMPK">SMPK</option>
                    <option value="SMAK">SMAK</option>
                    <option value="SMKK">SMKK</option>
                    <option value="SEKRETARIAT">SEKRETARIAT</option>
                    <option value="ALL UNIT">ALL UNIT</option>
                </select>
            </td>
            <td class="text-center">
                <button type="button" class="btn btn-sm btn-outline-danger"
                    onclick="hapusBarisSurat(this)" title="Hapus baris">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
    }

    tbody.appendChild(row);
    updateNomorBarisSurat();
}

function autofillDataSurat(input) {
    const noSurat = String(input?.value ?? "").trim().toLowerCase();
    const row = input?.closest("tr");
    if (!row) return;

    const namaInput = row.querySelector(".batch-nama-surat");
    const unitSelect = row.querySelector(".batch-unit-pengirim");
    if (!namaInput || !unitSelect) return;

    if (!noSurat) {
        namaInput.value = "";
        unitSelect.value = "";
        namaInput.readOnly = false;
        return;
    }

    const suratDitemukan = dataSurat.find(function(surat) {
        return String(surat.noSurat ?? "").trim().toLowerCase() === noSurat;
    });

    if (suratDitemukan) {
        namaInput.value = suratDitemukan.namaSurat || "";
        unitSelect.value = String(suratDitemukan.unitPengirim || "").trim().toUpperCase();
        namaInput.readOnly = true;
        return;
    }

    namaInput.value = "";
    unitSelect.value = "";
    namaInput.readOnly = false;
}

async function hapusBarisSurat(button) {

    const row =
        button?.closest("tr");

    const tbody =
        document.getElementById(
            "batchSuratBody"
        );

    if (!row || !tbody) {
        return;
    }


    // =====================================
    // AMBIL DATA BARIS
    // =====================================
const noElement =
    row.querySelector(
        ".batch-no-surat"
    );

let noSurat = "";

if (noElement) {

    noSurat =
        String(
            noElement.value || ""
        ).trim();

} else {

    const kolomNoSurat =
        row.children[1];

    noSurat =
        kolomNoSurat
            ? String(
                kolomNoSurat.textContent || ""
              ).trim()
            : "";

}

    if (!noSurat) {

        // Kalau baris baru belum ada No. Surat,
        // langsung hapus dari tampilan.

        if (tbody.children.length <= 1) {

            alert(
                "Minimal harus ada satu baris input."
            );

            return;
        }

        row.remove();
        updateNomorBarisSurat();
        return;
    }


    // =====================================
    // JIKA SURAT SUDAH TERSIMPAN
    // =====================================

    if (
        row.dataset.sudahTersimpan === "true"
    ) {

        const tanggalElement =
            document.getElementById(
                "batchTanggalKirim"
            );

        const pengurusElement =
            document.getElementById(
                "batchPengurusTujuan"
            );


        const tanggalKirim =
            tanggalElement
                ? tanggalElement.value.trim()
                : "";


        const pengurus =
            pengurusElement
                ? pengurusElement.value.trim()
                : "";


        if (!tanggalKirim || !pengurus) {

            alert(
                "Tanggal kirim dan pengurus harus tersedia."
            );

            return;
        }


        // =====================================
        // KONFIRMASI
        // =====================================

        const yakin =
            confirm(
                "Hapus surat ini dari tanda terima?\n\n" +
                "No. Surat : " +
                noSurat +
                "\nPengurus : " +
                pengurus +
                "\nTanggal : " +
                tanggalKirim +
                "\n\n" +
                "Surat akan dihapus dari tanda terima, " +
                "tetapi tetap tersimpan di DATA_SURAT."
            );


        if (!yakin) {
            return;
        }


        // =====================================
        // KIRIM KE APPS SCRIPT
        // =====================================

        try {

            const response =
                await fetch(
                    API_SURAT,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "text/plain;charset=utf-8"
                        },

                        body:
                            JSON.stringify({

                                action:
                                    "hapusSuratTandaTerima",

                                noSurat:
                                    noSurat,

                                pengurus:
                                    pengurus,

                                tanggalKirim:
                                    tanggalKirim

                            })
                    }
                );


            const hasil =
                await response.json();


            if (!hasil.success) {

                throw new Error(
                    hasil.message ||
                    "Surat gagal dihapus."
                );

            }


            alert(
                hasil.message ||
                "Surat berhasil dihapus dari tanda terima."
            );


            // =====================================
            // HAPUS BARIS DARI TAMPILAN
            // =====================================

            row.remove();

            updateNomorBarisSurat();



        }
        catch (error) {

            console.error(
                "Gagal menghapus surat:",
                error
            );

            alert(
                "Gagal menghapus surat.\n\n" +
                error.message
            );

        }

        return;
    }


    // =====================================
    // BARIS SURAT BARU
    // =====================================

    if (tbody.children.length <= 1) {

        alert(
            "Minimal harus ada satu baris input."
        );

        return;
    }


    row.remove();

    updateNomorBarisSurat();

}

function updateNomorBarisSurat() {
    const tbody = document.getElementById("batchSuratBody");
    if (!tbody) return;

    Array.from(tbody.children).forEach(function(row, index) {
        const cell = row.children[0];
        if (cell) cell.textContent = index + 1;
    });

    const jumlah = document.getElementById("jumlahSuratBatch");
    if (jumlah) {
        const baru = Array.from(tbody.children).filter(function(row) {
            return row.dataset.sudahTersimpan !== "true";
        }).length;
        const tersimpan = Array.from(tbody.children).filter(function(row) {
            return row.dataset.sudahTersimpan === "true";
        }).length;
        jumlah.textContent = `${baru} surat baru` + (tersimpan ? ` / ${tersimpan} tersimpan` : "");
    }
}

// =====================================
// VALIDASI & SIMPAN BATCH SURAT
// =====================================

async function validasiBatchSurat() {
    const tanggalKirimElement = document.getElementById("batchTanggalKirim");
    const pengurusElement = document.getElementById("batchPengurusTujuan");
    const tbody = document.getElementById("batchSuratBody");

    if (!tanggalKirimElement || !pengurusElement || !tbody) {
        alert("Form surat tidak ditemukan.");
        return;
    }

    const tanggalKirim = tanggalKirimElement.value.trim();
    const pengurus = pengurusElement.value.trim();

    if (!tanggalKirim) {
        alert("Tanggal Surat/Kirim belum dipilih.");
        return;
    }

    if (!pengurus) {
        alert("Pengurus tujuan belum dipilih.");
        return;
    }

    const daftarSurat = [];
    const nomorBatch = [];
    let valid = true;

    Array.from(tbody.children).forEach(function(row, index) {
        if (row.dataset.sudahTersimpan === "true") return;

        const noElement = row.querySelector(".batch-no-surat");
        const namaElement = row.querySelector(".batch-nama-surat");
        const unitElement = row.querySelector(".batch-unit-pengirim");

        if (!noElement || !namaElement || !unitElement) {
            valid = false;
            return;
        }

        const noSurat = noElement.value.trim();
        const namaSurat = namaElement.value.trim();
        const unitPengirim = unitElement.value.trim();

        if (!noSurat || !namaSurat || !unitPengirim) {
            alert(`Data surat pada baris ${index + 1} belum lengkap.`);
            valid = false;
            return;
        }

        const nomorNormal = noSurat.toLowerCase();

        if (nomorBatch.includes(nomorNormal)) {
            alert(`No. Surat ${noSurat} muncul lebih dari satu kali pada input baru.`);
            valid = false;
            return;
        }

        nomorBatch.push(nomorNormal);

        daftarSurat.push({
            tanggalSurat: tanggalKirim,
            noSurat: noSurat,
            namaSurat: namaSurat,
            unitPengirim: unitPengirim,
            tanggalKirim: tanggalKirim,
            pengurus: pengurus
        });
    });

    if (!valid) return;

    if (!daftarSurat.length) {
        alert("Belum ada surat baru yang ditambahkan.");
        return;
    }

    const konfirmasi = confirm(
        "Konfirmasi Penyimpanan\n\n" +
        "Jumlah surat baru : " + daftarSurat.length +
        "\nTanggal surat/kirim : " + tanggalKirim +
        "\nPengurus tujuan : " + pengurus +
        "\n\nHanya surat baru yang akan disimpan.\n\nApakah semua data sudah benar?"
    );

    if (!konfirmasi) return;

    const tombol = document.querySelector('button[onclick="validasiBatchSurat()"]');
    if (tombol) {
        tombol.disabled = true;
        tombol.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Menyimpan...';
    }

    try {
        const response = await fetch(API_SURAT, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
                tanggalKirim: tanggalKirim,
                pengurus: pengurus,
                daftarSurat: daftarSurat
            })
        });

        const responseText = await response.text();
        console.log("RESPONSE SIMPAN SURAT:", responseText);

        const hasil = JSON.parse(responseText);

        if (!hasil.success) {
            throw new Error(hasil.message || "Data gagal disimpan.");
        }

        alert("Berhasil!\n\n" + hasil.message);
        await getDataSurat();
        loadSurat();

    } catch (error) {
        console.error("ERROR SIMPAN SURAT:", error);
        alert("Gagal menyimpan surat.\n\n" + error.message);

        if (tombol) {
            tombol.disabled = false;
            tombol.innerHTML = '<i class="bi bi-save me-1"></i>Simpan Surat';
        }
    }
}

// =====================================
// DETAIL SURAT
// =====================================
function detailSurat(noSurat) {
    const content = document.getElementById("pageContent");
    if (!content) return;

    const surat = dataSurat.find(function(item) {
        return String(item.noSurat ?? "").trim() === String(noSurat ?? "").trim();
    });

    if (!surat) {
        alert("Data surat nomor " + noSurat + " tidak ditemukan.");
        return;
    }

    const riwayat = getRiwayatSurat(noSurat);

    content.innerHTML = `
        <div class="container-fluid">
            <div class="card shadow-sm">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h3 class="fw-bold mb-1">
                                <i class="bi bi-file-earmark-text me-2"></i>Detail Surat
                            </h3>
                            <small class="text-muted">No. Surat: <strong>${escapeHtml(surat.noSurat)}</strong></small>
                        </div>
                        <button type="button" class="btn btn-secondary" onclick="loadSurat()">
                            <i class="bi bi-arrow-left me-1"></i>Kembali
                        </button>
                    </div>

                    <div class="card border mb-4">
                        <div class="card-header fw-semibold">
                            <i class="bi bi-info-circle me-2"></i>Informasi Surat
                        </div>
                        <div class="card-body">
                            <div class="row g-3">
                                <div class="col-md-3">
                                    <small class="text-muted">No. Surat</small>
                                    <div class="fw-semibold">${escapeHtml(surat.noSurat || "-")}</div>
                                </div>
                                <div class="col-md-3">
                                    <small class="text-muted">Tanggal Surat</small>
                                    <div class="fw-semibold">${escapeHtml(surat.tanggalSurat || "-")}</div>
                                </div>
                                <div class="col-md-3">
                                    <small class="text-muted">Unit Pengirim</small>
                                    <div class="fw-semibold">${escapeHtml(surat.unitPengirim || "-")}</div>
                                </div>
                                <div class="col-md-3">
                                    <small class="text-muted">Status</small>
                                    <div>${getStatusSurat(surat.noSurat)}</div>
                                </div>
                                <div class="col-12">
                                    <small class="text-muted">Nama Surat</small>
                                    <div class="fw-semibold">${escapeHtml(surat.namaSurat || "-")}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card border">
                        <div class="card-header fw-semibold">
                            <i class="bi bi-clock-history me-2"></i>Riwayat Perjalanan Surat
                        </div>
                        <div class="card-body">
                            ${riwayat.length === 0 ? `
                                <div class="text-center text-muted py-4">
                                    <i class="bi bi-inbox fs-3 d-block mb-2"></i>
                                    Surat belum pernah dikirim kepada pengurus.
                                </div>
                            ` : `
                                <div class="table-responsive">
                                    <table class="table table-bordered table-hover align-middle">
                                        <thead class="table-primary">
                                            <tr>
                                                <th width="60" class="text-center">No.</th>
                                                <th>Pengurus</th>
                                                <th>Tanggal Kirim</th>
                                                <th>Tanggal Kembali</th>
                                                <th>Status</th>
                                                <th>Catatan</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${riwayat.map(function(item, index) {
                                                const kembali = String(item.tanggalKembali ?? "").trim();
                                                const status = kembali
                                                    ? '<span class="badge bg-success"><i class="bi bi-check-circle me-1"></i>Sudah kembali</span>'
                                                    : '<span class="badge bg-warning text-dark"><i class="bi bi-clock me-1"></i>Masih di sini</span>';

                                                return `
                                                    <tr>
                                                        <td class="text-center">${index + 1}</td>
                                                        <td><strong>${escapeHtml(item.pengurus || "-")}</strong></td>
                                                        <td>${escapeHtml(item.tanggalKirim || "-")}</td>
                                                        <td>${escapeHtml(kembali || "-")}</td>
                                                        <td>${status}</td>
                                                        <td>${escapeHtml(item.catatan || "-")}</td>
                                                    </tr>
                                                `;
                                            }).join("")}
                                        </tbody>
                                    </table>
                                </div>
                            `}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// =====================================
// CETAK TANDA TERIMA
// Berdasarkan Tanggal + Pengurus
// =====================================

function cetakTandaTerima() {

    const tanggalElement =
        document.getElementById("batchTanggalKirim");

    const pengurusElement =
        document.getElementById("batchPengurusTujuan");


    if (!tanggalElement || !pengurusElement) {

        alert("Form tanda terima tidak ditemukan.");

        return;

    }


    const tanggal =
        normalisasiTanggalSurat(
            tanggalElement.value
        );

    const tanggalTampil =
        tanggalElement.value;


    const pengurus =
        pengurusElement.value.trim();


    // =====================================
    // VALIDASI
    // =====================================

    if (!tanggal || !pengurus) {

        alert(
            "Silakan pilih tanggal dan pengurus terlebih dahulu."
        );

        return;

    }


    // =====================================
    // AMBIL RIWAYAT BERDASARKAN
    // TANGGAL + PENGURUS
    // =====================================

    const riwayat =
        dataRiwayatSurat.filter(
            function(item) {

                return (

                    normalisasiTanggalSurat(
                        item.tanggalKirim
                    ) === tanggal

                    &&

                    String(
                        item.pengurus ?? ""
                    )
                    .trim()
                    .toLowerCase()
                    ===
                    pengurus.toLowerCase()

                );

            }
        );


    // =====================================
    // CEK DATA
    // =====================================

    if (!riwayat.length) {

        alert(
            "Belum ada surat tersimpan untuk " +
            tanggalTampil +
            " dan pengurus " +
            pengurus +
            "."
        );

        return;

    }


    // =====================================
    // BUAT DAFTAR SURAT UNIK
    // =====================================

    const nomorSudahAda = [];

    riwayat.forEach(
        function(item) {

            const no =
                String(
                    item.noSurat ?? ""
                ).trim();


            if (
                no &&
                !nomorSudahAda.some(
                    function(x) {

                        return (
                            x.toLowerCase() ===
                            no.toLowerCase()
                        );

                    }
                )
            ) {

                nomorSudahAda.push(no);

            }

        }
    );


    // =====================================
    // BUAT BARIS TABEL
    // =====================================

    let barisSurat = "";


    nomorSudahAda.forEach(
        function(no, index) {

            const surat =
                dataSurat.find(
                    function(item) {

                        return (
                            String(
                                item.noSurat ?? ""
                            )
                            .trim()
                            .toLowerCase()
                            ===
                            no.toLowerCase()
                        );

                    }
                );


            barisSurat += `

                <tr>

                    <td class="text-center">
                        ${index + 1}
                    </td>

                    <td>
                        ${escapeHtml(no)}
                    </td>

                    <td>
                        ${escapeHtml(
                            surat
                                ? surat.namaSurat
                                : "-"
                        )}
                    </td>

                    <td>
                        ${escapeHtml(
                            surat
                                ? surat.unitPengirim
                                : "-"
                        )}
                    </td>

                </tr>

            `;

        }
    );


    // =====================================
    // FORMAT TANGGAL
    // =====================================

    let tanggalCetak =
        tanggalTampil;


    if (
        /^\d{4}-\d{2}-\d{2}$/.test(
            tanggalTampil
        )
    ) {

        const bagian =
            tanggalTampil.split("-");

        tanggalCetak =
            bagian[2] +
            "/" +
            bagian[1] +
            "/" +
            bagian[0];

    }


    // =====================================
    // BUKA JENDELA CETAK
    // =====================================

    const jendela =
        window.open(
            "",
            "_blank",
            "width=900,height=700"
        );


    if (!jendela) {

        alert(
            "Jendela cetak diblokir browser. " +
            "Silakan izinkan pop-up untuk aplikasi ini."
        );

        return;

    }


    // =====================================
    // HTML CETAK
    // =====================================

    jendela.document.write(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>
                Tanda Terima Surat
            </title>


            <style>

                @page {
                    size: A4;
                    margin: 20mm;
                }


                body {

                    font-family:
                        Arial,
                        Helvetica,
                        sans-serif;

                    font-size: 12pt;

                    color: #000;

                }


                .header {

                    text-align: center;

                    margin-bottom: 25px;

                }


                .header h2 {

                    margin: 0;

                    font-size: 18pt;

                }


                .header h3 {

                    margin: 6px 0 0;

                    font-size: 14pt;

                }


                .info {

                    margin-bottom: 20px;

                }


                .info table {

                    border: none;

                    width: 100%;

                }


                .info td {

                    border: none;

                    padding: 4px;

                }


                .label {

                    width: 150px;

                    font-weight: bold;

                }


                table.daftar {

                    width: 100%;

                    border-collapse: collapse;

                }


                table.daftar th,
                table.daftar td {

                    border: 1px solid #000;

                    padding: 8px;

                    vertical-align: top;

                }


                table.daftar th {

                    text-align: center;

                    font-weight: bold;

                }


                .ttd {

                    margin-top: 60px;

                    width: 250px;

                    margin-left: auto;

                    text-align: center;

                }


                .ruang-ttd {

                    height: 70px;

                }


                .footer {

                    margin-top: 30px;

                    font-size: 10pt;

                }


            </style>

        </head>


        <body>


            <div class="header">

                <h2>
                    BPK PENABUR BANDAR LAMPUNG
                </h2>

                <h3>
                    TANDA TERIMA SURAT
                </h3>

            </div>


            <div class="info">

                <table>

                    <tr>

                        <td class="label">
                            Tanggal
                        </td>

                        <td>
                            : ${escapeHtml(tanggalCetak)}
                        </td>

                    </tr>


                    <tr>

                        <td class="label">
                            Pengurus Tujuan
                        </td>

                        <td>
                            : ${escapeHtml(pengurus)}
                        </td>

                    </tr>


                    <tr>

                        <td class="label">
                            Jumlah Surat
                        </td>

                        <td>
                            : ${nomorSudahAda.length} surat
                        </td>

                    </tr>

                </table>

            </div>


            <table class="daftar">

                <thead>

                    <tr>

                        <th width="50">
                            No.
                        </th>

                        <th width="120">
                            No. Surat
                        </th>

                        <th>
                            Nama Surat
                        </th>

                        <th width="150">
                            Unit Pengirim
                        </th>

                    </tr>

                </thead>


                <tbody>

                    ${barisSurat}

                </tbody>

            </table>


            <div class="ttd">

                <div>
                    Penerima,
                </div>

                <div class="ruang-ttd"></div>

                <div>
                    (________________________)
                </div>

            </div>


            <div class="footer">

                Dokumen ini merupakan tanda terima
                pengiriman surat kepada pengurus.

            </div>


        </body>

        </html>

    `);


    jendela.document.close();


    // =====================================
    // CETAK SETELAH HALAMAN SELESAI DIMUAT
    // =====================================

    jendela.onload =
        function() {

            jendela.focus();

            jendela.print();

        };

}

// =====================================
// HALAMAN PENGEMBALIAN SURAT
// =====================================

function pengembalianSurat() {
    const content = document.getElementById("pageContent");
    if (!content) return;

    content.innerHTML = `
        <div class="container-fluid">
            <div class="card shadow-sm">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h3 class="fw-bold mb-1">
                                <i class="bi bi-arrow-return-left me-2"></i>Pengembalian Surat
                            </h3>
                            <small class="text-muted">Pengembalian surat yang masih berada pada Pengurus</small>
                        </div>
                        <button type="button" class="btn btn-secondary" onclick="loadSurat()">
                            <i class="bi bi-arrow-left me-1"></i>Kembali
                        </button>
                    </div>

                    <div class="card border mb-4">
                        <div class="card-header fw-semibold"><i class="bi bi-funnel me-2"></i>Pilih Pengurus</div>
                        <div class="card-body">
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label fw-semibold">Pengurus</label>
                                    <select id="filterPengurusKembali" class="form-select" onchange="renderPengembalianSurat()">
                                        <option value="">Semua Pengurus</option>
                                        <option value="Ketua">Ketua</option>
                                        <option value="Sekretaris">Sekretaris</option>
                                        <option value="SARPRAS">SARPRAS</option>
                                        <option value="Pendidikan">Pendidikan</option>
                                        <option value="SDM">SDM</option>
                                        <option value="Penasehat">Penasehat</option>
                                    </select>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Tanggal Kirim</label>
                                    <input type="date" id="filterTanggalKirim" class="form-control" onchange="renderPengembalianSurat()">
                                </div>
                                <div class="col-md-5">
                                    <label class="form-label fw-semibold">Pencarian</label>
                                    <input type="text" id="searchPengembalian" class="form-control"
                                        placeholder="Cari No. Surat atau Nama Surat..." oninput="renderPengembalianSurat()">
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card border mb-4">
                        <div class="card-header fw-semibold"><i class="bi bi-envelope-paper me-2"></i>Surat yang Belum Dikembalikan</div>
                        <div class="card-body">
                            <div class="table-responsive">
                                <table class="table table-bordered table-hover align-middle">
                                    <thead class="table-primary">
                                        <tr>
                                            <th width="50" class="text-center">
                                                <input type="checkbox" id="checkSemuaPengembalian" onchange="pilihSemuaPengembalian(this)">
                                            </th>
                                            <th>No. Surat</th>
                                            <th>Nama Surat</th>
                                            <th>Unit Pengirim</th>
                                            <th>Pengurus</th>
                                            <th>Tanggal Kirim</th>
                                        </tr>
                                    </thead>
                                    <tbody id="pengembalianBody"></tbody>
                                </table>
                            </div>
                            <div id="jumlahDipilihPengembalian" class="text-muted mt-2">0 surat dipilih</div>
                        </div>
                    </div>

                    <div class="card border mb-4">
                        <div class="card-header fw-semibold"><i class="bi bi-calendar-check me-2"></i>Data Pengembalian</div>
                        <div class="card-body">
<div class="row g-3">
    <div class="col-md-4">
        <label class="form-label fw-semibold">
            Tanggal Kembali <span class="text-danger">*</span>
        </label>
        <input type="date" id="tanggalKembaliBatch" class="form-control">
    </div>

    <div class="col-md-4">
        <label class="form-label fw-semibold">
            Diteruskan Kepada
        </label>
        <select id="diteruskanKepadaBatch" class="form-select">
            <option value="">-- Tidak Diteruskan --</option>
            <option value="Ketua">Ketua</option>
            <option value="Sekretaris">Sekretaris</option>
            <option value="SARPRAS">SARPRAS</option>
            <option value="Pendidikan">Pendidikan</option>
            <option value="SDM">SDM</option>
            <option value="Penasehat">Penasehat</option>
        </select>
    </div>

    <div class="col-md-4">
        <label class="form-label fw-semibold">Catatan</label>
        <input type="text" id="catatanKembaliBatch" class="form-control"
            placeholder="Catatan pengembalian (opsional)">
    </div>
</div>
                        </div>
                    </div>
                    
                            </div>

                        </div>

                    </div>
                    <div class="d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-secondary" onclick="loadSurat()">Batal</button>
                        <button type="button" class="btn btn-success" onclick="simpanPengembalianBatch()">
                            <i class="bi bi-check-circle me-1"></i>Simpan Pengembalian
                        </button>
                                        </div>

                                           </div>
                    </div>
        
                </div>
            </div>
        </div>
    `;

    renderPengembalianSurat();
}


// =====================================
// RENDER PENGEMBALIAN
// =====================================

function renderPengembalianSurat() {
    const tbody = document.getElementById("pengembalianBody");
    if (!tbody) return;

    const filterElement = document.getElementById("filterPengurusKembali");
    const searchElement = document.getElementById("searchPengembalian");
    const tanggalElement = document.getElementById("filterTanggalKirim");

    const filterPengurus = filterElement ? filterElement.value.trim().toLowerCase() : "";
    const keyword = searchElement ? searchElement.value.trim().toLowerCase() : "";
    const tanggalFilter = tanggalElement ? tanggalElement.value.trim() : "";

    const daftar = [];
    const suratUnik = getSuratUnik();

    dataRiwayatSurat.forEach(function(riwayat, riwayatIndex) {
        if (String(riwayat.tanggalKembali ?? "").trim() !== "") return;

        const pengurus = String(riwayat.pengurus ?? "").trim();
        const tanggalKirim =
    normalisasiTanggalSurat(riwayat.tanggalKirim);

if (
    filterPengurus &&
    pengurus.toLowerCase() !== filterPengurus
) {
    return;
}

if (tanggalFilter) {

    let tanggalCocok = tanggalKirim === tanggalFilter;

    // Cek alternatif jika tanggal dari API terbaca sebagai MM/DD/YYYY
    const nilaiTanggal =
        String(riwayat.tanggalKirim ?? "").trim();

    if (
        !tanggalCocok &&
        /^\d{2}\/\d{2}\/\d{4}$/.test(nilaiTanggal)
    ) {
        const bagian = nilaiTanggal.split("/");

        const tanggalAlternatif =
            bagian[2] +
            "-" +
            bagian[0] +
            "-" +
            bagian[1];

        tanggalCocok =
            tanggalAlternatif === tanggalFilter;
    }

    if (!tanggalCocok) return;
}

        const surat = suratUnik.find(function(item) {
            return String(item.noSurat ?? "").trim() === String(riwayat.noSurat ?? "").trim();
        });

        if (!surat) return;

        const no = String(surat.noSurat ?? "").toLowerCase();
        const nama = String(surat.namaSurat ?? "").toLowerCase();

        if (keyword && !no.includes(keyword) && !nama.includes(keyword)) return;

        daftar.push({ surat, riwayat, riwayatIndex });
    });

    tbody.innerHTML = "";

    if (!daftar.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    <i class="bi bi-check-circle fs-3 d-block mb-2"></i>
                    Tidak ada surat yang perlu dikembalikan.
                </td>
            </tr>
        `;
        updateJumlahPengembalian();
        return;
    }

    tbody.innerHTML = daftar.map(function(data) {
        const surat = data.surat;
        const riwayat = data.riwayat;

        return `
            <tr>
                <td class="text-center">
                    <input type="checkbox" class="checkPengembalian"
                        value="${escapeHtml(surat.noSurat)}"
                        data-riwayat-id="${data.riwayatIndex}"
                        onchange="updateJumlahPengembalian()">
                </td>
                <td><strong>${escapeHtml(surat.noSurat || "-")}</strong></td>
                <td>${escapeHtml(surat.namaSurat || "-")}</td>
                <td>${escapeHtml(surat.unitPengirim || "-")}</td>
                <td>${escapeHtml(riwayat.pengurus || "-")}</td>
                <td>${escapeHtml(riwayat.tanggalKirim || "-")}</td>
            </tr>
        `;
    }).join("");

    updateJumlahPengembalian();
}

function pilihSemuaPengembalian(checkbox) {
    document.querySelectorAll(".checkPengembalian").forEach(function(item) {
        item.checked = checkbox.checked;
    });
    updateJumlahPengembalian();
}

function updateJumlahPengembalian() {
    const semua = document.querySelectorAll(".checkPengembalian:checked");
    const jumlah = document.getElementById("jumlahDipilihPengembalian");
    if (jumlah) jumlah.textContent = semua.length + " surat dipilih";
}



// =====================================
// SIMPAN PENGEMBALIAN BATCH
// =====================================

async function simpanPengembalianBatch() {
    const tanggalElement = document.getElementById("tanggalKembaliBatch");
    const catatanElement = document.getElementById("catatanKembaliBatch");
    const diteruskanElement = document.getElementById("diteruskanKepadaBatch");

    if (!tanggalElement || !catatanElement) {
        alert("Form pengembalian tidak ditemukan.");
        return;
    }

   const tanggalKembali = tanggalElement.value.trim();
   const catatan = catatanElement.value.trim();
   const diteruskanKepada = diteruskanElement
        ? diteruskanElement.value.trim()
        : "";

    if (!tanggalKembali) {
        alert("Tanggal kembali belum dipilih.");
        return;
    }

    const checkbox = document.querySelectorAll(".checkPengembalian:checked");
    if (!checkbox.length) {
        alert("Belum ada surat yang dipilih.");
        return;
    }

    const daftarPengembalian = [];

    checkbox.forEach(function(item) {
        const index = Number(item.dataset.riwayatId);
        const riwayat = dataRiwayatSurat[index];

        if (!riwayat) return;

    daftarPengembalian.push({
    noSurat: String(riwayat.noSurat ?? "").trim(),
    pengurus: String(riwayat.pengurus ?? "").trim(),
    tanggalKirim: riwayat.tanggalKirim || "",
    tanggalKembali: tanggalKembali,
    catatan: catatan,
    diteruskanKepada: diteruskanKepada
        });
    });

    if (!daftarPengembalian.length) {
        alert("Data pengembalian tidak ditemukan.");
        return;
    }

    const konfirmasi = confirm(
        "Konfirmasi Pengembalian\n\n" +
        "Jumlah surat : " + daftarPengembalian.length +
        "\nTanggal kembali : " + tanggalKembali +
         (diteruskanKepada
       ? "\nDiteruskan kepada : " + diteruskanKepada
       : "\nTidak diteruskan") +
        (catatan ? "\nCatatan : " + catatan : "") +
        "\n\nSemua surat yang dipilih akan ditandai sudah dikembalikan.\n\nApakah data sudah benar?"
    );

    if (!konfirmasi) return;

    const tombol = document.querySelector('button[onclick="simpanPengembalianBatch()"]');
    if (tombol) {
        tombol.disabled = true;
        tombol.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Menyimpan...';
    }

    try {
        const dataKirim = {
            action: "kembalikanBatch",
            tanggalKembali: tanggalKembali,
            catatan: catatan,
            daftarPengembalian: daftarPengembalian
        };

        console.log("DATA PENGEMBALIAN YANG DIKIRIM:", dataKirim);

        const response = await fetch(API_SURAT, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(dataKirim)
        });

        const responseText = await response.text();
        console.log("RESPONSE API PENGEMBALIAN:", responseText);

            const hasil =
            JSON.parse(responseText);

        console.log(
            "HASIL PENGEMBALIAN:",
            hasil
        );

        if (!hasil.success) {

            throw new Error(
                hasil.message ||
                "Pengembalian gagal disimpan."
            );

        }

        alert(
            "Berhasil!\n\n" +
            hasil.message
        );

        await getDataSurat();

        loadSurat();


    } catch (error) {

        console.error(
            "ERROR SIMPAN PENGEMBALIAN:",
            error
        );

        alert(
            "Gagal menyimpan pengembalian.\n\n" +
            error.message
        );


        if (tombol) {

            tombol.disabled = false;

            tombol.innerHTML =
                '<i class="bi bi-check-circle me-1"></i>' +
                'Simpan Pengembalian';

        }

    }

}


   

