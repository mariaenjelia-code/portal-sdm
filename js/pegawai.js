function loadPegawai() {

document.getElementById("pageContent").innerHTML = `

<div class="container-fluid">

<div class="card shadow-sm">

<div class="card-body">

<div class="d-flex justify-content-between align-items-center mb-3">

<div>

<h3 class="fw-bold mb-1">
<i class="bi bi-people-fill"></i>
Data Pegawai
</h3>

<p class="text-muted mb-0">
Portal SDM BPK PENABUR Bandar Lampung
</p>

</div>

<button class="btn btn-primary">

<i class="bi bi-plus-circle"></i>

Tambah Pegawai

</button>

</div>


<div class="row mb-3">

<div class="col-md-4">

<input
type="text"
class="form-control"
placeholder="Cari nama pegawai..."
id="searchPegawai">

</div>

<div class="col-md-3">

<select class="form-select" id="filterUnit">

<option value="">Semua Unit</option>

<option>TKK</option>
<option>SDK</option>
<option>SMPK</option>
<option>SMAK</option>
<option>SMKK</option>
<option>Sekretariat</option>

</select>

</div>

<div class="col-md-3">

<select class="form-select" id="filterStatus">

<option value="">Semua Status</option>

<option>PKWT</option>
<option>PKWTT</option>
<option>Honor</option>
<option>Expatriate</option>
<option>Outsourcing</option>

</select>

</div>

</div>


<div class="table-responsive">

<table class="table table-hover table-bordered align-middle">

<thead class="table-primary">

<tr>

<th width="60">No</th>
<th>NIK</th>
<th>Nama</th>
<th>Unit</th>
<th>Jabatan</th>
<th>Status</th>
<th width="90">Aksi</th>

</tr>

</thead>

<tbody id="pegawaiBody">

</tbody>

</table>

</div>

</div>

</div>

</div>

`;

}