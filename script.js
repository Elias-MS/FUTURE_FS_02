/**
 * Grand Horizon Hotel - Main JavaScript
 * Version: 1.0
 * ============================================
 * CONFIGURATION — update these values before
 * handing the site to the hotel owner.
 * ============================================
 */
const HOTEL_CONFIG = {
  name: "Grand Horizon Hotel",
  whatsapp: "251956037886",
  email: "eliasshumuyeela@gmail.com",
  checkInTime: "14:00",
  checkOutTime: "12:00",
};

/* =============================================
   UTILITY HELPERS
   ============================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "long", day: "numeric" });
}

function nightsBetween(a, b) {
  const ms = new Date(b) - new Date(a);
  return Math.round(ms / 86400000);
}

/* =============================================
   STICKY HEADER
   ============================================= */
(function initHeader() {
  const header = $("#main-header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
})();

/* =============================================
   MOBILE MENU
   ============================================= */
(function initMobileMenu() {
  const toggle = $(".menu-toggle");
  const mobileNav = $(".mobile-nav");
  if (!toggle || !mobileNav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.classList.toggle("open");
    mobileNav.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close on link click
  $$(".mobile-nav a").forEach(link => {
    link.addEventListener("click", () => {
      toggle.classList.remove("open");
      mobileNav.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
})();

/* =============================================
   HERO SLIDESHOW
   ============================================= */
(function initHeroSlider() {
  const slides = $$(".hero-slide");
  const dots = $$(".hero-dot");
  if (!slides.length) return;

  let current = 0;
  let interval;

  function goTo(index) {
    slides[current].classList.remove("active");
    if (dots[current]) dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    if (dots[current]) dots[current].classList.add("active");
  }

  function next() { goTo(current + 1); }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      clearInterval(interval);
      goTo(i);
      interval = setInterval(next, 5000);
    });
  });

  interval = setInterval(next, 5000);
  slides[0].classList.add("active");
  if (dots[0]) dots[0].classList.add("active");
})();

/* =============================================
   SCROLL-TRIGGERED ANIMATIONS
   ============================================= */
(function initScrollAnimations() {
  const targets = $$(".fade-up");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach(el => observer.observe(el));
})();

/* =============================================
   BACK TO TOP
   ============================================= */
(function initBackToTop() {
  const btn = $(".back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* =============================================
   ACTIVE NAV LINK
   ============================================= */
(function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  $$(".main-nav a, .mobile-nav a").forEach(a => {
    const href = a.getAttribute("href") || "";
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });
})();

/* =============================================
   GALLERY LIGHTBOX
   ============================================= */
(function initGallery() {
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  if (!lightbox || !lightboxImg) return;

  $$(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  };

  $("#lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });
})();

/* =============================================
   ROOM FILTER TABS (rooms page)
   ============================================= */
(function initRoomFilter() {
  const tabs = $$(".filter-tab");
  const cards = $$(".room-detail-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.dataset.filter;
      cards.forEach(card => {
        if (filter === "all" || card.dataset.category === filter) {
          card.style.display = "grid";
          setTimeout(() => card.style.opacity = "1", 10);
        } else {
          card.style.opacity = "0";
          setTimeout(() => card.style.display = "none", 300);
        }
      });
    });
  });
})();

/* =============================================
   QUICK BOOK BAR (homepage hero)
   ============================================= */
(function initQuickBook() {
  const form = $("#quick-book-form");
  if (!form) return;

  const checkin = form.querySelector("#bar-checkin");
  const checkout = form.querySelector("#bar-checkout");

  // Set minimum dates to today
  const today = new Date().toISOString().split("T")[0];
  if (checkin) checkin.min = today;
  if (checkout) checkout.min = today;

  if (checkin) {
    checkin.addEventListener("change", () => {
      if (checkout) {
        checkout.min = checkin.value;
        if (checkout.value && checkout.value <= checkin.value) {
          const nextDay = new Date(checkin.value);
          nextDay.setDate(nextDay.getDate() + 1);
          checkout.value = nextDay.toISOString().split("T")[0];
        }
      }
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const checkinVal = checkin?.value;
    const checkoutVal = checkout?.value;
    const guests = form.querySelector("#bar-guests")?.value;

    // Build URL to booking page with pre-filled params
    const params = new URLSearchParams();
    if (checkinVal) params.set("checkin", checkinVal);
    if (checkoutVal) params.set("checkout", checkoutVal);
    if (guests) params.set("guests", guests);

    window.location.href = "booking.html?" + params.toString();
  });
})();

/* =============================================
   BOOKING INQUIRY FORM (booking.html)
   ============================================= */
(function initBookingForm() {
  const form = $("#booking-form");
  if (!form) return;

  const fields = {
    name: form.querySelector("#guest-name"),
    email: form.querySelector("#guest-email"),
    phone: form.querySelector("#guest-phone"),
    room: form.querySelector("#room-type"),
    checkin: form.querySelector("#checkin"),
    checkout: form.querySelector("#checkout"),
    guests: form.querySelector("#num-guests"),
    requests: form.querySelector("#special-requests"),
  };

  // Pre-fill from URL params (from quick-book bar)
  const params = new URLSearchParams(window.location.search);
  if (fields.checkin && params.get("checkin")) fields.checkin.value = params.get("checkin");
  if (fields.checkout && params.get("checkout")) fields.checkout.value = params.get("checkout");
  if (fields.guests && params.get("guests")) fields.guests.value = params.get("guests");
  if (params.get("room")) {
    if (fields.room) {
      const opt = [...fields.room.options].find(o => o.value === params.get("room"));
      if (opt) fields.room.value = opt.value;
    }
  }

  // Set min dates
  const today = new Date().toISOString().split("T")[0];
  if (fields.checkin) fields.checkin.min = today;
  if (fields.checkout) fields.checkout.min = today;

  // Date dependency
  if (fields.checkin) {
    fields.checkin.addEventListener("change", () => {
      if (fields.checkout) {
        fields.checkout.min = fields.checkin.value;
        if (fields.checkout.value && fields.checkout.value <= fields.checkin.value) {
          const nd = new Date(fields.checkin.value);
          nd.setDate(nd.getDate() + 1);
          fields.checkout.value = nd.toISOString().split("T")[0];
        }
      }
    });
  }

  // Validation helpers
  function showError(field, msg) {
    if (!field) return;
    field.classList.add("error");
    const errEl = field.parentElement.querySelector(".error-msg");
    if (errEl) { errEl.textContent = msg; errEl.classList.add("show"); }
  }

  function clearError(field) {
    if (!field) return;
    field.classList.remove("error");
    const errEl = field.parentElement.querySelector(".error-msg");
    if (errEl) errEl.classList.remove("show");
  }

  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function validatePhone(v) { return /^\+?[\d\s\-().]{7,20}$/.test(v.trim()); }

  // Live clear errors
  Object.values(fields).forEach(f => {
    if (!f) return;
    f.addEventListener("input", () => clearError(f));
    f.addEventListener("change", () => clearError(f));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    // Name
    if (!fields.name?.value.trim()) {
      showError(fields.name, "Please enter your full name."); valid = false;
    }
    // Email
    if (!fields.email?.value.trim()) {
      showError(fields.email, "Please enter your email address."); valid = false;
    } else if (!validateEmail(fields.email.value)) {
      showError(fields.email, "Please enter a valid email address."); valid = false;
    }
    // Phone
    if (!fields.phone?.value.trim()) {
      showError(fields.phone, "Please enter your phone number."); valid = false;
    } else if (!validatePhone(fields.phone.value)) {
      showError(fields.phone, "Please enter a valid phone number."); valid = false;
    }
    // Room
    if (!fields.room?.value) {
      showError(fields.room, "Please select a room type."); valid = false;
    }
    // Check-in
    if (!fields.checkin?.value) {
      showError(fields.checkin, "Please select your check-in date."); valid = false;
    }
    // Check-out
    if (!fields.checkout?.value) {
      showError(fields.checkout, "Please select your check-out date."); valid = false;
    } else if (fields.checkin?.value && fields.checkout.value <= fields.checkin.value) {
      showError(fields.checkout, "Check-out must be after check-in."); valid = false;
    }
    // Guests
    const guestsVal = parseInt(fields.guests?.value);
    if (!guestsVal || guestsVal < 1 || guestsVal > 20) {
      showError(fields.guests, "Please enter a valid number of guests (1–20)."); valid = false;
    }

    if (!valid) {
      const firstError = form.querySelector(".form-input.error, .form-select.error");
      firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Build inquiry summary
    const nights = nightsBetween(fields.checkin.value, fields.checkout.value);
    const summary = [
      `*BOOKING INQUIRY — ${HOTEL_CONFIG.name}*`,
      ``,
      `👤 *Guest:* ${fields.name.value.trim()}`,
      `📧 *Email:* ${fields.email.value.trim()}`,
      `📞 *Phone:* ${fields.phone.value.trim()}`,
      `🛏️ *Room:* ${fields.room.options[fields.room.selectedIndex]?.text || fields.room.value}`,
      `📅 *Check-in:* ${formatDate(fields.checkin.value)}`,
      `📅 *Check-out:* ${formatDate(fields.checkout.value)}`,
      `🌙 *Nights:* ${nights}`,
      `👥 *Guests:* ${fields.guests.value}`,
      fields.requests?.value.trim() ? `📝 *Special Requests:* ${fields.requests.value.trim()}` : "",
      ``,
      `_This is an inquiry only. The hotel will contact the guest to confirm availability._`,
    ].filter(Boolean).join("\n");

    const submitMethod = form.dataset.method || "whatsapp";

    if (submitMethod === "whatsapp") {
      const encoded = encodeURIComponent(summary);
      const waUrl = `https://wa.me/${HOTEL_CONFIG.whatsapp}?text=${encoded}`;
      window.open(waUrl, "_blank");
    } else {
      const subject = encodeURIComponent(`Booking Inquiry from ${fields.name.value.trim()}`);
      const body = encodeURIComponent(summary.replace(/\*/g, "").replace(/_/g, ""));
      window.location.href = `mailto:${HOTEL_CONFIG.email}?subject=${subject}&body=${body}`;
    }

    // Show success message
    const successAlert = form.querySelector(".form-alert-success");
    if (successAlert) {
      successAlert.classList.add("show");
      successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // WhatsApp / Email toggle
  $$("[data-submit-method]").forEach(btn => {
    btn.addEventListener("click", () => {
      $$("[data-submit-method]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      form.dataset.method = btn.dataset.submitMethod;
    });
  });
})();

/* =============================================
   CONTACT FORM (contact.html)
   ============================================= */
(function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#contact-name")?.value.trim();
    const email = form.querySelector("#contact-email")?.value.trim();
    const subject = form.querySelector("#contact-subject")?.value.trim();
    const message = form.querySelector("#contact-message")?.value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General Inquiry"}\n\n${message}`;
    const mailtoUrl = `mailto:${HOTEL_CONFIG.email}?subject=${encodeURIComponent(subject || "Website Inquiry")}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    const success = form.querySelector(".form-alert-success");
    if (success) success.classList.add("show");
  });
})();

/* =============================================
   ROOM "BOOK THIS ROOM" BUTTONS
   ============================================= */
(function initRoomBookButtons() {
  $$("[data-book-room]").forEach(btn => {
    btn.addEventListener("click", () => {
      const roomValue = btn.dataset.bookRoom;
      window.location.href = `booking.html?room=${encodeURIComponent(roomValue)}`;
    });
  });
})();

/* =============================================
   SMOOTH SCROLL for anchor links
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* =============================================
   NUMBER COUNTER ANIMATION
   ============================================= */
(function initCounters() {
  const counters = $$("[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const duration = 1600;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + (el.dataset.suffix || "");
        if (current >= target) clearInterval(timer);
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* =============================================
   CURRENT YEAR IN FOOTER
   ============================================= */
(function setYear() {
  $$(".footer-year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
