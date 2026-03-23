const stepBtns = document.querySelectorAll(".stepBtn");
const steps = document.querySelectorAll(".searchSec__inner-step");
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
