const leakAnim = document.getElementById("leakAnim");
const overlay = document.getElementById("dangerOverlay");

function submitForm(event) {
    event.preventDefault();

    const inputs = document.querySelectorAll("#bonusForm input");
    let lengkap = true;

    // Validasi: pastikan tidak ada yang kosong
    inputs.forEach(input => {
        if (input.value.trim() === "") lengkap = false;
    });

    if (!lengkap) {
        alert("⚠️ Mohon isi semua data!");
        return false;
    }

    // Pindah ke Tab Proses
    document.getElementById("tabForm").classList.remove("active");
    document.getElementById("tabProses").classList.add("active");

    // Simulasi loading 3 detik
    setTimeout(() => {
        showEdukasi();
    }, 3000);

    return false;
}

function showEdukasi() {
    document.getElementById("tabProses").classList.remove("active");
    document.getElementById("tabEdukasi").classList.add("active");
    
    // Aktifkan efek visual bahaya
    leakAnim.classList.add("active");
    overlay.classList.add("active");
}

function resetSimulasi() {
    // Sembunyikan semua tab & efek
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    leakAnim.classList.remove("active");
    overlay.classList.remove("active");

    // Kembali ke tab awal
    document.getElementById("tabForm").classList.add("active");
    document.getElementById("bonusForm").reset();
}