// FAQ Accordion
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Check if current item is already active
      const isActive = item.classList.contains("active");

      // Close all FAQ items
      faqItems.forEach((faq) => {
        faq.classList.remove("active");
      });

      // If it wasn't active, open it
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  // Optional: Open first FAQ by default
  // faqItems[0].classList.add('active');
});

// script.js
(function () {
  // ===== CONFIGURATION =====
  // Replace with your interior company WhatsApp number (international format, no plus)
  const COMPANY_WHATSAPP_NUMBER = "7042659775"; // e.g., "441234567890" for UK
  // =========================

  const form = document.getElementById("contactWhatsAppForm");

  // Helper: encode form data into a WhatsApp message string
  function buildWhatsAppMessage(formData) {
    const name = formData.get("name")?.trim() || "Not provided";
    const email = formData.get("email")?.trim() || "Not provided";
    const phone = formData.get("phone")?.trim() || "Not provided";
    const projectType = formData.get("projectType") || "Not specified";
    const message = formData.get("message")?.trim() || "";

    // Construct a clean, professional message body
    let whatsappText = `Hello, I'm interested in your interior design services.%0A%0A`;
    whatsappText += `*Name:* ${name}%0A`;
    whatsappText += `*Email:* ${email}%0A`;
    whatsappText += `*Phone:* ${phone}%0A`;
    whatsappText += `*Project type:* ${projectType}%0A%0A`;
    whatsappText += `*Message:*%0A${message.replace(/\n/g, "%0A")}`;

    return whatsappText;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // basic required field validation
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const msg = document.getElementById("message").value.trim();

      if (!name || !email || !msg) {
        alert("Please fill in all required fields: name, email and message.");
        return;
      }

      // simple email regex
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // collect form data
      const formData = new FormData(form);
      const encodedMessage = buildWhatsAppMessage(formData);

      // create WhatsApp URL
      const whatsappUrl = `https://wa.me/${COMPANY_WHATSAPP_NUMBER}?text=${encodedMessage}`;

      // open WhatsApp in a new tab/window (works on mobile & desktop)
      window.open(whatsappUrl, "_blank");
    });
  }
})();

// footer.js (optional - you can use this for future interactive features)
// Example: track social link clicks or add dynamic year
(function () {
  // Auto-update copyright year
  const yearElement = document.querySelector(".footer-bottom p");
  if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.innerHTML = yearElement.innerHTML.replace("2026", currentYear);
  }

  // You can add analytics tracking for social links here if needed
  console.log("Footer loaded – social links open in new tab.");
})();
