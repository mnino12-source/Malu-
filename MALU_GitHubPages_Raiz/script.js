// Menú móvil: abrir/cerrar y cerrar al elegir un destino.
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Cerrar navegación" : "Abrir navegación");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Filtros: todas las tarjetas conservan su lugar y se ocultan según categoría.
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const wanted = btn.dataset.filter;
  document.querySelectorAll(".phone-project").forEach(card => {
    const categories = card.dataset.category.split(" ");
    card.hidden = !(wanted === "all" || categories.includes(wanted));
  });
}));

// Casos de proyecto: abre una ficha con descripción y participación.
const cases = {
  vincere: {
    title:"Vincere", category:"BRANDING · JOYERÍA",
    image:"assets/proyecto-vincere-perfil.webp",
    description:"Vincere Joyería es mi emprendimiento. Desde este proyecto vivo el proceso de construir y comunicar una marca propia: presentar joyas de oro 18K, contar el valor de cada pieza, crear contenido y mantener una relación cercana con quienes buscan asesoría personalizada.",
    role:"Emprendimiento propio: desarrollo de marca, estrategia de contenido, comunicación digital, creación audiovisual y apoyo a la estrategia comercial. Los resultados y métricas se pueden incorporar cuando tengas los datos definitivos."
  },
  happy: {
    title:"Happy Genius", category:"COMUNICACIÓN · EDUCACIÓN",
    image:"assets/proyecto-happy-genius-perfil.webp",
    description:"Estrategia de comunicación y contenido para mostrar la experiencia educativa de una manera cercana, visual y diferenciadora, conectando tanto con niños como con sus familias.",
    role:"Social media, estrategia de contenido, copywriting, dirección creativa y conceptualización. Añade aquí ejemplos concretos de piezas o campañas."
  },
  ars: {
    title:"Ars", category:"CONTENIDO · EDUCACIÓN",
    image:"assets/proyecto-ars-perfil.webp",
    description:"Comunicación digital para formación educativa. El proyecto busca presentar la oferta educativa con claridad y construir una percepción cercana y profesional.",
    role:"Contenido, copywriting, social media y conceptualización. Completa con las tareas específicas que realizaste."
  },
  tiny: {
    title:"Tiny Talkers", category:"SOCIAL MEDIA · INGLÉS INFANTIL",
    image:"assets/proyecto-tiny-talkers-perfil.webp",
    description:"Comunicación y contenido para formación en inglés infantil. La propuesta busca construir una comunicación atractiva para padres y niños y presentar el aprendizaje como una experiencia dinámica y accesible.",
    role:"Contenido, social media, copywriting y conceptualización. Añade las publicaciones, videos o resultados que quieras destacar."
  }
};
const modal = document.getElementById("projectModal");
function openCase(key) {
  const data = cases[key];
  if (!data) return;
  document.getElementById("modalImage").src = data.image;
  document.getElementById("modalImage").alt = data.title;
  document.getElementById("modalCategory").textContent = data.category;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalDescription").textContent = data.description;
  document.getElementById("modalRole").textContent = data.role;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeCase() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-project]").forEach(btn => btn.addEventListener("click", () => openCase(btn.dataset.project)));
document.getElementById("modalClose").addEventListener("click", closeCase);
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeCase));
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeCase(); });
modal.querySelector(".modal-contact").addEventListener("click", closeCase);

// Copiar colores del branding con confirmación.
let toastTimer;
document.querySelectorAll(".swatches button").forEach(btn => btn.addEventListener("click", async () => {
  const color = btn.dataset.color;
  try {
    await navigator.clipboard.writeText(color);
    document.getElementById("swatchFeedback").textContent = `${color} copiado al portapapeles ♡`;
  } catch {
    document.getElementById("swatchFeedback").textContent = `Código seleccionado: ${color}`;
  }
  const toast = document.getElementById("toast");
  toast.textContent = `Color ${color} copiado ♡`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}));

// Formulario funcional: prepara un email dirigido al correo real de Malú.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();
  const subject = encodeURIComponent(`Contacto desde el portafolio — ${name}`);
  const body = encodeURIComponent(`${message}\n\nNombre: ${name}\nCorreo: ${email}`);
  window.location.href = `mailto:malunino2509@gmail.com?subject=${subject}&body=${body}`;
});

// Animación de entrada al desplazarse.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}

// Carrusel de portada: los iconos cambian la pose de Malú y destacan el área elegida.
const heroSlides = [
  {src:"assets/malu-role-6.webp", alt:"Malú con su agenda: bienvenida al portafolio", label:"Ideas que conectan"},
  {src:"assets/malu-role-2.webp", alt:"Malú grabando con su cámara", label:"Filmmaking"},
  {src:"assets/malu-role-3.webp", alt:"Malú trabajando en su computador", label:"Community management"},
  {src:"assets/malu-role-4.webp", alt:"Malú dirigiendo una producción audiovisual", label:"Dirección audiovisual"}
];
const heroCharacter = document.querySelector(".hero-malu");
const shortcutButtons = [...document.querySelectorAll(".shortcut")];
let activeSlide = -1;
let slideTimer;
function setHeroSlide(index, restart=true) {
  activeSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[activeSlide];
  heroCharacter.classList.add("pose-changing");
  window.setTimeout(() => {
    heroCharacter.src = slide.src;
    heroCharacter.alt = slide.alt;
    heroCharacter.classList.remove("pose-changing");
  }, 160);
  shortcutButtons.forEach((button,i) => {
    button.classList.toggle("active", i === activeSlide);
    button.setAttribute("aria-pressed", String(i === activeSlide));
  });
  if (restart) {
    window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => setHeroSlide(activeSlide + 1, false), 5200);
  }
}
shortcutButtons.forEach(button => button.addEventListener("click", () => setHeroSlide(Number(button.dataset.slide))));
slideTimer = window.setInterval(() => setHeroSlide(activeSlide + 1, false), 5200);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) window.clearInterval(slideTimer);
  else slideTimer = window.setInterval(() => setHeroSlide(activeSlide + 1, false), 5200);
});

// Halo sutil que acompaña el cursor en computador.
const aura = document.querySelector(".cursor-aura");
if (window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", e => {
    aura.style.left = `${e.clientX}px`;
    aura.style.top = `${e.clientY}px`;
  });
}
