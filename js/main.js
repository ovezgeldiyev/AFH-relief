// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
const basket = document.getElementById("basket");
const searchBtn = document.getElementById("searchBtn");
const searchContent = document.getElementById("searchContent");
if (menuBtn) {
  menuBtn.onclick = function () {
    menu.classList.toggle("active");
    menuBtn.classList.toggle("active");
    body.classList.toggle("active");
  };
  window.onclick = function (event) {
    if (event.target == menu) {
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
      body.classList.remove("active");
    }
  };
}

// menu end
const basketBtn = document.getElementById("basketBtn");
const basketClose = document.getElementById("basketClose");
if (basketBtn) {
  basketBtn.onclick = () => {
    basket.classList.toggle("active");
    body.classList.add("active");
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    searchContent.classList.remove("active");
  };
  basketClose.onclick = () => {
    basket.classList.remove("active");
    body.classList.remove("active");
  };
}
window.addEventListener("click", function (e) {
  if (e.target == basket) {
    basket.classList.remove("active");
    body.classList.remove("active");
  }
});
if (searchBtn) {
  searchBtn.onclick = () => {
    searchContent.classList.toggle("active");
  };
}
// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
    if (header.classList.contains("uniq")) {
      header.classList.remove("big");
    }
  } else {
    header.classList.remove("sticky");
    if (header.classList.contains("uniq")) {
      header.classList.add("big");
    }
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}

// faq start
const faqBtn = document.querySelectorAll(".faqBtn");
const faqEvent = document.querySelectorAll(".faqEvent");
faqBtn.forEach((e) => {
  onFaqClick(faqBtn, faqEvent, e);
});
function onFaqClick(faqBtns, faqItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let faqId = currentBtn.getAttribute("data-faq");
    let currentTab = document.querySelector(faqId);
    const navCLose =
      currentTab.parentElement.querySelector(".nav__inner-close");

    if (navCLose) {
      navCLose.onclick = () => {
        currentBtn.classList.remove("active");
        currentTab.classList.remove("active");
        currentBtn.parentElement.parentElement.classList.remove("active");
        currentBtn.parentElement.classList.remove("active");
      };
    }
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".faqEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
        currentBtn.parentElement.parentElement.classList.remove("active");
        currentBtn.parentElement.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      faqBtn.forEach(function (item) {
        item.classList.remove("active");
        item.parentElement.classList.remove("active");
      });

      faqItems.forEach(function (item) {
        item.classList.remove("active");
        item.parentElement.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
      currentBtn.parentElement.parentElement.classList.add("active");
      currentBtn.parentElement.classList.add("active");
    }
  });
}

// faq end
// drop start
const dropBtn = document.querySelectorAll(".dropBtn");
const dropEvent = document.querySelectorAll(".dropEvent");
dropBtn.forEach((e) => {
  onDropClick(dropBtn, dropEvent, e);
});
function onDropClick(dropBtns, dropItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let dropId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(dropId);
    if (currentBtn.classList.contains("active")) {
      const drop = currentBtn.parentElement.querySelector(".dropEvent");
      if (drop) {
        drop.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      dropBtn.forEach(function (item) {
        item.classList.remove("active");
      });

      dropItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// drop end

// Slider initialization functions
function initSlidersRTL() {
  $(function () {
    $(".fory__inner-row").slick({
      infinite: false,
      variableWidth: true,
      arrows: false,
      dots: false,
      rtl: true,
      draggable: false,
    });
  });
  $(function () {
    $(".care__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      rtl: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
    $(".journey__slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      rtl: true,
      speed: 800,
      autoplay: true,
      autoplaySpeed: 2000,
    });

    $(".modallBtn").on("click", function () {
      const modalId = $(this).data("tab"); // e.g. "#modal-1"
      const slideIndex = $(this).data("index"); // clicked image index
      const $modal = $(modalId);
      setTimeout(() => {
        const $slider = $modal.find(".journey__slider");
        $slider.slick("setPosition"); // Fix layout issue
        $slider.slick("slickGoTo", slideIndex, true); // Go to clicked image
      }, 150);
    });
  });
  $(function () {
    $(".cpartners__inner-swiper").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      centerMode: true,
      arrows: false,
      dots: false,
      rtl: true,
      asNavFor: ".cpartners__inner-slider",
    });
    $(".cpartners__inner-slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      fade: true,
      rtl: true,
      asNavFor: ".cpartners__inner-swiper",
    });
  });

  $(function () {
    $(".hero__slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: false,
      speed: 1200,
      autoplay: true,
      autoplaySpeed: 2500,
      fade: true,
      rtl: true,
      asNavFor: ".heroNav__slider",
      responsive: [
        {
          breakpoint: 750,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
          },
        },
      ],
    });
  });
  $(function () {
    $(".heroNav__slider").slick({
      infinite: false,
      slidesToShow: 4,
      slidesToScroll: 4,
      arrows: false,
      dots: false,
      speed: 600,
      focusOnSelect: true,
      accesibility: false,
      draggable: false,
      swipe: false,
      rtl: true,
      touchMove: false,
      asNavFor: ".hero__slider",
    });
  });
  $(function () {
    $(".impact__inner-row").slick({
      infinite: false,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      rtl: true,
      responsive: [
        {
          breakpoint: 750,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(".intro__inner-slider").each(function (index, element) {
    let $slickElement = $(element);
    $slickElement.slick({
      infinite: false,
      slidesToShow: 1,
      slidesToScroll: 1,
      focusOnSelect: true,
      arrows: true,
      variableWidth: true,
      speed: 500,
      rtl: true,
      prevArrow: $slickElement.next().find(".prev"),
      nextArrow: $slickElement.next().find(".next"),
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: false,
          },
        },
      ],
    });
  });
  $(function () {
    $(".help__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      speed: 600,
      adaptiveHeight: true,
      rtl: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    $(".team__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      rtl: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    const $slider = $(".place__inner-slider");
    const $swiper = $(".place__inner-swiper");

    $slider.slick({
      infinite: false,
      slidesToShow: 3,
      slidesToScroll: 1,
      focusOnSelect: true,
      arrows: false,
      variableWidth: true,
      speed: 500,
      rtl: true,
      asNavFor: ".place__inner-swiper",
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: false,
            fade: true,
          },
        },
      ],
    });

    $swiper.slick({
      infinite: false,
      slidesToShow: 5,
      slidesToScroll: 5,
      focusOnSelect: true,
      arrows: false,
      focusOnSelect: true,
      accesibility: false,
      draggable: false,
      swipe: false,
      rtl: true,
      touchMove: false,
      speed: 500,
      asNavFor: ".place__inner-slider",
    });

    const placeSec = document.getElementById("placeSec");
    if (placeSec) {
      const nextButtons = document.querySelectorAll(".nextBtn");
      const prevButtons = document.querySelectorAll(".prevBtn");
      nextButtons.forEach((nextButton) => {
        nextButton.addEventListener("click", () => {
          $slider.slick("slickNext");
        });
      });
      prevButtons.forEach((prevButton) => {
        prevButton.addEventListener("click", () => {
          $slider.slick("slickPrev");
        });
      });
    }
  });
  /* ============================
   MOBILE SLIDER: NORMAL
============================ */
  function mobileOnlySlider() {
    $(".slider").slick({
      infinite: true,
      speed: 500,
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      rtl: true,
      responsive: [
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  }

  /* ============================
   MOBILE SLIDER: AUTOPLAY
============================ */
  function mobileOnlySliderAuto() {
    $(".sliderAuto").slick({
      infinite: true,
      speed: 800,
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 2000,
      dots: true,
      rtl: true,

      responsive: [
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  }

  /* ============================
   ONE CLEAN RESIZE LISTENER
============================ */
  function handleResize() {
    let isMobile = window.innerWidth < 930;

    /* ------- Normal Slider ------- */
    if (isMobile) {
      $(".slider").addClass("sliderMob");
      if (!$(".slider").hasClass("slick-initialized")) {
        mobileOnlySlider();
      }
    } else {
      $(".slider").removeClass("sliderMob");
      if ($(".slider").hasClass("slick-initialized")) {
        $(".slider").slick("unslick");
      }
    }

    /* ------- Auto Slider ------- */
    if (isMobile) {
      $(".sliderAuto").addClass("sliderMobAuto");
      if (!$(".sliderAuto").hasClass("slick-initialized")) {
        mobileOnlySliderAuto();
      }
    } else {
      $(".sliderAuto").removeClass("sliderMobAuto");
      if ($(".sliderAuto").hasClass("slick-initialized")) {
        $(".sliderAuto").slick("unslick");
      }
    }
  }

  /* Initialize */
  handleResize();
  $(window).resize(handleResize);
}

function initSlidersLTR() {
  $(function () {
    $(".fory__inner-row").slick({
      infinite: false,
      variableWidth: true,
      arrows: false,
      dots: false,
      draggable: false,
    });
  });
  $(function () {
    $(".care__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
    $(".journey__slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 800,
      autoplay: true,
      autoplaySpeed: 2000,
    });

    $(".modallBtn").on("click", function () {
      const modalId = $(this).data("tab");
      const slideIndex = $(this).data("index");
      const $modal = $(modalId);
      setTimeout(() => {
        const $slider = $modal.find(".journey__slider");
        $slider.slick("setPosition");
        $slider.slick("slickGoTo", slideIndex, true);
      }, 150);
    });
  });
  $(function () {
    $(".cpartners__inner-swiper").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      centerMode: true,
      arrows: false,
      dots: false,
      asNavFor: ".cpartners__inner-slider",
    });
    $(".cpartners__inner-slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      fade: true,
      asNavFor: ".cpartners__inner-swiper",
    });
  });
  $(function () {
    $(".hero__slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: false,
      speed: 1200,
      autoplay: true,
      autoplaySpeed: 2500,
      fade: true,
      asNavFor: ".heroNav__slider",
      responsive: [
        {
          breakpoint: 750,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
          },
        },
      ],
    });
  });
  $(function () {
    $(".heroNav__slider").slick({
      infinite: false,
      slidesToShow: 4,
      slidesToScroll: 4,
      arrows: false,
      dots: false,
      speed: 600,
      focusOnSelect: true,
      accesibility: false,
      draggable: false,
      swipe: false,
      touchMove: false,
      asNavFor: ".hero__slider",
    });
  });
  $(function () {
    $(".impact__inner-row").slick({
      infinite: false,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      responsive: [
        {
          breakpoint: 750,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(".intro__inner-slider").each(function (index, element) {
    let $slickElement = $(element);
    $slickElement.slick({
      infinite: false,
      slidesToShow: 1,
      slidesToScroll: 1,
      focusOnSelect: true,
      arrows: true,
      variableWidth: true,
      speed: 500,
      prevArrow: $slickElement.next().find(".prev"),
      nextArrow: $slickElement.next().find(".next"),
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: false,
          },
        },
      ],
    });
  });
  $(function () {
    $(".help__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      speed: 600,
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    $(".team__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    const $slider = $(".place__inner-slider");
    const $swiper = $(".place__inner-swiper");

    $slider.slick({
      infinite: false,
      slidesToShow: 3,
      slidesToScroll: 1,
      focusOnSelect: true,
      arrows: false,
      variableWidth: true,
      speed: 500,
      asNavFor: ".place__inner-swiper",
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: false,
            fade: true,
          },
        },
      ],
    });

    $swiper.slick({
      infinite: false,
      slidesToShow: 5,
      slidesToScroll: 5,
      focusOnSelect: true,
      arrows: false,
      focusOnSelect: true,
      accesibility: false,
      draggable: false,
      swipe: false,
      touchMove: false,
      speed: 500,
      asNavFor: ".place__inner-slider",
    });

    const placeSec = document.getElementById("placeSec");
    if (placeSec) {
      const nextButtons = document.querySelectorAll(".nextBtn");
      const prevButtons = document.querySelectorAll(".prevBtn");
      nextButtons.forEach((nextButton) => {
        nextButton.addEventListener("click", () => {
          $slider.slick("slickNext");
        });
      });
      prevButtons.forEach((prevButton) => {
        prevButton.addEventListener("click", () => {
          $slider.slick("slickPrev");
        });
      });
    }
  });
  /* ============================
   MOBILE SLIDER: NORMAL
============================ */
  function mobileOnlySlider() {
    $(".slider").slick({
      infinite: true,
      speed: 500,
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      responsive: [
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  }

  /* ============================
   MOBILE SLIDER: AUTOPLAY
============================ */
  function mobileOnlySliderAuto() {
    $(".sliderAuto").slick({
      infinite: true,
      speed: 800,
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 2000,
      dots: true,
      responsive: [
        {
          breakpoint: 650,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  }

  /* ============================
   ONE CLEAN RESIZE LISTENER
============================ */
  function handleResize() {
    let isMobile = window.innerWidth < 930;

    /* ------- Normal Slider ------- */
    if (isMobile) {
      $(".slider").addClass("sliderMob");
      if (!$(".slider").hasClass("slick-initialized")) {
        mobileOnlySlider();
      }
    } else {
      $(".slider").removeClass("sliderMob");
      if ($(".slider").hasClass("slick-initialized")) {
        $(".slider").slick("unslick");
      }
    }

    /* ------- Auto Slider ------- */
    if (isMobile) {
      $(".sliderAuto").addClass("sliderMobAuto");
      if (!$(".sliderAuto").hasClass("slick-initialized")) {
        mobileOnlySliderAuto();
      }
    } else {
      $(".sliderAuto").removeClass("sliderMobAuto");
      if ($(".sliderAuto").hasClass("slick-initialized")) {
        $(".sliderAuto").slick("unslick");
      }
    }
  }

  /* Initialize */
  handleResize();
  $(window).resize(handleResize);
}

// Function to destroy all sliders
function destroySliders() {
  $(".slick-initialized").slick("unslick");
}

// Function to set language and direction
function setLanguage(lang, dir, flagImg) {
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  const langIcon = document.querySelector(".lang__icon img");
  if (langIcon) {
    langIcon.src = flagImg;
  }

  // Save to localStorage
  localStorage.setItem(
    "selectedLanguage",
    JSON.stringify({
      lang: lang,
      dir: dir,
      flagImg: flagImg,
    }),
  );

  // Reinitialize sliders
  destroySliders();
  if (dir === "rtl") {
    initSlidersRTL();
  } else {
    initSlidersLTR();
  }
}

// Main initialization
document.addEventListener("DOMContentLoaded", function () {
  const languageLinks = document.querySelectorAll(".language-switch");

  // Check for saved language preference
  const savedLanguage = localStorage.getItem("selectedLanguage");
  if (savedLanguage) {
    const { lang, dir, flagImg } = JSON.parse(savedLanguage);
    setLanguage(lang, dir, flagImg);
  } else {
    // Initialize sliders based on initial direction
    if (document.documentElement.getAttribute("dir") === "rtl") {
      initSlidersRTL();
    } else {
      initSlidersLTR();
    }
  }

  languageLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const lang = this.getAttribute("data-lang");
      const dir = this.getAttribute("data-dir");
      const flagImg = this.querySelector("img").src;

      setLanguage(lang, dir, flagImg);
    });
  });
});
const donateBtn = document.getElementById("donateBtn");
if (donateBtn) {
  const donateContent = document.getElementById("donateContent");
  donateBtn.onclick = () => {
    donateBtn.classList.toggle("active");
    donateContent.classList.toggle("active");
  };
}

const selectFunc = () => {
  const selects = document.querySelectorAll(".selectCur");

  selects.forEach((select) => {
    const selected = select.querySelector(".selectCur__selected");
    const selectOptions = select.querySelector(".selectCur__options");
    const listItems = selectOptions.querySelectorAll("li");
    const input = select.querySelector("input[type='hidden']");
    selected.onclick = () => {
      select.classList.toggle("active");
      eventHandler();
    };
    listItems.forEach((listItem) => {
      listItem.onclick = () => {
        selected.innerHTML = listItem.innerHTML;
        select.classList.remove("active");
        input.value = listItem.getAttribute("data-value");
        eventHandler();
      };
    });
    const eventHandler = () => {
      window.addEventListener("click", (e) => {
        if (!select.contains(e.target)) {
          select.classList.remove("active");
        }
      });
    };

    const disabled = () => {
      if (input.value === "") {
        select.classList.remove("disabled");
      } else {
        selected.innerHTML = "- - - -";
      }
    };
    disabled();
  });
};
selectFunc();

// tooltip

const zakat = document.getElementById("zakat");
if (zakat) {
  const tools = document.querySelectorAll(".tool");
  tools.forEach((tool) => {
    const toolBtn = tool.querySelector(".tool__btn");
    const toolTip = tool.querySelector(".tool__tip");
    toolBtn.onclick = () => {
      const toolTip = toolBtn.parentElement.querySelector(".tool__tip");
      toolTip.classList.toggle("active");
      toolBtn.classList.toggle("active");
    };
  });
}

const bookDiscountBtn = document.getElementById("bookDiscountBtn");
const bookDiscount = document.getElementById("bookDiscount");

if (bookDiscount) {
  bookDiscountBtn.onclick = () => {
    bookDiscount.classList.toggle("active");
  };
}

const bookTicketsSection = document.getElementById("bookTickets");
if (bookTicketsSection) {
  const selectSelected = document.querySelector(
    ".bookTickets__select-selected",
  );
  const selectOptions = document.querySelector(".bookTickets__select-options");
  const filterButtons = selectOptions.querySelectorAll("button");
  const ticketItems = document.querySelectorAll(".bookTickets__item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");
      selectSelected.textContent = this.textContent;
      filterTickets(this.textContent);
      selectOptions.classList.remove("active");
    });
  });
  selectSelected.addEventListener("click", function () {
    selectOptions.classList.toggle("active");
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".bookTickets__select")) {
      selectOptions.classList.remove("active");
    }
  });
  function filterTickets(filter) {
    const normalizedFilter = filter.toLowerCase();

    if (normalizedFilter === "show all") {
      ticketItems.forEach((item) => {
        item.classList.add("active");
      });
    } else {
      ticketItems.forEach((item) => {
        const location = item.querySelector("h6").textContent.toLowerCase();
        if (location === normalizedFilter) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });
    }
  }
  filterTickets("SHOW ALL");
}

const spinContainers = document.querySelectorAll(".spin");
spinContainers.forEach((spinContainer) => {
  const minusBtn = spinContainer.querySelector(".minus");
  const plusBtn = spinContainer.querySelector(".plus");
  const input = spinContainer.querySelector("input");

  minusBtn.addEventListener("click", () => {
    const currentValue = parseInt(input.value);
    if (currentValue > parseInt(input.min)) {
      input.value = currentValue - 1;
    }
  });

  plusBtn.addEventListener("click", () => {
    const currentValue = parseInt(input.value);
    if (currentValue < parseInt(input.max)) {
      input.value = currentValue + 1;
    }
  });

  input.addEventListener("change", () => {
    let value = parseInt(input.value);
    if (isNaN(value)) value = 1;
    if (value < parseInt(input.min)) value = parseInt(input.min);
    if (value > parseInt(input.max)) value = parseInt(input.max);
    input.value = value;
  });
});
const bookInfo = document.getElementById("bookInfo");
if (bookInfo) {
  document.querySelectorAll(".bookInfo__item").forEach((item) => {
    const button = item.querySelector("button");
    const map = item.querySelector(".bookInfo__map");

    button.addEventListener("click", () => {
      button.classList.toggle("active");
      map.classList.toggle("active");
    });
  });
}

// counter start

let numbers = document.getElementById("numbers");
if (numbers) {
  const counter = (EL) => {
    const duration = 1200;
    const start = parseInt(EL.textContent, 10);
    const end = parseInt(EL.dataset.counter, 10);
    if (start === end) return;

    const range = end - start;
    const timeStart = Date.now();

    const loop = () => {
      let elaps = Date.now() - timeStart;
      if (elaps > duration) elaps = duration;
      const frac = elaps / duration;
      const step = frac * range;
      const curr = start + step;
      EL.textContent = Math.trunc(curr);
      if (elaps < duration) requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  };

  const numberSections = document.querySelectorAll(".numbers");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll("[data-counter]").forEach(counter);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );

  numberSections.forEach((section) => observer.observe(section));
}
// counter end
const appealsTabs = document.getElementById("appealsTabs");

if (appealsTabs) {
  const select = appealsTabs.querySelector(".appealsTabs__select");
  const selected = select.querySelector(".appealsTabs__select-selected");
  const options = select.querySelector(".appealsTabs__select-options");
  const buttons = options.querySelectorAll("button");
  const items = document.querySelectorAll(".appealsItem");

  // Toggle dropdown open/close
  selected.addEventListener("click", () => {
    options.classList.toggle("active");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".appealsTabs__select")) {
      options.classList.remove("active");
    }
  });

  // Handle filter selection
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selected.textContent = btn.textContent;
      options.classList.remove("active");
      filterAppeals(btn.textContent);
    });
  });

  // Filter logic (based on data-category)
  function filterAppeals(filter) {
    const normalized = filter.trim().toLowerCase();

    items.forEach((item) => {
      const category = item.dataset.category?.toLowerCase() || "";
      const match = normalized === "all projects" || category === normalized;
      item.style.display = match ? "" : "none";
    });
  }

  // Initialize view
  filterAppeals("All Projects");
}

const teamTabs = document.getElementById("teamTabs");

if (teamTabs) {
  const select = teamTabs.querySelector(".teamTabs__select");
  const selected = select.querySelector(".teamTabs__select-selected");
  const options = select.querySelector(".teamTabs__select-options");
  const buttons = options.querySelectorAll("button");
  const contents = document.querySelectorAll(".team__inner-content");

  selected.addEventListener("click", () => {
    options.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".teamTabs__select")) {
      options.classList.remove("active");
    }
  });

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabValue = btn.dataset.tab;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      selected.textContent = btn.textContent;
      options.classList.remove("active");

      setActiveContent(tabValue);
    });
  });

  function setActiveContent(value) {
    contents.forEach((content) => {
      const isActive = content.dataset.content === value;

      content.classList.toggle("active", isActive);

      // 🔥 Refresh Slick ONLY when content becomes visible
      if (isActive) {
        refreshSlick(content);
      }
    });
  }

  function refreshSlick(container) {
    const sliders = container.querySelectorAll(".team__inner-slider");

    sliders.forEach((slider) => {
      if ($(slider).hasClass("slick-initialized")) {
        // Wait for display:block to apply
        setTimeout(() => {
          $(slider).slick("setPosition");
        }, 50);
      }
    });
  }

  // Init first tab
  const initialBtn = options.querySelector("button.active");
  if (initialBtn) {
    setActiveContent(initialBtn.dataset.tab);
  }
}
