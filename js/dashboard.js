const API_URL = "https://script.google.com/macros/s/AKfycbwyWp3q5U4MP8qAgsuv2CAXa4AWDqKsnDsXKBfySamYa-WsPS5yYl13zRPQ8zKLWTNM/exec";


function loadDashboard() {

    document.getElementById("pageContent").innerHTML = `

<div class="container-fluid">

<div class="welcome-card">

    <h2 class="fw-bold">

        Welcome, Everyone 👋

    </h2>

    <p class="mb-2">

        Portal SDM BPK PENABUR Bandar Lampung

    </p>

    <small id="tanggalHari"></small>

    <br>

    <small id="jamSekarang"></small>

</div>

    <div class="row g-4">

        <div class="col-xl col-md-6">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-person-workspace display-5 text-primary"></i>

                    <h6 class="mt-3">

                        Guru

                    </h6>

                     <h2 id="totalGuru">0</h2>

                </div>

            </div>

        </div>

        <div class="col-xl col-md-6">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-people display-5 text-success"></i>

                    <h6 class="mt-3">

                        Karyawan

                    </h6>

                    <h2 id="totalKaryawan">0</h2>

                </div>

            </div>

        </div>

        <div class="col-xl col-md-6">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-earmark-text display-5 text-warning"></i>

                    <h6 class="mt-3">

                        PKWT

                    </h6>

                    <h2 id="totalPKWT">0</h2>

                </div>

            </div>

        </div>

       <div class="col-xl col-md-6">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-check display-5 text-danger"></i>

                    <h6 class="mt-3">

                        PKWTT

                    </h6>

                    <h2 id="totalPKWTT">0</h2>
                </div>

            </div>

        </div>
    
    <div class="col-xl col-md-6">

        <div class="card dashboard-card">

            <div class="card-body">

                <i class="bi bi-person-badge display-5 text-info"></i>

                <h6 class="mt-3">

                    HONOR

                </h6>

                 <h2 id="totalHonor">0</h2>

            </div>

        </div>

    </div>

           <div class="col-xl col-md-6">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-check display-5 text-danger"></i>

                    <h6 class="mt-3">

                        Exptariate

                    </h6>

                    <h2 id="totalExpatriate">0</h2>
                </div>

            </div>

        </div>

               <div class="col-xl col-md-6">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-check display-5 text-danger"></i>

                    <h6 class="mt-3">

                        OS

                    </h6>

                    <h2 id="totalOS">0</h2>
                </div>

            </div>

        </div>


</div>


    <div class="row mt-4">

        <div class="col-lg-12">

            <div class="card dashboard-card">

                <div class="card-body">

                    <h5>

                        Akses Cepat

                    </h5>

                    <div class="row mt-3">

                        <div class="col-md-3">

                            <button class="btn btn-primary w-100"
                              onclick="window.open(window.links.dataGuru,'_blank')">
                               <i class="bi bi-person-workspace"></i>
                                Data Pegawai
                            </button>

                        </div>
                            <div class="col-md-3">
                            <button class="btn btn-success w-100"
                            onclick="window.open(window.links.tandaTerimaSurat,'_blank')">

                            <i class="bi bi-folder2-open"></i>

                            Tanda Terima Surat

                           </button>
                        </div>
                        
                       
                        <div class="col-md-3">

                            <button class="btn btn-warning w-100"
                            onclick="window.open(window.links.rapat,'_blank')">

                                <i class="bi bi-bar-chart"></i>

                                Rapat

                            </button>

                        </div>

                        <div class="col-md-3">

                            <button class="btn btn-danger w-100"
                            onclick="window.open(window.links.toefl,'_blank')">

                                <i class="bi bi-gear"></i>

                                Rekap TOEFL

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>

`;

}

loadDashboard();
const tanggal = new Date();

const opsi = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
};

const tanggalElement = document.getElementById("tanggalHari");

if (tanggalElement) {
    tanggalElement.innerHTML =
        tanggal.toLocaleDateString("id-ID", opsi);
}

function updateJam() {

    const sekarang = new Date();

    const jamElement = document.getElementById("jamSekarang");

    // Jika elemen jam tidak ada, hentikan fungsi
    if (!jamElement) return;

    jamElement.innerHTML =
        sekarang.toLocaleTimeString("id-ID") + " WIB";
}

updateJam();

setInterval(updateJam, 1000);

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwyWp3q5U4MP8qAgsuv2CAXa4AWDqKsnDsXKBfySamYa-WsPS5yYl13zRPQ8zKLWTNM/exec";

async function fetchRekapSDM() {
    try {
        const response = await fetch(SCRIPT_URL);
        if (!response.ok) throw new Error(`HTTP Error! Status: ${response.status}`);

        const data = await response.json();

        // 🔍 FITUR DEBUG: Cetak data asli di Console untuk memastikan angka dari Apps Script
        console.log("DATA DARI GOOGLE APPS SCRIPT:", data);

        // Helper function agar tidak error jika ID HTML tidak ditemukan
        const setCardValue = (id, value) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = (value !== undefined && value !== null) ? value : 0;
            } else {
                console.warn(`⚠️ Warning: Elemen HTML dengan id="${id}" tidak ditemukan!`);
            }
        };


        // Tampilkan data ke masing-masing Card
        setCardValue("totalGuru", data.guru);
        setCardValue("totalKaryawan", data.karyawan);
        setCardValue("totalPKWT", data.pkwt);
        setCardValue("totalPKWTT", data.pkwtt);
        setCardValue("totalHonor", data.honor);
        setCardValue("totalExpatriate", data.expatriate);
        setCardValue("totalOS", data.os);

    } 
    catch (error) {
        console.error("Gagal mengambil data SDM:", error);
    }
}

// Jalankan fungsi
document.addEventListener("DOMContentLoaded", fetchRekapSDM);
//loadStatistik();
