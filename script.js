const intro = document.getElementById("intro");
const site = document.getElementById("site");
const typed = document.getElementById("typed");

const runIntro = () => {
  if (!intro || !site || !typed) {
    if (site) {
      site.classList.remove("is-hidden");
      site.classList.add("is-visible");
    }
    return;
  }

  const text = "< HTML Zone  >";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    typed.textContent = text;
    window.setTimeout(() => {
      intro.classList.add("is-hidden");
      site.classList.remove("is-hidden");
      site.classList.add("is-visible");
    }, 6000);
    return;
  }

  let index = 0;
  const typeNext = () => {
    typed.textContent += text.charAt(index);
    index += 1;

    if (index < text.length) {
      window.setTimeout(typeNext, 90);
      return;
    }

    window.setTimeout(() => {
      intro.classList.add("is-hidden");
      site.classList.remove("is-hidden");
      site.classList.add("is-visible");
    }, 500);
  };

  window.setTimeout(typeNext, 400);
};

runIntro();

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = navLinks ? Array.from(navLinks.querySelectorAll("a")) : [];

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState);

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (navItems.length) {
  const navMap = new Map(
    navItems
      .map((link) => {
        const target = link.getAttribute("href");
        if (!target || !target.startsWith("#")) return null;
        return [target.slice(1), link];
      })
      .filter(Boolean)
  );

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const link = navMap.get(entry.target.id);
        if (!link) return;
        navItems.forEach((item) => {
          item.classList.remove("active");
          item.removeAttribute("aria-current");
        });
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      });
    },
    { threshold: 0.45 }
  );

  document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });
}

const form = document.getElementById("contact-form");
const status = document.querySelector(".form-status");

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameField = form.elements.namedItem("name");
    const emailField = form.elements.namedItem("email");
    const serviceField = form.elements.namedItem("service");
    const budgetField = form.elements.namedItem("budget");
    const messageField = form.elements.namedItem("message");
    const consentField = form.elements.namedItem("consent");

    if (!(nameField instanceof HTMLInputElement)) return;
    if (!(emailField instanceof HTMLInputElement)) return;
    if (!(serviceField instanceof HTMLSelectElement)) return;
    if (!(budgetField instanceof HTMLSelectElement)) return;
    if (!(messageField instanceof HTMLTextAreaElement)) return;
    if (!(consentField instanceof HTMLInputElement)) return;

    const errors = [];
    status.classList.remove("success", "error");

    [nameField, emailField, serviceField, budgetField, messageField].forEach((field) => {
      field.classList.remove("invalid");
    });
    consentField.classList.remove("invalid");

    if (nameField.value.trim().length < 2) {
      errors.push("Please enter your full name.");
      nameField.classList.add("invalid");
    }

    const emailValue = emailField.value.trim();
    const emailValid = /^\S+@\S+\.\S+$/.test(emailValue);
    if (!emailValid) {
      errors.push("Please provide a valid email address.");
      emailField.classList.add("invalid");
    }

    if (!serviceField.value) {
      errors.push("Please select a service.");
      serviceField.classList.add("invalid");
    }

    if (!budgetField.value) {
      errors.push("Please select a budget range.");
      budgetField.classList.add("invalid");
    }

    if (messageField.value.trim().length < 10) {
      errors.push("Please share a few details about your project.");
      messageField.classList.add("invalid");
    }

    if (!consentField.checked) {
      errors.push("Please agree to be contacted about your request.");
      consentField.classList.add("invalid");
    }

    if (errors.length) {
      status.textContent = errors[0];
      status.classList.add("error");
      return;
    }

    status.textContent = "Thanks! Your message has been sent. Our team will reach out within 24 hours.";
    status.classList.add("success");
    form.reset();
  });

  form.querySelectorAll("input, textarea, select").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
      status.classList.remove("error", "success");
    });
    field.addEventListener("change", () => {
      field.classList.remove("invalid");
      status.classList.remove("error", "success");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("is-visible"));
}

const year = document.getElementById("year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
