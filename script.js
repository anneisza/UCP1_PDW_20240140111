function kirimData() {
    var nama = document.getElementById("nama").value;
    var wa = document.getElementById("wa").value;
    var jenisKendaraan = document.getElementById("jenisKendaraan").value;
    var namaKendaraan = document.querySelector("jenisKendaraan");
    var tanggal = document.getElementById("tanggal").value;
}

if (!nama || !noWA || !jenisKendaraan || !namaKendaraan || !tanggal) {
    alert("Mohon melengkapi semua data!");
    return;
}

alert(
    "Nama : " + nama +
    "\nNomer WA : " + wa +
    "\nJenis Kendaraan : " + jenisKendaraan +
    "\nNama Kendaraan : " + namaKendaraan +
    "\nTanggal : " + tanggal 
);

clearForm();


function clearForm() {
    document.getElementById("nama").value="";
    document.getElementById("noWa").value="";
    document.getElementById("jenisKendaraan").value="";
    document.getElementById("namaKendaraan").value="";
    document.getElementById("alamat").value="";

    var radioButtons = document.querySelectorAll('input[name="nama"]');
    for (var i = 0; i < radioButtons.length; i++) {
        radioButtons[i].checked = false;
    }
}