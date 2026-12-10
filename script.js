
const tahun = document.getElementById("tahun");
if (tahun) {
    tahun.textContent = new Date().getFullYear();
}

const slides = document.querySelectorAll(".slide");
if (slides.length > 1) {
    let index = 0;

    function gantiFoto() {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }

    setInterval(gantiFoto, 4000);
}

console.log("Website LensaSenja berhasil dibuka!");

const formPemesanan = document.getElementById("formPemesanan");
if (formPemesanan) {
    const statusPemesanan = document.getElementById("statusPemesanan");
    const nomorWhatsAppTujuan = "628568608617";
    const inputTanggal = document.getElementById("tanggal");

    const sekarang = new Date();
    const hariIniIso = new Date(
        sekarang.getTime() - sekarang.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

    if (inputTanggal) {
        inputTanggal.min = hariIniIso;
    }

    function tandaiSalah(id, daftarSalah, pesan) {
        const input = document.getElementById(id);
        if (input) {
            input.classList.add("input-error");
        }
        daftarSalah.push(pesan);
    }

    formPemesanan.addEventListener("submit", function (event) {
        event.preventDefault();

        statusPemesanan.textContent = "";
        statusPemesanan.classList.remove("error", "sukses");
        formPemesanan.querySelectorAll(".input-error").forEach(function (input) {
            input.classList.remove("input-error");
        });

        const nama = document.getElementById("nama").value.trim();
        const whatsapp = document.getElementById("whatsapp").value.trim();
        const email = document.getElementById("email").value.trim();
        const layanan = document.getElementById("layanan").value;
        const tanggal = document.getElementById("tanggal").value;
        const lokasi = document.getElementById("lokasi").value.trim();
        const catatan = document.getElementById("catatan").value.trim();
        const daftarSalah = [];

        if (!nama) {
            tandaiSalah("nama", daftarSalah, "Nama lengkap wajib diisi.");
        }

        const angkaWhatsapp = whatsapp.replace(/\D/g, "");
        if (!whatsapp) {
            tandaiSalah("whatsapp", daftarSalah, "Nomor WhatsApp wajib diisi.");
        } else if (angkaWhatsapp.length < 9 || angkaWhatsapp.length > 15) {
            tandaiSalah("whatsapp", daftarSalah, "Nomor WhatsApp tidak valid.");
        }

        if (!email) {
            tandaiSalah("email", daftarSalah, "Alamat email wajib diisi.");
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            tandaiSalah("email", daftarSalah, "Format email tidak valid.");
        }

        if (!layanan) {
            tandaiSalah("layanan", daftarSalah, "Silakan pilih jenis layanan.");
        }

        if (!tanggal) {
            tandaiSalah("tanggal", daftarSalah, "Tanggal acara wajib diisi.");
        } else if (tanggal < hariIniIso) {
            tandaiSalah("tanggal", daftarSalah, "Tanggal acara tidak boleh di masa lalu.");
        }

        if (!lokasi) {
            tandaiSalah("lokasi", daftarSalah, "Lokasi acara wajib diisi.");
        }

        if (daftarSalah.length > 0) {
            statusPemesanan.textContent = daftarSalah.join(" ");
            statusPemesanan.classList.add("error");
            const inputPertama = formPemesanan.querySelector(".input-error");
            if (inputPertama) {
                inputPertama.focus();
            }
            return;
        }

        const tanggalTampil = new Date(tanggal + "T00:00:00").toLocaleDateString(
            "id-ID",
            { day: "numeric", month: "long", year: "numeric" }
        );

        const pesanWhatsApp = [
            "Halo LensaSenja,",
            "",
            "Saya ingin memesan jasa fotografi dengan rincian berikut:",
            "",
            "Nama: " + nama,
            "Alamat Email: " + email,
            "Nomor WhatsApp: " + whatsapp,
            "Pilihan Layanan Fotografi: " + layanan,
            "Tanggal Pemotretan: " + tanggalTampil,
            "Lokasi Pemotretan: " + lokasi,
            "Pesan Tambahan: " + (catatan || "-"),
            "",
            "Mohon konfirmasi ketersediaan dan informasi selanjutnya.",
            "Terima kasih."
        ].join("\n");

        const tautanWhatsApp =
            "https://wa.me/" + nomorWhatsAppTujuan +
            "?text=" + encodeURIComponent(pesanWhatsApp);

        statusPemesanan.textContent = "Membuka WhatsApp... Jika tidak terbuka, ";
        const tautanCadangan = document.createElement("a");
        tautanCadangan.href = tautanWhatsApp;
        tautanCadangan.textContent = "klik di sini";
        statusPemesanan.appendChild(tautanCadangan);
        statusPemesanan.appendChild(document.createTextNode("."));
        statusPemesanan.classList.add("sukses");

        window.location.href = tautanWhatsApp;
    });
}
