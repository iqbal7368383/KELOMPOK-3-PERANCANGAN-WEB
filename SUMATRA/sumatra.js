document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("popup");
  const popupTutup = document.getElementById("popup-tutup");
  const popupKategori = document.getElementById("popup-kategori");
  const popupJudul = document.getElementById("popup-judul");
  const popupIsi = document.getElementById("popup-isi");
  const kartuList = document.querySelectorAll(".kartu");

  if (!popup || !popupTutup || !popupKategori || !popupJudul || !popupIsi) return;

  function bukaPopup(kartu) {
    popupKategori.textContent = kartu.dataset.kategori || "";
    popupJudul.textContent = kartu.dataset.judul || "";
    popupIsi.textContent = kartu.dataset.detail || "";
    popup.classList.add("buka");
  }

  function tutupPopup() {
    popup.classList.remove("buka");
  }

  kartuList.forEach((kartu) => {
    kartu.addEventListener("click", () => bukaPopup(kartu));
    kartu.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        bukaPopup(kartu);
      }
    });
  });

  popupTutup.addEventListener("click", tutupPopup);

  popup.addEventListener("click", (e) => {
    if (e.target === popup) tutupPopup();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.classList.contains("buka")) {
      tutupPopup();
    }
  });
});