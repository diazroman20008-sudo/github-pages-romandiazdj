/* ============================================================
   CONFIGURACIÓN — EDITÁ ESTOS VALORES
   ============================================================ */
const CONFIG = {
  // Próximo evento
  evento: {
    fecha:  "Sábado 12 de Abril · 23:00 hs",
    lugar:  "Club / Ciudad",
    linkPassline:  "https://passline.com/TULINK",
    linkMesasVip:  "https://wa.me/5491100000000",
    flyerSrc:      "img/flyer-evento.jpg",
  },

  // Instagram
  instagram: "https://instagram.com/TUUSUARIO",

  // Fotos para el carrusel y la galería modal
  // Agregá tantas rutas como quieras
  fotos: [
    "img/IMG_0055.jpg",
    "img/IMG_0062.jpg",
    "img/IMG_0095.jpg",
    "img/IMG_2143.jpg",

  ],
};

/* ============================================================
   HEADER: scroll effect
   ============================================================ */
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

/* ============================================================
   HEADER: burger / menú móvil
   ============================================================ */
const burgerBtn  = document.getElementById("burger-btn");
const mobileNav  = document.getElementById("mobile-nav");

burgerBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  burgerBtn.classList.toggle("open", isOpen);
  burgerBtn.setAttribute("aria-expanded", isOpen);
  mobileNav.setAttribute("aria-hidden", !isOpen);
});

// Cerrar menú móvil al hacer click en un link
mobileNav.querySelectorAll(".mobile-nav__link").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    burgerBtn.classList.remove("open");
    burgerBtn.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  });
});

/* ============================================================
   EVENTO: poblar datos dinámicos
   ============================================================ */
const eventoFecha = document.getElementById("proximo-evento-fecha");
const eventoLugar = document.getElementById("proximo-evento-lugar");
const linkPassline  = document.getElementById("link-passline");
const linkMesasVip  = document.getElementById("link-mesas-vip");
const linkInstagram = document.getElementById("link-instagram");
const flyerImg      = document.querySelector(".entradas__card-img");

if (eventoFecha)  eventoFecha.textContent      = CONFIG.evento.fecha;
if (eventoLugar)  eventoLugar.textContent      = CONFIG.evento.lugar;
if (linkPassline) linkPassline.href            = CONFIG.evento.linkPassline;
if (linkMesasVip) linkMesasVip.href            = CONFIG.evento.linkMesasVip;
if (linkInstagram) linkInstagram.href          = CONFIG.instagram;
if (flyerImg) {
  flyerImg.src = CONFIG.evento.flyerSrc;
  flyerImg.alt = `Flyer — ${CONFIG.evento.fecha} en ${CONFIG.evento.lugar}`;
}

/* ============================================================
   CARRUSEL: inyectar imágenes (duplicadas para loop infinito)
   ============================================================ */
const carruselTrack = document.getElementById("carrusel-track");

if (carruselTrack && CONFIG.fotos.length > 0) {
  // Duplicamos para el efecto de scroll infinito sin salto
  const allFotos = [...CONFIG.fotos, ...CONFIG.fotos];

  allFotos.forEach((src, i) => {
    const item = document.createElement("div");
    item.className = "carrusel__item";

    const img = document.createElement("img");
    img.src     = src;
    img.alt     = `Foto en vivo ${(i % CONFIG.fotos.length) + 1}`;
    img.loading = "lazy";
    img.width   = 300;
    img.height  = 300;

    item.appendChild(img);
    carruselTrack.appendChild(item);
  });
}

/* ============================================================
   MODAL GALERÍA
   ============================================================ */
const btnAbrirGaleria = document.getElementById("btn-abrir-galeria");
const modalGaleria    = document.getElementById("modal-galeria");
const modalClose      = document.getElementById("modal-close");
const modalGrid       = document.getElementById("modal-grid");

// Poblar grid del modal
if (modalGrid && CONFIG.fotos.length > 0) {
  CONFIG.fotos.forEach((src, i) => {
    const img     = document.createElement("img");
    img.src       = src;
    img.alt       = `Foto en vivo ${i + 1}`;
    img.loading   = "lazy";
    modalGrid.appendChild(img);
  });
}

function abrirModal() {
  modalGaleria.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function cerrarModal() {
  modalGaleria.setAttribute("hidden", "");
  document.body.style.overflow = "";
  btnAbrirGaleria.focus();
}

if (btnAbrirGaleria) btnAbrirGaleria.addEventListener("click", abrirModal);
if (modalClose)      modalClose.addEventListener("click", cerrarModal);

// Cerrar con Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalGaleria.hasAttribute("hidden")) {
    cerrarModal();
  }
});

// Cerrar al hacer click fuera del grid
modalGaleria?.addEventListener("click", (e) => {
  if (e.target === modalGaleria) cerrarModal();
});

/* ============================================================
   FOOTER: año dinámico
   ============================================================ */
const footerYear = document.getElementById("footer-year");
if (footerYear) footerYear.textContent = new Date().getFullYear();

/* ============================================================
   SMOOTH SCROLL para IE / browsers sin soporte nativo
   (Solo como fallback; CSS scroll-behavior ya lo maneja)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});