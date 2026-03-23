const stepBtns = document.querySelectorAll(".stepBtn");
const steps = document.querySelectorAll(".checkout__inner");
stepBtns.forEach((stepBtn) => {
  stepBtn.onclick = () => {
    let id = stepBtn.getAttribute("data-tab");
    let currentStep = document.querySelector(id);
    currentStep.classList.add("active");
    window.scrollTo(0, 0);
    steps.forEach((step) => {
      if (step !== currentStep) {
        if (step.classList.contains("active")) {
          step.classList.remove("active");
        }
      }
    });
  };
});

const formBtns = document.querySelectorAll(".formBtn");
const debit = document.querySelector("#debit");
const payment__items = document.querySelectorAll(".payMethod");

payment__items.forEach((payment__item) => {
  let radio = payment__item.querySelector("input");
  radio.onchange = () => {
    let id = radio.getAttribute("data-value");

    let currentFormBtn = document.querySelector(id);

    currentFormBtn.classList.add("active");
    if (id === "#formBtn4") {
      debit.classList.add("active");
    } else {
      if (debit.classList.contains("active")) {
        debit.classList.remove("active");
      }
    }
    formBtns.forEach((formBtn) => {
      if (formBtn !== currentFormBtn) {
        if (formBtn.classList.contains("active")) {
          formBtn.classList.remove("active");
        }
      }
    });
  };
});

const cardRadios = document.querySelectorAll(".cardRadio");
const checkoutTabs = document.querySelectorAll(".checkout__tab");

cardRadios.forEach((cardRadio) => {
  cardRadio.onchange = () => {
    let id = cardRadio.getAttribute("data-tab");
    let currentTab = document.querySelector(id);
    currentTab.classList.add("active");
    checkoutTabs.forEach((checkoutTab) => {
      if (checkoutTab !== currentTab) {
        if (checkoutTab.classList.contains("active")) {
          checkoutTab.classList.remove("active");
        }
      }
    });
  };
});
