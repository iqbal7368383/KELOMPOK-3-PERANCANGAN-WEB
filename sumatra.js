document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("pnModal");
  const modalCat = document.getElementById("pnModalCat");
  const modalTitle = document.getElementById("pnModalTitle");
  const modalDesc = document.getElementById("pnModalDesc");
  const closeBtn = document.getElementById("pnModalClose");
  const buttons = document.querySelectorAll(".pn-btn-detail");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (modalCat) modalCat.textContent = btn.dataset.cat || "";
      if (modalTitle) modalTitle.textContent = btn.dataset.title || "";
      if (modalDesc) modalDesc.textContent = btn.dataset.desc || "";
      modal?.classList.add("open");
      modal?.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  };

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });
});