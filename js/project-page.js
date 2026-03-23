/* ================================
   CAUSE SECTION
================================ */
const causeSec = document.getElementById("causeSec");

if (causeSec) {
  const tabButtons = causeSec.querySelectorAll("[data-cause-filter]");
  const items = causeSec.querySelectorAll("[data-category]");
  const showMoreBtn = causeSec.querySelector(".causeMoreBtn");

  let activeFilter = "all";
  let expanded = false;
  let limit = getLimit(); // initial load

  function getLimit() {
    return window.innerWidth < 768 ? 3 : 6;
  }

  function updateCauseItems() {
    let visibleCount = 0;

    items.forEach((item) => {
      const match =
        activeFilter === "all" || item.dataset.category === activeFilter;

      if (!expanded) {
        item.style.display = match && visibleCount < limit ? "block" : "none";
      } else {
        item.style.display = match ? "block" : "none";
      }

      if (match) visibleCount++;
    });

    if (expanded) {
      showMoreBtn.querySelector("b").innerText = "SHOW LESS";
      showMoreBtn.classList.add("active");
    } else {
      showMoreBtn.querySelector("b").innerText = "SHOW MORE";
      showMoreBtn.classList.remove("active");
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      activeFilter = btn.dataset.causeFilter;
      expanded = false; // reset on tab change

      updateCauseItems();
    });
  });

  showMoreBtn.addEventListener("click", () => {
    expanded = !expanded;
    updateCauseItems();
  });

  // 🔥 FIX: update limit on resize (no refresh needed)
  window.addEventListener("resize", () => {
    const newLimit = getLimit();

    if (newLimit !== limit) {
      limit = newLimit;

      // If user is in collapsed mode, re-calc visible items
      if (!expanded) {
        updateCauseItems();
      }
    }
  });

  updateCauseItems();
}

const sanitSec = document.getElementById("sanitSec");

if (sanitSec) {
  const tabWrapper = sanitSec.querySelector(".sanit__inner-tabs");
  const tabs = tabWrapper?.querySelectorAll("[data-sanit-filter]");

  if (tabs && tabs.length) {
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.sanitFilter;

        tabWrapper
          .querySelectorAll("button")
          .forEach((b) => b.classList.remove("active"));

        btn.classList.add("active");

        const items = sanitSec.querySelectorAll("[data-category]");

        items.forEach((item) => {
          const match = item.dataset.category === filter;
          item.classList.toggle("active", match);
          item.style.display = match ? "" : "none";
        });
      });
    });
  }
}

const meetSec = document.getElementById("meedSec");

if (meetSec) {
  const tabWrapper = meetSec.querySelector(".meet__inner-tabs");
  const tabs = tabWrapper.querySelectorAll("button");
  const items = meetSec.querySelectorAll(".meetItem");

  let currentIndex = 0;
  let autoplayInterval = null;
  const autoplayDelay = 5000; // 5 seconds

  function showItem(index) {
    items.forEach((item, i) => item.classList.toggle("active", i === index));
    tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
    currentIndex = index;
  }

  tabs.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      stopAutoplay();
      showItem(index);
      startAutoplay();
    });
  });

  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      const next = (currentIndex + 1) % items.length;
      showItem(next);
    }, autoplayDelay);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  showItem(0);
  startAutoplay();
}
