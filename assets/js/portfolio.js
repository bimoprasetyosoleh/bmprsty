/* =========================================
   BMPRSTY — PORTFOLIO FILTER + CASE STUDY
========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const cards = [...document.querySelectorAll(".portfolio-item")];
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const searchInput = document.getElementById("portfolioSearch");
  const count = document.getElementById("portfolioCount");
  const empty = document.getElementById("portfolioEmpty");
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalDescription = document.getElementById("modalDescription");
  const modalFeatures = document.getElementById("modalFeatures");
  let activeFilter = "all";
  let lastFocused = null;

  const projectDetails = {
    "kopi-localo": { title: "Kopi Localo", category: "FOOD & BEVERAGE / WEBSITE", description: "Konsep digital untuk kedai kopi yang ingin menampilkan karakter brand, memperkenalkan menu, dan membantu pelanggan menemukan lokasi maupun informasi bisnis.", features: ["Hero visual dan cerita brand", "Menu digital dan kategori produk", "Informasi lokasi dan jam operasional", "CTA pemesanan dan kontak"] },
    "rona-goods": { title: "Rona Goods", category: "LIFESTYLE & RETAIL / CATALOG", description: "Konsep katalog online untuk brand lifestyle agar koleksi produk tampil konsisten, mudah dijelajahi, dan lebih siap menerima pertanyaan pembelian.", features: ["Katalog produk visual", "Kategori dan detail produk", "Brand story dan editorial content", "CTA pertanyaan atau pemesanan"] },
    "cuts-co": { title: "CUTS & CO.", category: "PERSONAL CARE / WEBSITE", description: "Konsep website barbershop yang menonjolkan karakter tempat, memperjelas layanan, dan mempermudah pelanggan melakukan booking.", features: ["Daftar layanan dan harga", "Profil barber", "Galeri hasil potongan", "Booking melalui WhatsApp"] },
    "motion-rental": { title: "Motion Rental", category: "TRANSPORTATION / WEBSITE", description: "Konsep website rental kendaraan untuk membantu calon pelanggan menemukan unit yang sesuai dan mengirim permintaan pemesanan.", features: ["Katalog kendaraan", "Filter kategori unit", "Informasi detail kendaraan", "Estimasi dan permintaan rental"] },
    "freshfold": { title: "FreshFold Laundry", category: "LOCAL SERVICE / WEBSITE", description: "Konsep website laundry yang menyederhanakan informasi layanan, memberi gambaran estimasi biaya, dan menerima permintaan pickup.", features: ["Daftar paket dan layanan", "Kalkulator estimasi harga", "Form permintaan pickup", "Kontak cepat melalui WhatsApp"] },
    "senyum-dental": { title: "Senyum Dental", category: "HEALTHCARE / WEBSITE", description: "Konsep website klinik gigi yang menyampaikan layanan dengan jelas, membangun rasa percaya, dan memudahkan pasien menghubungi klinik.", features: ["Informasi layanan perawatan", "Profil dokter dan klinik", "FAQ untuk pasien", "CTA konsultasi dan reservasi"] }
  };

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const textMatch = !query || `${card.dataset.search} ${card.innerText}`.toLowerCase().includes(query);
      const show = categoryMatch && textMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = `Menampilkan ${visible} dari ${cards.length} project`;
    if (empty) empty.hidden = visible !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyFilters();
    });
  });
  searchInput?.addEventListener("input", applyFilters);

  function openModal(projectId, trigger) {
    const detail = projectDetails[projectId];
    if (!detail || !modal) return;
    lastFocused = trigger || document.activeElement;
    modalTitle.textContent = detail.title;
    modalCategory.textContent = detail.category;
    modalDescription.textContent = detail.description;
    modalFeatures.replaceChildren(...detail.features.map((feature) => {
      const li = document.createElement("li");
      li.textContent = feature;
      return li;
    }));
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close")?.focus();
  }
  function closeModal() {
    if (!modal?.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastFocused?.focus?.();
  }

  document.querySelectorAll("[data-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger.dataset.project, trigger));
  });
  modal?.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", closeModal));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
    if (event.key === "Tab" && modal?.classList.contains("is-open")) {
      const focusable = [...modal.querySelectorAll("button, a[href]")].filter((el) => !el.hasAttribute("disabled"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  applyFilters();
});
