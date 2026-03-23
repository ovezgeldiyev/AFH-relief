// showMore start
const showMoreBtns = document.querySelectorAll(".showMoreBtn");
showMoreBtns.forEach((showMoreBtn) => {
  showMoreBtn.onclick = () => {
    const parentElement = showMoreBtn.parentElement.parentElement;
    const showMore = parentElement.querySelector(".showMore");
    const buttonText = showMoreBtn.querySelector("b");

    showMore.classList.toggle("active");
    showMoreBtn.classList.toggle("active");
    if (showMoreBtn.classList.contains("active")) {
      buttonText.innerText = "show Less";
    } else {
      buttonText.innerText = "show More";
    }
  };
});
// showMore end

// loadMore start
const LOAD_MORE_LIMIT = 9;
const loadMoreSections = document.querySelectorAll(".loadMore");
loadMoreSections.forEach((section) => {
  const items = section.querySelectorAll(".fcauseDonors__item");
  const loadMoreBtn = section.querySelector(".loadMoreBtn");
  const mainWrapper = section.closest(".fcauseDonors__main");
  if (items.length <= LOAD_MORE_LIMIT) {
    if (loadMoreBtn) loadMoreBtn.remove();
    if (mainWrapper) mainWrapper.classList.add("sm");
    return;
  }
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      const buttonText = loadMoreBtn.querySelector("b");
      section.classList.toggle("activated");
      loadMoreBtn.classList.toggle("active");
      if (loadMoreBtn.classList.contains("active")) {
        buttonText.innerText = "Load less";
      } else {
        buttonText.innerText = "Load more";
      }
    });
  }
});

// loadMore end

const giftMore = document.getElementById("giftMore");
if (giftMore) {
  const giftText = document.getElementById("giftText");
  giftMore.onclick = () => {
    giftMore.classList.toggle("active");
    giftText.classList.toggle("active");
    if (giftMore.classList.contains("active")) {
      giftMore.innerText = "Read Less";
    } else {
      giftMore.innerText = "Read More";
    }
  };
}
const debitMore = document.getElementById("debitMore");
if (debitMore) {
  const debitText = document.getElementById("debitText");
  debitMore.onclick = () => {
    debitMore.classList.toggle("active");
    debitText.classList.toggle("active");
    if (debitMore.classList.contains("active")) {
      debitMore.innerText = "Read Less";
    } else {
      debitMore.innerText = "Read More";
    }
  };
}

const agendaButton = document.querySelector(".agenda__foot .button");

if (agendaButton) {
  agendaButton.addEventListener("click", () => {
    const activeTab = document.querySelector(".agenda__content.active");
    if (!activeTab) return;

    activeTab.classList.toggle("expanded");

    if (activeTab.classList.contains("expanded")) {
      agendaButton.innerText = "VIEW LESS AGENDA";
    } else {
      agendaButton.innerText = "VIEW FULL AGENDA";
    }
  });
}
const hostRow = document.querySelector(".bookHost__row");
if (hostRow) {
  const hostItems = hostRow.querySelectorAll(".bookHost__item");
  const hostFoot = document.querySelector(".bookHost__foot");
  const hostButton = document.querySelector(".bookHost__foot .button.fund");

  if (hostItems.length > 4) {
    if (hostFoot) {
      hostFoot.classList.add("active");
    }

    hostItems.forEach((item, index) => {
      if (index >= 4) item.style.display = "none";
    });

    hostButton.addEventListener("click", () => {
      hostRow.classList.toggle("expanded");

      if (hostRow.classList.contains("expanded")) {
        hostItems.forEach((item) => (item.style.display = "block"));
        hostButton.innerText = "Show Less";
      } else {
        hostItems.forEach((item, index) => {
          if (index >= 4) item.style.display = "none";
        });
        hostButton.innerText = "Show More";
      }
    });
  } else {
    if (hostFoot) {
      hostFoot.classList.remove("active");
    }
  }
}
