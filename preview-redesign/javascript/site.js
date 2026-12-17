const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.getElementById("site-navigation");
const siteHeader = document.querySelector(".site-header");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

if (menuToggle && siteNavigation) {
  const desktopQuery = window.matchMedia("(min-width: 64rem)");

  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    siteNavigation.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen && !desktopQuery.matches);
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  siteNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !siteNavigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  desktopQuery.addEventListener("change", () => setMenuOpen(false));
}

if (siteHeader) {
  let scrollFrame = null;

  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    scrollFrame = null;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (scrollFrame == null) scrollFrame = window.requestAnimationFrame(updateHeader);
    },
    { passive: true },
  );

  updateHeader();
}

const horariosAtencion = {
  local: { apertura: 9 * 60, cierre: 24 * 60 },
  delivery: { apertura: 19 * 60, cierre: 24 * 60 },
};

const formatearHora = (minutos) => {
  const hora = String(Math.floor(minutos / 60) % 24).padStart(2, "0");
  const minuto = String(minutos % 60).padStart(2, "0");
  return `${hora}:${minuto}`;
};

const horaActualEnChuy = () => {
  const partes = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Montevideo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const hora = Number(partes.find((parte) => parte.type === "hour")?.value || 0);
  const minuto = Number(partes.find((parte) => parte.type === "minute")?.value || 0);
  return hora * 60 + minuto;
};

const actualizarEstadoLocal = () => {
  const ahora = horaActualEnChuy();

  document.querySelectorAll(".open-status[data-horario]").forEach((estado) => {
    const horario = horariosAtencion[estado.dataset.horario];
    const texto = estado.querySelector(".open-status__texto");
    if (!horario || !texto) return;

    const abierto = ahora >= horario.apertura && ahora < horario.cierre;
    estado.dataset.estado = abierto ? "abierto" : "cerrado";
    texto.textContent = abierto
      ? `Abierto · hasta las ${formatearHora(horario.cierre)}`
      : `Cerrado · abre a las ${formatearHora(horario.apertura)}`;
  });
};

if (document.querySelector(".open-status[data-horario]")) {
  actualizarEstadoLocal();
  window.setInterval(actualizarEstadoLocal, 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) actualizarEstadoLocal();
  });
}

const revealElements = document.querySelectorAll(
  ".menu-hero__inner, .menu-summary, .hours-section__copy, .hours-list, .payment-card",
);

if (!reducedMotionQuery.matches && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10%", threshold: 0.12 },
  );

  revealElements.forEach((element) => {
    const siblings = Array.from(element.parentElement?.children || []);
    const siblingIndex = Math.max(0, siblings.indexOf(element));
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 3) * 70}ms`);
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
