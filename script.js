document.addEventListener("DOMContentLoaded", () => {

  const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");

  const menuOpenButton = document.querySelector("#menu-open-button");

  const menuCloseButton = document.querySelector("#menu-close-button");

  // Open mobile menu
  if (menuOpenButton) {
    menuOpenButton.addEventListener("click", () => {
      document.body.classList.toggle("show-mobile-menu");
    });
  }

  // Close mobile menu
  if (menuCloseButton) {
    menuCloseButton.addEventListener("click", () => {
      document.body.classList.remove("show-mobile-menu");
    });
  }

  // Close menu when nav link clicked
  navbarLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("show-mobile-menu");
    });
  });

  /* Swiper Slider */
  const swiper = new Swiper(".slider-container", {
    loop: true,
    grabCursor: true,
    spaceBetween: 25,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    breakpoints: {
      0: {
        slidesPerView: 1,
      },

      768: {
        slidesPerView: 2,
      },

      1024: {
        slidesPerView: 3,
      },
    },
  });

});