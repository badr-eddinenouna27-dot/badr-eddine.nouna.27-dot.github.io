document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const contactForm = document.getElementById("contactForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const formStatus = document.getElementById("formStatus");

  const WHATSAPP_NUMBER = "212631394514";
  const EMAIL_ADDRESS = "Badr-eddine.nouna.27@ump.ac.ma";

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  function getFormValues() {
    if (!contactForm) return null;
    const formData = new FormData(contactForm);
    return {
      name: (formData.get("name") || "").toString().trim(),
      email: (formData.get("email") || "").toString().trim(),
      subject: (formData.get("subject") || "Nouvelle demande").toString().trim(),
      message: (formData.get("message") || "").toString().trim()
    };
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = getFormValues();
      if (!data) return;

      const text = [
        "Bonjour Badr-eddine, nouvelle demande depuis ton portfolio :",
        `• Nom / Marque : ${data.name}`,
        `• Email : ${data.email}`,
        `• Sujet : ${data.subject}`,
        `• Message : ${data.message}`
      ].join("\n");

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      if (formStatus) {
        formStatus.textContent = "Ouverture de WhatsApp avec votre message...";
      }
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (sendEmailBtn && contactForm) {
    sendEmailBtn.addEventListener("click", () => {
      const data = getFormValues();
      if (!data) return;

      const body = [
        `Nom / Marque : ${data.name || "-"}`,
        `Email : ${data.email || "-"}`,
        "",
        data.message || "Bonjour Badr-eddine,"
      ].join("\n");

      const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      if (formStatus) {
        formStatus.textContent = "Ouverture de votre messagerie email...";
      }
      window.location.href = mailtoUrl;
    });
  }
});