// Das Menü bleibt ohne JavaScript sichtbar. Nur auf kleinen Displays wird es einklappbar.
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const compactNav = window.matchMedia("(max-width: 42rem)");

function setMenuOpen(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  siteNav.hidden = compactNav.matches && !open;
}

function updateNavigation() {
  const focusIsInNav = siteNav.contains(document.activeElement);
  const focusIsOnToggle = document.activeElement === navToggle;
  navToggle.hidden = !compactNav.matches;
  setMenuOpen(compactNav.matches && focusIsInNav);
  if (!compactNav.matches && focusIsOnToggle) {
    siteNav.querySelector('[aria-current="page"]').focus();
  }
}

navToggle.addEventListener("click", () => {
  setMenuOpen(navToggle.getAttribute("aria-expanded") === "false");
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    navToggle.focus();
  }
});

compactNav.addEventListener("change", updateNavigation);
updateNavigation();

// Der aktuelle Schritt ist der Textblock, dessen Mitte der Bildmitte am nächsten liegt.
const sequence = document.querySelector("[data-coffee-sequence]");

if (sequence) {
  const visual = sequence.querySelector(".coffee-visual");
  const frames = sequence.querySelector(".coffee-frames");
  const images = [...frames.querySelectorAll("img")];
  const stepNav = sequence.querySelector(".coffee-nav");
  const links = [...stepNav.querySelectorAll("a")];
  const steps = [...sequence.querySelectorAll(".coffee-steps article")];
  let activeStep = 0;
  let updatePending = false;

  function showStep(index) {
    if (index === activeStep) return;

    images[activeStep].classList.remove("is-current");
    images[activeStep].setAttribute("aria-hidden", "true");
    links[activeStep].removeAttribute("aria-current");

    images[index].classList.add("is-current");
    images[index].removeAttribute("aria-hidden");
    links[index].setAttribute("aria-current", "step");
    activeStep = index;
  }

  function getReadingLine() {
    const stickyTop = parseFloat(getComputedStyle(visual).top);
    return stickyTop + frames.offsetHeight / 2;
  }

  function getStepCenter(step) {
    const bounds = step.getBoundingClientRect();
    return bounds.top + bounds.height / 2;
  }

  function updateStepFromScroll() {
    updatePending = false;
    const readingLine = getReadingLine();
    let closestStep = 0;
    let shortestDistance = Infinity;

    steps.forEach((step, index) => {
      const distance = Math.abs(getStepCenter(step) - readingLine);
      if (distance < shortestDistance) {
        closestStep = index;
        shortestDistance = distance;
      }
    });

    showStep(closestStep);
  }

  // Scrollereignisse werden gesammelt, damit die Position nur einmal pro Bild berechnet wird.
  function scheduleStepUpdate() {
    if (updatePending) return;

    updatePending = true;
    requestAnimationFrame(updateStepFromScroll);
  }

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const step = steps[index];
      const distance = getStepCenter(step) - getReadingLine();
      window.scrollBy({ top: distance, behavior: "instant" });
      showStep(index);
    });
  });

  stepNav.hidden = false;
  window.addEventListener("scroll", scheduleStepUpdate, { passive: true });
  window.addEventListener("resize", scheduleStepUpdate);
  window.addEventListener("load", scheduleStepUpdate);
  scheduleStepUpdate();
}

// Ohne Dialog-Unterstützung bleiben die Bildlinks als normale Links bedienbar.
const lightbox = document.querySelector(".lightbox");
const gallery = [...document.querySelectorAll("[data-gallery]")];

if (lightbox && typeof lightbox.showModal === "function" && gallery.length > 0) {
  const photo = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const counter = lightbox.querySelector("[data-gallery-count]");
  let photoIndex = 0;
  let opener;

  function showPhoto(index) {
    photoIndex = (index + gallery.length) % gallery.length;
    const thumbnail = gallery[photoIndex].querySelector("img");

    photo.src = gallery[photoIndex].href;
    photo.alt = thumbnail.alt;
    caption.textContent = thumbnail.closest("article").querySelector("h3").textContent;
    counter.textContent = `${photoIndex + 1} of ${gallery.length}`;
  }

  gallery.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = link;
      showPhoto(index);
      lightbox.showModal();
    });
  });

  lightbox.querySelector("[data-gallery-prev]").addEventListener("click", () => {
    showPhoto(photoIndex - 1);
  });

  lightbox.querySelector("[data-gallery-next]").addEventListener("click", () => {
    showPhoto(photoIndex + 1);
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      showPhoto(photoIndex + direction);
    }
  });

  lightbox.addEventListener("close", () => opener.focus());
}

// Einmaliger Einblendeffekt. Die Inhalte bleiben auch ohne diesen Effekt sichtbar.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-in");
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll(".section-heading, .editorial-heading").forEach((heading) => {
    observer.observe(heading);
  });
}

// Jede Schaltfläche und jede Kategorie haben einen passenden data-category-Wert.
// Ohne JavaScript bleiben alle Speisen sichtbar und die Filterschaltflächen ausgeblendet.
const menuFilters = document.querySelector(".menu-filters");

if (menuFilters) {
  const filterButtons = menuFilters.querySelectorAll("button[data-category]");
  const menuCategories = document.querySelectorAll(".menu-category[data-category]");
  const menuStatus = document.querySelector(".menu-status");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.category;
      const showAll = selectedCategory === "all";

      menuCategories.forEach((category) => {
        category.hidden = !showAll && category.dataset.category !== selectedCategory;
      });

      filterButtons.forEach((filter) => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });

      menuStatus.textContent = showAll
        ? "Showing all menu categories."
        : `Showing ${button.textContent.trim()}.`;
    });
  });

  menuFilters.hidden = false;
}

const locationStatuses = document.querySelectorAll("[data-location-status]");

if (locationStatuses.length > 0) {
  // Wochentag und Stunde werden immer in Wiener Ortszeit gelesen, auch im Ausland.
  const viennaClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Vienna",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23"
  });

  function updateLocationStatuses() {
    const parts = viennaClock.formatToParts(new Date());
    const weekday = parts.find((part) => part.type === "weekday").value;
    const hour = Number(parts.find((part) => part.type === "hour").value);
    // Beide Cafés öffnen am Wochenende eine Stunde später und schließen um 18 Uhr.
    const openingHour = weekday === "Sat" || weekday === "Sun" ? 9 : 8;
    const isOpen = hour >= openingHour && hour < 18;
    const label = isOpen ? "Open now" : "Currently closed";

    locationStatuses.forEach((status) => {
      // Nur Änderungen ausgeben, damit Screenreader die Meldung nicht wiederholen.
      if (status.textContent !== label) {
        status.dataset.open = String(isOpen);
        status.textContent = label;
      }
    });
  }

  updateLocationStatuses();
  window.setInterval(updateLocationStatuses, 60_000);
}

const enquiryForm = document.querySelector("#enquiry-form");

if (enquiryForm) {
  const enquiryType = enquiryForm.elements.namedItem("type");
  const eventFields = enquiryForm.querySelector(".enquiry-event");
  const eventDate = enquiryForm.elements.namedItem("eventDate");
  const enquiryStatus = enquiryForm.querySelector(".enquiry-status");
  const fields = [...enquiryForm.querySelectorAll("[aria-describedby]")];
  const viennaCalendar = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Vienna",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const requiredMessages = {
    name: "Enter your full name.",
    email: "Enter your email address.",
    type: "Select a type of enquiry.",
    message: "Enter a message."
  };

  function getViennaDate() {
    const parts = viennaCalendar.formatToParts(new Date());
    const year = parts.find((part) => part.type === "year").value;
    const month = parts.find((part) => part.type === "month").value;
    const day = parts.find((part) => part.type === "day").value;
    return `${year}-${month}-${day}`;
  }

  function showFieldError(field, error) {
    document.getElementById(field.getAttribute("aria-describedby")).textContent = error;
    if (error) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
  }

  // Nur Optionen mit data-event aktivieren die beiden optionalen Eventfelder.
  function updateEventFields() {
    const isEvent = enquiryType.selectedOptions[0]?.hasAttribute("data-event") ?? false;
    eventFields.hidden = !isEvent;
    eventFields.disabled = !isEvent;
    eventDate.min = getViennaDate();

    if (!isEvent) {
      fields.filter((field) => eventFields.contains(field)).forEach((field) => {
        showFieldError(field, "");
      });
    }
  }

  // Die Browserprüfung für E-Mail und Zahl wird durch eigene Meldungen ergänzt.
  function getFieldError(field) {
    if (field.required && !field.value.trim()) return requiredMessages[field.name];
    if (field.type === "email" && field.validity.typeMismatch) {
      return "Enter a valid email address.";
    }
    if (field.type === "date") {
      if (field.validity.badInput) return "Enter a valid event date.";
      if (field.validity.rangeUnderflow) return "Choose today or a future date.";
    }
    if (field.type === "number" && (
      field.validity.badInput || field.validity.rangeUnderflow || field.validity.stepMismatch
    )) {
      return "Enter a whole number of guests greater than zero.";
    }
    return "";
  }

  enquiryType.addEventListener("change", updateEventFields);
  enquiryForm.addEventListener("input", (event) => {
    enquiryStatus.textContent = "";
    const field = event.target;
    if (fields.includes(field) && field.hasAttribute("aria-invalid")) {
      eventDate.min = getViennaDate();
      showFieldError(field, getFieldError(field));
    }
  });

  enquiryForm.addEventListener("submit", (event) => {
    // Das Demo-Formular prüft nur im Browser und sendet keine Daten.
    event.preventDefault();
    eventDate.min = getViennaDate();
    let firstInvalidField;

    fields.forEach((field) => {
      if (field.matches(":disabled")) return;
      const error = getFieldError(field);
      showFieldError(field, error);
      if (error && !firstInvalidField) firstInvalidField = field;
    });

    if (firstInvalidField) {
      enquiryStatus.textContent = "";
      firstInvalidField.focus();
    } else {
      enquiryStatus.textContent = "Your entries are valid. No message has been sent.";
    }
  });

  updateEventFields();
  enquiryForm.hidden = false;
}
