document.addEventListener("DOMContentLoaded", () => {
  // 1. CONFIGURAÇÃO DO CARROSSEL (SWIPER)
  // Certifique-se de que o link do Swiper JS esteja no seu HTML
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1, // Padrão para celular
    spaceBetween: 20, // Espaço entre os cards
    loop: true, // Carrossel infinito
    grabCursor: true, // Cursor de "mãozinha" ao passar o mouse

    // Animação de transição
    speed: 800,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },

    // Setas de Navegação
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    // Bolinhas de Paginação
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: false, // Mantém todas as bolinhas visíveis como no Figma
    },

    // RESPONSIVIDADE (Lado a lado)
    breakpoints: {
      768: {
        slidesPerView: 2, // 2 itens em tablets
        spaceBetween: 25,
      },
      1024: {
        slidesPerView: 3, // 3 itens em desktops (conforme solicitado)
        spaceBetween: 30,
      },
    },
  });

  // 2. SMOOTH SCROLL (ROLAGEM SUAVE)
  // Ajustado para compensar a altura do seu Header fixo
  document.querySelectorAll('.nav-links a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = 80; // Altura aproximada do seu menu
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});
