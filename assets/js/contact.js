/* =========================================
   BMPRSTY — WHATSAPP CONTACT FORM
========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  // GANTI dengan nomor WhatsApp BMPRSTY, format 62 tanpa + atau spasi.
  const whatsappNumber = "6285150762029";

  // Isi otomatis pilihan layanan dari URL, misalnya contact.html?service=Landing%20Page
  const params = new URLSearchParams(window.location.search);
  const requestedService = params.get("service");
  const serviceSelect = document.getElementById("service");

  if (requestedService && serviceSelect) {
    const matchingOption = [...serviceSelect.options].find(
      (option) => option.value.toLowerCase() === requestedService.toLowerCase() ||
                  option.text.toLowerCase() === requestedService.toLowerCase()
    );
    if (matchingOption) serviceSelect.value = matchingOption.value;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!/^62\d{8,15}$/.test(whatsappNumber)) {
      const note = document.getElementById("formNote");
      if (note) note.textContent = "Nomor WhatsApp BMPRSTY belum diatur. Silakan perbarui nomor di assets/js/contact.js.";
      return;
    }

    if (!form.reportValidity()) return;

    const name = document.getElementById("name").value.trim();
    const business = document.getElementById("business").value.trim() || "Belum disebutkan";
    const service = document.getElementById("service").value;
    const budget = document.getElementById("budget").value;
    const message = document.getElementById("message").value.trim();

    const text = [
      "Halo BMPRSTY! Saya ingin konsultasi mengenai layanan digital.",
      "",
      "*INFORMASI CALON KLIEN*",
      `Nama: ${name}`,
      `Bisnis: ${business}`,
      "",
      "*DETAIL PROJECT*",
      `Layanan: ${service}`,
      `Estimasi budget: ${budget}`,
      "",
      "*KEBUTUHAN PROJECT*",
      message,
      "",
      "Saya ingin mengetahui proses pengerjaan, estimasi waktu, dan penawaran harga.",
      "Terima kasih!"
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    const note = document.getElementById("formNote");
    if (note) {
      note.textContent = opened
        ? "WhatsApp sudah dibuka. Periksa pesan lalu tekan Kirim."
        : "Browser memblokir jendela baru. Izinkan pop-up atau buka WhatsApp secara manual.";
    }
  });
});
