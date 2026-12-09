/* faq */
document.querySelectorAll(".item-faq .tanya").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const item = tombol.parentElement;
    const ikon = tombol.querySelector(".ikon");
    item.classList.toggle("terbuka");
    ikon.textContent = item.classList.contains("terbuka") ? "−" : "+";
  });
});

/* validasi formulir & popup */
const formMasukan = document.getElementById("formMasukan");
const inputEmail = document.getElementById("email");
const inputJenis = document.getElementById("jenis");
const inputPesan = document.getElementById("pesan");
const popupSukses = document.getElementById("popup-sukses");
const popupError = document.getElementById("popup-error");

formMasukan.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = inputEmail.value.trim();
  const jenis = inputJenis.value.trim();
  const pesan = inputPesan.value.trim();
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const emailSalah = email !== "" && !formatEmail.test(email);
  const jenisSalah = jenis === "";
  const pesanSalah = pesan === "";

  inputEmail.classList.toggle("salah", emailSalah);
  inputJenis.classList.toggle("salah", jenisSalah);
  inputPesan.classList.toggle("salah", pesanSalah);

  if (emailSalah || jenisSalah || pesanSalah) {
    popupError.classList.add("buka");
  } else {
    formMasukan.reset();
    popupSukses.classList.add("buka");
  }
});

/* tutup popup */
document.getElementById("tutup-sukses").addEventListener("click", function () {
  popupSukses.classList.remove("buka");
});

document.getElementById("tutup-error").addEventListener("click", function () {
  popupError.classList.remove("buka");
});

[popupSukses, popupError].forEach(function (popup) {
  popup.addEventListener("click", function (e) {
    if (e.target === popup) popup.classList.remove("buka");
  });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    popupSukses.classList.remove("buka");
    popupError.classList.remove("buka");
  }
});