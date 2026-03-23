// focus start
const focusBtn = document.querySelectorAll(".focusBtn");
const focusEvent = document.querySelectorAll(".focusEvent");
focusBtn.forEach((e) => {
  onFocusClick(focusBtn, focusEvent, e);
});
function onFocusClick(focusBtns, focusItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let focusId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(focusId);
    if (currentBtn.classList.contains("active")) {
      const focus = currentBtn.parentElement.querySelector(".focusEvent");
      if (focus) {
        focus.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      focusBtn.forEach(function (item) {
        item.classList.remove("active");
      });

      focusItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// focus end