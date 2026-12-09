
const popup = document.getElementById("popup");
const popupKategori = document.getElementById("popup-kategori");
const popupJudul = document.getElementById("popup-judul");
const popupIsi = document.getElementById("popup-isi");
const kartuKartu = document.querySelectorAll(".kartu");
const tombolTutup = document.getElementById("popup-tutup");

function bukaPopup(kartu) {
    popupKategori.textContent = kartu.dataset.kategori;
    popupJudul.textContent = kartu.dataset.judul;
    popupIsi.textContent = kartu.dataset.detail;

    popup.classList.add("buka");
}

function tutupPopup() {
    popup.classList.remove("buka");
}

kartuKartu.forEach(function(kartu) {
    kartu.addEventListener("click", function() {
        bukaPopup(kartu);
    });

    kartu.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            bukaPopup(kartu);
        }
    });
});

tombolTutup.addEventListener("click", tutupPopup);

popup.addEventListener("click", function(e) {
    if (e.target === popup) {
        tutupPopup();
    }
});

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        tutupPopup();
    }
});
