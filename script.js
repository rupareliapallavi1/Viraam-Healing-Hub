/**
 * Viraam Healing Hub — Configuration & Interactive Logic
 * Edit the CONFIG object below to update charges, Instagram handle,
 * or connect your live Google Form & Google Sheet (Google Excel Sheet).
 */

const CONFIG = {
  brand: {
    name: "Viraam Healing Hub",
    tagline: "Pause. Restore. Revive.",
    address: "Royal Park, Rajkot",
    phone: "1234567890",
    whatsappNumber: "911234567890", // Country code + phone (no + or spaces)
    instagramUrl: "https://www.instagram.com/", // Replace with exact @viraamhealinghub profile link
    instagramHandle: "@viraamhealinghub"
  },

  /**
   * GOOGLE FORM -> GOOGLE SHEET INTEGRATION
   * Step-by-step guide is saved in GOOGLE_SHEETS_SETUP.md
   *
   * 1) Create a Google Form with fields: Name, Phone, Email, Service, Session Mode,
   *    Preferred Date, Preferred Time, Charges, Notes.
   * 2) Link it to a Google Sheet (Responses tab -> "Link to Sheets").
   * 3) Paste your Form's POST URL below (ending in /formResponse) and each entry.XXXX ID.
   * 4) Optionally paste the embedded iframe URL (ending in ?embedded=true) for Tab 2.
   */
  googleForm: {
    actionUrl: "", // e.g. "https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse"
    embedUrl: "",  // e.g. "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true"
    entries: {
      name: "",    // e.g. "entry.123456789"
      phone: "",   // e.g. "entry.234567890"
      email: "",   // e.g. "entry.345678901"
      service: "", // e.g. "entry.456789012"
      mode: "",    // e.g. "entry.567890123"
      date: "",    // e.g. "entry.678901234"
      time: "",    // e.g. "entry.789012345"
      charges: "", // e.g. "entry.890123456"
      notes: ""    // e.g. "entry.901234567"
    }
  },

  /**
   * Optional: Google Apps Script Web App URL (alternative to Google Form POST)
   * If set, bookings are posted as JSON straight into your Google Sheet.
   */
  googleSheetAppsScriptUrl: "",

  /**
   * All 6 Core Healing Services with editable duration & charges (INR)
   */
  services: [
    {
      id: "reiki-healing",
      name: "Reiki Healing",
      category: "Energy Healing",
      duration: "60 Mins",
      price: "₹1,500",
      mode: "In-Person / Distance",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Gentle practitioner hands during a calm Reiki energy healing session",
      shortDesc: "Channeling calm universal life-force energy to release stress, soothe emotional fatigue, and support natural balance.",
      fullDesc: "Reiki is a gentle, non-invasive Japanese energy healing practice that encourages deep relaxation and inner calm. Ideal when you feel emotionally drained, anxious, or physically exhausted.",
      benefits: [
        "Deep relaxation and relief from everyday stress",
        "Supports restful sleep and emotional calm",
        "Clears stagnant energy and promotes inner clarity",
        "Available both in Royal Park, Rajkot and via distance healing"
      ]
    },
    {
      id: "pranic-healing",
      name: "Pranic Healing",
      category: "Aura Cleansing",
      duration: "60 Mins",
      price: "₹1,800",
      mode: "In-Person / Distance",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Peaceful sunrise meditation silhouette representing Pranic energy healing",
      shortDesc: "No-touch aura cleansing and revitalizing prana transfer to clear energetic congestion and restore vitality.",
      fullDesc: "Pranic Healing uses vital life energy (prana) without physical touch to cleanse the aura and replenish depleted energy centers, leaving you feeling refreshed and lighter.",
      benefits: [
        "100% no-touch cleansing of the energy field and aura",
        "Helps dissolve emotional heaviness and negative attachments",
        "Revitalizes low energy levels and mental focus",
        "Includes grounding and protective shielding guidance"
      ]
    },
    {
      id: "crystal-healing",
      name: "Crystal Healing",
      category: "Gemstone Therapy",
      duration: "45 Mins",
      price: "₹1,200",
      mode: "In-Person / Guided",
      image: "assets/crystal-healing.jpg",
      imageAlt: "Natural amethyst, clear quartz, rose quartz, and selenite healing crystals on warm linen",
      shortDesc: "Harmonizing vibrations using amethyst, rose quartz, clear quartz, and selenite placed intentionally for renewal.",
      fullDesc: "Every natural crystal holds a steady vibrational frequency. During your session, carefully cleansed crystals are arranged to soothe emotional tension, strengthen intentions, and invite calm.",
      benefits: [
        "Custom crystal layout based on your personal intention",
        "Supports emotional healing, self-love, and grounding",
        "Gentle energetic reset paired with calm breathwork",
        "Personalized crystal recommendation to take home"
      ]
    },
    {
      id: "tarot-card-reading",
      name: "Tarot Card Reading",
      category: "Intuitive Guidance",
      duration: "30 Mins / 60 Mins",
      price: "₹1,000 / ₹1,800",
      mode: "In-Person / Video Call",
      image: "assets/tarot-reading.jpg",
      imageAlt: "Gold-foiled mystical tarot cards laid gently with candlelight and quartz crystal",
      shortDesc: "Thoughtful, intuitive card spreads offering clarity on love, career, life transitions, and next steps.",
      fullDesc: "Our Tarot Card Readings are compassionate, grounded, and empowering — helping you see hidden patterns, weigh important choices, and move forward with confidence.",
      benefits: [
        "30-minute focused spread (₹1,000) or 60-minute in-depth reading (₹1,800)",
        "Clarity for career decisions, relationships, and personal growth",
        "Confidential, judgment-free intuitive space",
        "Practical action guidance you can apply right away"
      ]
    },
    {
      id: "seven-chakra-balancing",
      name: "7 Chakra Balancing",
      category: "Energy Alignment",
      duration: "75 Mins",
      price: "₹2,200",
      mode: "In-Person / Distance",
      image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Warm balancing stones aligned gently along the spine chakras with white orchids",
      shortDesc: "Complete alignment of all seven major energy centers from Root to Crown for harmony, confidence, and peace.",
      fullDesc: "When your seven chakras flow smoothly, mind and body feel naturally aligned. This comprehensive 75-minute session scans, clears, and balances every chakra using energy work, crystals, and calming affirmations.",
      benefits: [
        "Full scan and clearing from Root (Muladhara) to Crown (Sahasrara)",
        "Restores emotional equilibrium, confidence, and clear expression",
        "Combines gentle energy balancing with curated crystal harmony",
        "Includes post-session affirmation card for daily balance"
      ]
    },
    {
      id: "access-bars-healing",
      name: "Access Bars Consciousness Healing",
      category: "Mind Reset",
      duration: "60–75 Mins",
      price: "₹2,500",
      mode: "In-Person (Rajkot)",
      image: "assets/access-bars.jpg",
      imageAlt: "Calm practitioner lightly touching head points during an Access Bars consciousness session",
      shortDesc: "Gentle touch on 32 points on the head to quiet overthinking, release limiting beliefs, and invite effortless calm.",
      fullDesc: "Access Bars® gently touches 32 energy points on your head that store thoughts, stress, and beliefs. Clients often describe it as clearing mental clutter — leaving you deeply rested, open, and peaceful.",
      benefits: [
        "Quiets racing thoughts, overwhelm, and mental fatigue",
        "Supports lighter mood, clarity, and deeper sleep",
        "Creates space for new possibilities and ease in daily life",
        "Deeply soothing 60–75 minute in-person session at Royal Park"
      ]
    }
  ]
};

(() => {
  const servicesGrid = document.getElementById("services-grid");
  const pricingTbody = document.getElementById("pricing-tbody");
  const serviceSelect = document.getElementById("service-select");
  const summaryDuration = document.getElementById("summary-duration");
  const summaryPrice = document.getElementById("summary-price");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Apply configured Instagram, phone & WhatsApp links
  ["hero-insta-link", "sidebar-insta-link", "footer-insta-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && CONFIG.brand.instagramUrl) el.href = CONFIG.brand.instagramUrl;
  });
  const heroInstaText = document.querySelector("#hero-insta-link span");
  if (heroInstaText && CONFIG.brand.instagramHandle) {
    heroInstaText.textContent = CONFIG.brand.instagramHandle;
  }
  if (CONFIG.brand.phone) {
    document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
      el.href = `tel:${CONFIG.brand.phone}`;
      const label = el.querySelector("span, strong") || el;
      if (/\d{7,}/.test(label.textContent)) label.textContent = CONFIG.brand.phone;
    });
  }
  if (CONFIG.brand.whatsappNumber) {
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((el) => {
      const idx = el.href.indexOf("?");
      const query = idx >= 0 ? el.href.slice(idx) : "";
      el.href = `https://wa.me/${CONFIG.brand.whatsappNumber}${query}`;
    });
  }

  function getLocalTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Mobile nav toggle
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Render Service Cards, Pricing Table & Select Dropdown
  function renderServices() {
    if (servicesGrid) {
      servicesGrid.innerHTML = CONFIG.services
        .map(
          (s) => `
        <article class="service-card reveal">
          <div class="service-media">
            <img src="${s.image}" alt="${s.imageAlt}" loading="lazy" />
            <span class="service-price-tag">${s.price}</span>
          </div>
          <div class="service-body">
            <div class="service-meta-line">
              <span>${s.category}</span>
              <span>${s.duration}</span>
            </div>
            <h3>${s.name}</h3>
            <p>${s.shortDesc}</p>
            <div class="service-actions">
              <button type="button" class="btn btn-primary" data-book="${s.id}">Book Now</button>
              <button type="button" class="btn btn-outline" data-details="${s.id}">Details</button>
            </div>
          </div>
        </article>`
        )
        .join("");
    }

    if (pricingTbody) {
      pricingTbody.innerHTML = CONFIG.services
        .map(
          (s) => `
        <tr>
          <td>
            <span class="table-service-name">${s.name}</span>
            <span class="table-service-sub">${s.category}</span>
          </td>
          <td>${s.duration}</td>
          <td class="price-cell">${s.price}</td>
          <td>${s.mode}</td>
          <td>
            <button type="button" class="btn btn-primary btn-sm" data-book="${s.id}">Book Now</button>
          </td>
        </tr>`
        )
        .join("");
    }

    if (serviceSelect) {
      serviceSelect.innerHTML = CONFIG.services
        .map((s) => `<option value="${s.id}">${s.name} — ${s.duration} (${s.price})</option>`)
        .join("");
      updateSummary();
    }
  }

  function getSelectedService() {
    return CONFIG.services.find((s) => s.id === serviceSelect?.value) || CONFIG.services[0];
  }

  function updateSummary() {
    const s = getSelectedService();
    if (s && summaryDuration && summaryPrice) {
      summaryDuration.textContent = s.duration;
      summaryPrice.textContent = s.price;
    }
  }

  function jumpToBooking(serviceId) {
    if (serviceSelect) {
      serviceSelect.value = serviceId;
      updateSummary();
    }
    switchTab("custom");
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }

  serviceSelect?.addEventListener("change", updateSummary);

  // Set default minimum date to local today
  const dateInput = document.getElementById("preferred-date");
  if (dateInput) {
    const today = getLocalTodayISO();
    dateInput.min = today;
    dateInput.value = today;
  }

  // Modal Details Logic
  const modal = document.getElementById("service-modal");
  const modalImg = document.getElementById("modal-image");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalDuration = document.getElementById("modal-duration");
  const modalPrice = document.getElementById("modal-price");
  const modalBenefits = document.getElementById("modal-benefits");
  const modalBookBtn = document.getElementById("modal-book-btn");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss-btn");
  let activeModalServiceId = null;

  function openModal(serviceId) {
    const s = CONFIG.services.find((item) => item.id === serviceId);
    if (!s || !modal) return;
    activeModalServiceId = s.id;
    modalImg.src = s.image;
    modalImg.alt = s.imageAlt;
    modalTitle.textContent = s.name;
    modalDesc.textContent = s.fullDesc;
    modalDuration.textContent = s.duration;
    modalPrice.textContent = s.price;
    modalBenefits.innerHTML = s.benefits.map((b) => `<li>${b}</li>`).join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const bookBtn = e.target.closest("[data-book]");
    if (bookBtn) {
      jumpToBooking(bookBtn.dataset.book);
      return;
    }
    const detailBtn = e.target.closest("[data-details]");
    if (detailBtn) {
      openModal(detailBtn.dataset.details);
    }
  });

  modalBookBtn?.addEventListener("click", () => {
    const id = activeModalServiceId;
    closeModal();
    if (id) jumpToBooking(id);
  });
  modalClose?.addEventListener("click", closeModal);
  modalDismiss?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Booking Tabs
  const tabs = document.querySelectorAll(".booking-tab");
  const panels = {
    custom: document.getElementById("panel-custom"),
    embed: document.getElementById("panel-embed")
  };

  function switchTab(name) {
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    Object.entries(panels).forEach(([key, panel]) => {
      panel?.classList.toggle("active", key === name);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  // Google Form Embed & Integration Status
  const embedContainer = document.getElementById("google-form-embed-container");
  const statusEl = document.getElementById("integration-status");
  const hasFormAction = Boolean(CONFIG.googleForm.actionUrl && CONFIG.googleForm.entries.name);
  const hasAppsScript = Boolean(CONFIG.googleSheetAppsScriptUrl);
  const hasEmbed = Boolean(CONFIG.googleForm.embedUrl);

  if (statusEl) {
    if (hasFormAction || hasAppsScript) {
      statusEl.textContent = "Status: Live — connected to your Google Sheet.";
      statusEl.style.color = "#065f46";
    } else if (hasEmbed) {
      statusEl.textContent = "Status: Embedded Google Form active.";
      statusEl.style.color = "#065f46";
    } else {
      statusEl.textContent = "Status: Demo mode — paste your Google Form URL in script.js to go live.";
    }
  }

  if (embedContainer) {
    if (hasEmbed) {
      embedContainer.innerHTML = `<iframe src="${CONFIG.googleForm.embedUrl}" class="google-iframe" loading="lazy" title="Viraam Healing Hub Google Appointment Form">Loading Google Form...</iframe>`;
    } else {
      embedContainer.innerHTML = `
        <div class="embed-placeholder">
          <span class="eyebrow" style="margin-bottom:0.5rem;">Google Form Integration</span>
          <h3>Connect Your Live Google Form</h3>
          <p>
            Once you create your Google Form and link it to a Google Sheet, paste its embed URL (<code>?embedded=true</code>) into <code>CONFIG.googleForm.embedUrl</code> inside <strong>script.js</strong>. It will appear right here automatically.
          </p>
          <p style="font-size:0.84rem;">
            Full 2-minute setup steps are included in <strong>GOOGLE_SHEETS_SETUP.md</strong>.
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="back-to-quick-form">Use Quick Booking Form</button>
        </div>`;
      document.getElementById("back-to-quick-form")?.addEventListener("click", () => switchTab("custom"));
    }
  }

  // Handle Booking Form Submission
  const form = document.getElementById("booking-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("submit-btn");

  function showFeedback(type, html) {
    if (!feedback) return;
    feedback.innerHTML = `<div class="feedback-box ${type}">${html}</div>`;
  }

  function buildWhatsAppUrl(data) {
    const text = [
      `Namaste Viraam Healing Hub!`,
      `I would like to confirm my appointment:`,
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      `• Therapy: ${data.service}`,
      `• Time & Charges: ${data.duration} (${data.charges})`,
      `• Mode: ${data.mode}`,
      `• Preferred Date: ${data.date}`,
      `• Preferred Slot: ${data.time}`,
      data.notes ? `• Intention: ${data.notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${CONFIG.brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function submitToGoogleFormSilently(data) {
    const hiddenForm = document.createElement("form");
    hiddenForm.method = "POST";
    hiddenForm.action = CONFIG.googleForm.actionUrl;
    hiddenForm.target = "hidden-google-form-target";
    hiddenForm.style.display = "none";

    const mapping = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      service: data.service,
      mode: data.mode,
      date: data.date,
      time: data.time,
      charges: `${data.duration} — ${data.charges}`,
      notes: data.notes
    };

    Object.entries(CONFIG.googleForm.entries).forEach(([key, entryId]) => {
      if (!entryId) return;
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = entryId;
      input.value = mapping[key] || "";
      hiddenForm.appendChild(input);
    });

    document.body.appendChild(hiddenForm);
    hiddenForm.submit();
    setTimeout(() => hiddenForm.remove(), 1200);
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const selected = getSelectedService();
    const data = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      mode: form.mode.value,
      service: selected.name,
      duration: selected.duration,
      charges: selected.price,
      date: form.date.value,
      time: form.time.value,
      notes: form.notes.value.trim(),
      submittedAt: new Date().toISOString()
    };

    if (!data.name || !data.phone || !data.date) {
      showFeedback(
        "error",
        `<h4>Please complete required fields</h4><p>Name, phone number, and preferred date are required to book your appointment.</p>`
      );
      return;
    }

    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      showFeedback(
        "error",
        `<h4>Invalid phone number</h4><p>Please enter a valid 10-digit mobile number so Viraam Healing Hub can confirm your slot.</p>`
      );
      return;
    }

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Saving appointment...";

    const waUrl = buildWhatsAppUrl(data);
    let savedMode = "demo";

    try {
      if (hasFormAction) {
        submitToGoogleFormSilently(data);
        savedMode = "google-form";
      } else if (hasAppsScript) {
        await fetch(CONFIG.googleSheetAppsScriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
        savedMode = "apps-script";
      }

      // Also save locally as a backup log in browser
      const localLog = JSON.parse(localStorage.getItem("viraam-bookings") || "[]");
      localLog.push(data);
      localStorage.setItem("viraam-bookings", JSON.stringify(localLog));

      const statusNote =
        savedMode === "demo"
          ? `<p><em>Demo mode:</em> Saved in this browser. To store every booking in your live Google Sheet automatically, add your Google Form URL &amp; entry IDs in <code>script.js</code> (see <strong>GOOGLE_SHEETS_SETUP.md</strong>).</p>`
          : `<p>Your appointment details have been sent to <strong>Viraam Healing Hub&rsquo;s Google Sheet</strong>.</p>`;

      showFeedback(
        "success",
        `<h4>Appointment Request Received, ${escapeHtml(data.name)}!</h4>
         <p><strong>${escapeHtml(data.service)}</strong> (${escapeHtml(data.duration)}, ${escapeHtml(data.charges)}) &middot; ${escapeHtml(data.date)} at ${escapeHtml(data.time)} (${escapeHtml(data.mode)})</p>
         ${statusNote}
         <div class="feedback-actions">
           <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Send Confirmation on WhatsApp</a>
         </div>`
      );
      form.reset();
      if (dateInput) dateInput.value = getLocalTodayISO();
      updateSummary();
    } catch (err) {
      showFeedback(
        "error",
        `<h4>Could not send right now</h4><p>Please try again or confirm directly on WhatsApp using phone <strong>${CONFIG.brand.phone}</strong>.</p>
         <div class="feedback-actions">
           <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Book via WhatsApp</a>
         </div>`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });

  // Render initial UI
  renderServices();

  // Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
