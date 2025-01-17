document.documentElement.classList.add("loaded"); // когда страница загрузилась

window.addEventListener("DOMContentLoaded", windowLoad); // для анимации для первых экранов, чтобы ничего не дергалось

function windowLoad() {}; // для анимации для первых экранов, чтобы ничего не дергалось


// Открытие и закрытие бургера

const cookiePopup = document.querySelector(".cookie-popup");

const popupStorage2 = localStorage.getItem("cookie-popup");

const popup = document.querySelector(".popup");

if (popupStorage2 !== null) {

  cookiePopup ? cookiePopup.classList.add("disabled") : "";
}

const menu = document.querySelector(".header__menu");

document.addEventListener("click", function (e) {

  const elementInteractive = e.target;

  if (elementInteractive.closest(".header__link_button")) {
    menu.classList.remove("active")
    popup ? popup.classList.add("active") : "";
    document.body.style.overflow = "";
  }

  if (elementInteractive.closest(".status-send__exit")) { // Открытие и закрытие бургера
    document.querySelector(".status-send") ? document.querySelector(".status-send").classList.remove("active") : "";
    document.querySelector(".status-send__item.active") ? document.querySelector(".status-send__item.active").classList.remove("active") : "";
  }

  if (elementInteractive.closest(".status-send__close")) { // Открытие и закрытие бургера
    document.querySelector(".status-send") ? document.querySelector(".status-send").classList.remove("active") : "";
    document.querySelector(".status-send__item.active") ? document.querySelector(".status-send__item.active").classList.remove("active") : "";
  }

  if (elementInteractive.closest(".popup-go")) {
    popup ? popup.classList.add("active") : "";
  }

  if (elementInteractive.closest(".popup__exit")) {
    popup ? popup.classList.remove("active") : "";
  }
  
  if (elementInteractive.closest(".popup__close")) {
    popup ? popup.classList.remove("active") : "";
  }

  if (elementInteractive.closest(".cookie-popup__button")) {
    cookiePopup ? cookiePopup.classList.add("disabled") : "";
    localStorage.setItem("cookie-popup", 'yes');
  }

  if (elementInteractive.closest(".tab-open")) {
    document.querySelectorAll(".tab-open").forEach(function (e) {
      e.classList.remove('active');
    })
    elementInteractive.closest(".tab-open").classList.add("active")
  }

  if (elementInteractive.closest(".burger")) { // Открытие и закрытие бургера
    menu.classList.add("active")
    document.body.style.overflow = "hidden";
  }

  if (elementInteractive.closest(".header__exit-menu")) { // Открытие и закрытие бургера 
    menu.classList.remove("active")
    document.body.style.overflow = "";
  }

  if (elementInteractive.closest(".nav__link")) { // Открытие и закрытие бургера
    menu.classList.remove("active")
    document.body.style.overflow = "";
  }

  if (elementInteractive.closest(".reviews-slider__see")) {
    const parent = elementInteractive.closest(".reviews-slider__slide");
    elementInteractive.closest(".reviews-slider__see").classList.toggle('active');
    parent.querySelector(".reviews-slider__text").classList.toggle('hidden-text');
  }

  if (elementInteractive.closest(".faq__button")) {

    const faqItem = elementInteractive.closest(".faq__item");

    const faqBottom = faqItem.querySelector(".faq__bottom");

    if (!faqItem.classList.contains("active")) {

      document.querySelectorAll(".faq__item").forEach(function (e) {
        e.classList.remove("active");
        gsap.to(e.querySelector(".faq__bottom"), {
          height: 0,
        });
      })

      faqItem.classList.add("active");

      gsap.to(faqBottom, {
        height: 'auto',
      });

    } else if (faqItem.classList.contains("active")) {

      faqItem.classList.remove("active");

      gsap.to(faqBottom, {
        height: 0,
      });
    }

  }

  if (elementInteractive.closest(".footer__button")) {

    const footerItem = elementInteractive.closest(".footer__item");

    const footerNav = footerItem.querySelector(".footer-nav");

    if (!footerItem.classList.contains("active")) {

      document.querySelectorAll(".footer__item").forEach(function (e) {
        e.classList.remove("active");
        gsap.to(e.querySelector(".footer-nav"), {
          height: 0,
        });
      })

      footerItem.classList.add("active");

      gsap.to(footerNav, {
        height: 'auto',
      });

    } else if (footerItem.classList.contains("active")) {

      footerItem.classList.remove("active");

      gsap.to(footerNav, {
        height: 0,
      });
    }

  }
})



// Плагин загрузки изображений и видео

const rdUpload = document.querySelectorAll(".rd-upload");

const body = document.body;

if (rdUpload) {
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0,
  }

  const callback = function (entries, observer) {

    entries.forEach(entry => {
      const elementEntry = entry.target;
      if (entry.isIntersecting) {

        if (!elementEntry.classList.contains("rd-load")) {
          elementEntry.classList.add("rd-load");

          let rdUploadBackgroundImage = elementEntry.querySelectorAll(".rd-background");

          let rdUploadImage = elementEntry.querySelectorAll("img");

          let rdUploadVideo = elementEntry.querySelectorAll("video");

          let rdUploadPicture = elementEntry.querySelectorAll("picture");

          if (elementEntry.classList.contains("rd-background")) {

            let elementEntryBackgroundImageDataImage = elementEntry.dataset.rdImage;

            elementEntry.style.backgroundImage = `url(${elementEntryBackgroundImageDataImage})`;
          }

          if (rdUploadBackgroundImage) {
            rdUploadBackgroundImage.forEach(function (rdUploadBackgroundImage) {

              let rdUploadBackgroundImageDataImage = rdUploadBackgroundImage.dataset.rdImage;

              rdUploadBackgroundImage.style.backgroundImage = `url(${rdUploadBackgroundImageDataImage})`;

            })
          }

          if (rdUploadImage) {
            rdUploadImage.forEach(function (rdUploadImage) {

              if (!rdUploadImage.closest("picture")) {
                let rdUploadImageDataImage = rdUploadImage.dataset.rdImage;

                rdUploadImage.setAttribute("src", `${rdUploadImageDataImage}`);
              }

            })
          }

          if (rdUploadPicture) {
            rdUploadPicture.forEach(function (rdUploadPicture) {

              let rdUploadPictureSource = rdUploadPicture.querySelectorAll("source");

              rdUploadPictureSource.forEach(function (rdUploadPictureSource) {

                let rdUploadPictureSourceImage = rdUploadPictureSource.dataset.rdImage;

                rdUploadPictureSource.setAttribute("srcset", `${rdUploadPictureSourceImage}`);

              })

            })
          }

          if (rdUploadVideo) {
            rdUploadVideo.forEach(function (rdUploadVideo) {

              let rdUploadVideoDataVideo = rdUploadVideo.dataset.rdVideo;
              let rdUploadVideoDataImage = rdUploadVideo.dataset.rdImage;

              rdUploadVideo.setAttribute("src", `${rdUploadVideoDataVideo}`);

              rdUploadVideo.setAttribute("poster", `${rdUploadVideoDataImage}`);

            })
          }
        }

      }

    })

  }

  const observer = new IntersectionObserver(callback, options);

  rdUpload.forEach(i => {
    observer.observe(i);
  })
}

const headerAddress = document.querySelector(".header__address");

menu

if (document.body.clientWidth < 992) {
  if (menu && headerAddress) {
    menu.append(headerAddress);
  }
}

const heroSlider = document.querySelector(".hero-slider");

if (heroSlider) {
  const heroSwiper = new Swiper(heroSlider, {
    observer: true,
    observeParents: true,
    watchOverflow: true,
    slidesPerView: 1,
    spaceBetween: 0,
    direction: 'horizontal',
    speed: 500,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      waitForTransition: false,
    },
    navigation: {
      nextEl: '.hero-slider-next',
      prevEl: '.hero-slider-prev',
    },
  });
}

const compSlider = document.querySelectorAll(".cards-swiper-catalog");
const compSpec = document.querySelectorAll(".cards-swiper-spec");

function sliderInit(classer, index) {
  const cardsSwiperCatalogSwiper = new Swiper(classer, {
    observer: true,
    observeParents: true,
    watchOverflow: true,
    slidesPerView: 1,
    spaceBetween: 0,
    direction: 'horizontal',
    navigation: {
      nextEl: `.cards-swiper-catalog-next-${index}`,
      prevEl: `.cards-swiper-catalog-prev-${index}`,
    },
    pagination: {
      el: `.cards-swiper-catalog-pagination-${index}`,
      clickable: true,
    },
  });
}

function sliderInitSpec(classer, index) {
  const cardsSwiperSpecSwiper = new Swiper(classer, {
    observer: true,
    observeParents: true,
    watchOverflow: true,
    slidesPerView: 1,
    spaceBetween: 0,
    direction: 'horizontal',
    navigation: {
      nextEl: `.cards-swiper-spec-next-${index}`,
      prevEl: `.cards-swiper-spec-prev-${index}`,
    },
    pagination: {
      el: `.cards-swiper-spec-pagination-${index}`,
      clickable: true,
    },
  });
}

if (compSlider) {
  compSlider.forEach(function (e, i) {

    e.querySelector(".cards-swiper-catalog-prev").classList.add(`cards-swiper-catalog-prev-${i}`);

    e.querySelector(".cards-swiper-catalog-next").classList.add(`cards-swiper-catalog-next-${i}`);

    e.querySelector(".cards-swiper-catalog-pagination").classList.add(`cards-swiper-catalog-pagination-${i}`);

    sliderInit(e, i);
  });
};

if (compSpec) {
  compSpec.forEach(function (e, i) {

    e.querySelector(".cards-swiper-spec-prev").classList.add(`cards-swiper-spec-prev-${i}`);

    e.querySelector(".cards-swiper-spec-next").classList.add(`cards-swiper-spec-next-${i}`);

    e.querySelector(".cards-swiper-spec-pagination").classList.add(`cards-swiper-spec-pagination-${i}`);

    sliderInitSpec(e, i);
  });
};

const tabOpen = document.querySelectorAll(".tab-open");

const tabContent = document.querySelectorAll(".tab-content");

if (tabOpen && tabContent) {
  tabOpen.forEach(function (tabsBtn) {

    tabsBtn.addEventListener("click", function (event) {

      const path = event.currentTarget.dataset.path;

      tabContent.forEach(function (tabContent) {
        tabContent.classList.remove("active")
      })

      document.querySelector(`[data-target="${path}"]`).classList.add("active")
    })
  })
}

const specSlider = document.querySelector(".spec-slider");

if (specSlider) {
  const specSwiper = new Swiper(specSlider, {
    observer: true,
    observeParents: true,
    watchOverflow: true,
    slidesPerView: 'auto',
    direction: 'horizontal',
    pagination: {
      el: ".spec-slider-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: '.spec-slider-next',
      prevEl: '.spec-slider-prev',
    },
    breakpoints: {
      320: {
        spaceBetween: 8
      },
      600: {
        spaceBetween: 24
      },
      991: {
        spaceBetween: 32,
      }
    },
  });
}

const reviewsSlider = document.querySelector(".reviews-slider");

if (reviewsSlider) {
  const reviewsSwiper = new Swiper(reviewsSlider, {
    observer: true,
    observeParents: true,
    watchOverflow: true,
    slidesPerView: 'auto',
    direction: 'horizontal',
    pagination: {
      el: ".reviews-slider-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: '.reviews-slider-next',
      prevEl: '.reviews-slider-prev',
    },
    breakpoints: {
      320: {
        spaceBetween: 8
      },
      600: {
        spaceBetween: 24
      },
      991: {
        spaceBetween: 32,
      }
    },
  });
}

const reviewsSliderSlide = document.querySelectorAll(".reviews-slider__slide");

let heightHinner = 0;

document.body.clientWidth > 601 ? heightHinner = 145 : heightHinner = 75;

if (reviewsSliderSlide) {
  reviewsSliderSlide.forEach(function (e) {
    let styles = getComputedStyle(e.querySelector(".reviews-slider__text"))

    if (parseInt(styles.height) < heightHinner) {
      e.querySelector(".reviews-slider__text").classList.remove("hidden-text");
      e.querySelector(".reviews-slider__see").style.display = "none";
    } else {
      e.querySelector(".reviews-slider__text").classList.add("hidden-text");
    }
  })
}


const maps = document.querySelector(".maps");

if (maps) {

  ymaps.ready(init);

  function init() {
    const myMap1 = new ymaps.Map(
      "map1", {
        center: [55.361277569360425, 85.98418749999998],
        zoom: 16,
      },
    );

    let myPlacemark1 = new ymaps.Placemark(myMap1.getCenter(55.361277569360425, 85.98418749999998), {}, { // Если нужно чтобы точка была слегка смещена
      iconLayout: 'default#image',
    });

    myMap1.geoObjects.add(myPlacemark1);

    const myMap2 = new ymaps.Map(
      "map2", {
        center: [55.67037106905511, 86.27313999999997],
        zoom: 16,
      },
    );

    let myPlacemark2 = new ymaps.Placemark(myMap2.getCenter(55.67037106905511, 86.27313999999997), {}, { // Если нужно чтобы точка была слегка смещена
      iconLayout: 'default#image',
    });

    myMap2.geoObjects.add(myPlacemark2);
  }

}

const contactsSlider = document.querySelector(".contacts-slider");

if (contactsSlider) {
  const contactsSwiper = new Swiper(contactsSlider, {
    observer: true,
    observeParents: true,
    watchOverflow: true,
    slidesPerView: 1,
    direction: 'horizontal',
    allowTouchMove: false,
    pagination: {
      el: ".contacts-slider-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: '.contacts-slider-next',
      prevEl: '.contacts-slider-prev',
    },
    breakpoints: {
      320: {
        spaceBetween: 8
      },
      600: {
        spaceBetween: 24
      },
      991: {
        spaceBetween: 32,
      }
    },
  });
}