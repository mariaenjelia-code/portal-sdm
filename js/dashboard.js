function loadDashboard(){

document.getElementById("pageContent").innerHTML=`

<div class="container-fluid">

    <div class="mb-4">

        <h2 class="fw-bold">

            Welcome, Maria 👋

        </h2>

        <p class="text-secondary">

            Portal SDM BPK PENABUR Bandar Lampung

        </p>

    </div>

    <div class="row g-4">

        <div class="col-lg-3">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-person-workspace display-5 text-primary"></i>

                    <h6 class="mt-3">

                        Total Guru

                    </h6>

                    <h2>

                        112

                    </h2>

                </div>

            </div>

        </div>

        <div class="col-lg-3">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-people display-5 text-success"></i>

                    <h6 class="mt-3">

                        Karyawan

                    </h6>

                    <h2>

                        35

                    </h2>

                </div>

            </div>

        </div>

        <div class="col-lg-3">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-earmark-text display-5 text-warning"></i>

                    <h6 class="mt-3">

                        PKWT

                    </h6>

                    <h2>

                        27

                    </h2>

                </div>

            </div>

        </div>

        <div class="col-lg-3">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-check display-5 text-danger"></i>

                    <h6 class="mt-3">

                        PKWTT

                    </h6>

                    <h2>

                        81

                    </h2>

                </div>

            </div>

        </div>

    </div>
    
    <div class="col-lg-3">

            <div class="card dashboard-card">

                <div class="card-body">

                    <i class="bi bi-file-check display-5 text-danger"></i>

                    <h6 class="mt-3">

                        HONOR

                    </h6>

                    <h2>

                        81

                    </h2>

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

                            <button class="btn btn-primary w-100">

                                <i class="bi bi-person-workspace"></i>

                                Data Guru

                            </button>

                        </div>

                        <div class="col-md-3">

                            <button class="btn btn-success w-100">

                                <i class="bi bi-folder2-open"></i>

                                Administrasi

                            </button>

                        </div>

                        <div class="col-md-3">

                            <button class="btn btn-warning w-100">

                                <i class="bi bi-bar-chart"></i>

                                Laporan

                            </button>

                        </div>

                        <div class="col-md-3">

                            <button class="btn btn-danger w-100">

                                <i class="bi bi-gear"></i>

                                Pengaturan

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