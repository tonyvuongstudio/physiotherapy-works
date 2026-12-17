(function () {
  "use strict";

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080) {
        closeDrawer();
      }
    });
  }

  // Appointment request form validation & confirmation
  const form = document.getElementById("appointmentForm");
  const feedback = document.getElementById("formFeedback");

  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = form.fullName.value.trim();
      const phoneNumber = form.phoneNumber.value.trim();
      const service = form.service.value.trim();

      feedback.hidden = false;
      feedback.classList.remove("is-success", "is-error");

      if (!fullName || !phoneNumber || !service) {
        feedback.classList.add("is-error");
        feedback.textContent =
          "Please enter your full name, phone number, and select a therapy service so our Winter Park team can reach you.";
        return;
      }

      const digitCount = phoneNumber.replace(/\D/g, "").length;
      if (digitCount < 10) {
        feedback.classList.add("is-error");
        feedback.textContent =
          "Please enter a valid 10-digit U.S. phone number so our clinic can confirm your visit.";
        return;
      }

      feedback.classList.add("is-success");
      feedback.textContent = `Thank you, ${fullName}. Your ${service} request has been received—our Winter Park front desk will call ${phoneNumber} during clinic hours to confirm your appointment. Need immediate assistance? Call (407) 657-5029.`;
      form.reset();
    });
  }
})();
