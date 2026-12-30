// Número único para todos os botões de WhatsApp (55 + DDD + número)
const WHATSAPP_NUMBER = "5514988277254";

// Configura todos os links/botões com a classe .js-whatsapp
document.querySelectorAll(".js-whatsapp").forEach((btn) => {
  const message =
    btn.dataset.msg ||
    "Olá! Vim pelo site da Ebenézer Ar Condicionado e gostaria de um orçamento.";

  btn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
});

// Menu mobile responsivo
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Ano automático no rodapé
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Carrossel automático (2 segundos) com pausa ao segurar o clique/toque
const carousel = document.getElementById("areaCarousel");
if (carousel) {
  const slides = carousel.querySelectorAll(".carousel-img");
  let currentIndex = 0;
  let timer = null;

  const showNextSlide = () => {
    slides[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add("active");
  };

  const startCarousel = () => {
    if (slides.length > 1 && !timer) {
      timer = setInterval(showNextSlide, 2000);
    }
  };

  const stopCarousel = () => {
    clearInterval(timer);
    timer = null;
  };

  // Inicia automaticamente
  startCarousel();

  // Pausa ao pressionar (mouse ou toque)
  carousel.addEventListener("pointerdown", stopCarousel);

  // Volta ao soltar em qualquer lugar da tela ou ao sair/cancelar
  window.addEventListener("pointerup", startCarousel);
  carousel.addEventListener("pointercancel", startCarousel);
  carousel.addEventListener("pointerleave", startCarousel);
}
