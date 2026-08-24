(function () {
  "use strict";

  const WHATSAPP = "https://wa.me/923135587242?text=Hi%20Suleman%2C%20I%27d%20like%20to%20discuss%20a%20project.";
  const navItems = [
    ["Home", "index.html"],
    ["Services", "services.html"],
    ["Pricing", "pricing.html"],
    ["About", "about.html"],
    ["Projects", "projects.html"],
    ["Contact", "contact.html"]
  ];

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navMarkup = navItems.map(function (item) {
    const active = currentPage === item[1] ? ' class="active" aria-current="page"' : "";
    return '<a href="' + item[1] + '"' + active + '>' + item[0] + '</a>';
  }).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="topline"></div>
      <header class="site-header">
        <div class="nav-wrap">
          <a href="index.html" class="brand" aria-label="Suleman Digital home">
            <span class="brand-mark">S</span><span class="brand-copy">Suleman Digital</span>
          </a>
          <nav class="nav-links" id="primary-nav" aria-label="Primary navigation">
            ${navMarkup}
            <a class="nav-mobile-cta" href="${WHATSAPP}" target="_blank" rel="noreferrer">Start a project</a>
          </nav>
          <div class="nav-actions">
            <button class="theme-toggle" type="button" aria-label="Toggle light and dark mode"><span class="sun">☀</span><span class="moon">☾</span></button>
            <a class="button button-small button-primary nav-cta" href="${WHATSAPP}" target="_blank" rel="noreferrer">Book Free Consultation <span>→</span></a>
            <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu"><i></i><i></i></button>
          </div>
        </div>
      </header>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand brand-footer"><span class="brand-mark">S</span><span class="brand-copy">Suleman Digital</span></a>
            <p>Professional websites and social media support for businesses in Pakistan, the UK, USA, UAE, Canada and Australia.</p>
            <div class="footer-contact"><span>+92 313 5587242</span><span>Pakistan • Working worldwide</span></div>
          </div>
          <div><span class="footer-label">Services</span><a href="services.html">WordPress Websites</a><a href="services.html">Business Websites</a><a href="services.html">Social Media</a><a href="services.html">Website Maintenance</a></div>
          <div><span class="footer-label">Company</span><a href="index.html">Home</a><a href="about.html">About</a><a href="projects.html">Our Projects</a><a href="pricing.html">Pricing</a><a href="contact.html">Contact</a></div>
          <div><span class="footer-label">Connect</span><a href="https://www.linkedin.com/in/suleman-sagheer-web-developer/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.instagram.com/sulemansagheer75/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://x.com/SulemanSag90336" target="_blank" rel="noreferrer">Twitter / X ↗</a><a href="https://suleman-sagheer-portfolio.vercel.app/" target="_blank" rel="noreferrer">Portfolio ↗</a><a href="${WHATSAPP}" target="_blank" rel="noreferrer">WhatsApp ↗</a><span class="availability"><i></i> Available for projects</span></div>
        </div>
        <div class="footer-bottom"><span>© <span id="year"></span> Suleman Digital. All rights reserved.</span><span>Websites and content built to bring in customers.</span></div>
      </footer>`;
  }

  const savedTheme = localStorage.getItem("sds-theme");
  if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";

  const themeButton = document.querySelector(".theme-toggle");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      const isDark = document.documentElement.dataset.theme === "dark";
      document.documentElement.dataset.theme = isDark ? "light" : "dark";
      localStorage.setItem("sds-theme", isDark ? "light" : "dark");
    });
  }

  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("project-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const message = [
        "Hi Suleman, I'd like to discuss a project.",
        "Name: " + (data.get("name") || ""),
        "Business: " + (data.get("business") || ""),
        "Service: " + (data.get("service") || ""),
        "Budget: " + (data.get("budget") || ""),
        "Details: " + (data.get("details") || "")
      ].join("\n");
      window.open("https://wa.me/923135587242?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
      const success = document.getElementById("form-success");
      if (success) success.hidden = false;
    });
  }
})();
