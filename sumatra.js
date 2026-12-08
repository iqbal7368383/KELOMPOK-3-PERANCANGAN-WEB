document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("pnModal");
  const closeBtn = document.getElementById("pnModalClose");
  const modalCat = document.getElementById("pnModalCat");
  const modalTitle = document.getElementById("pnModalTitle");
  const modalDesc = document.getElementById("pnModalDesc");
  const detailTriggers = document.querySelectorAll(".pn-btn-detail");

  if (!modal || !modalCat || !modalTitle || !modalDesc) return;

  let lastFocusedElement = null;

  const openModal = (trigger, event) => {
    if (event && event.target.closest("a, button:not(.pn-card)")) return;

    const title = trigger.dataset.title || "";
    const cat = trigger.dataset.cat || "";
    const desc = trigger.dataset.desc || "";

    modalCat.textContent = cat;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    lastFocusedElement = trigger;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    if (closeBtn) {
      closeBtn.focus();
    }
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  detailTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      openModal(trigger, event);
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(trigger, event);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
});