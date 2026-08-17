/**
 * SYNAPSE ADS - LÓGICA PRINCIPAL DEL FRONTEND & ANALÍTICA
 * GTM / GA4 DataLayer, Formularios con Webhook, Calculadora ROI, Filtros y Cookies
 */

// Inicialización de la capa de datos (Data Layer) para Google Tag Manager / GA4
window.dataLayer = window.dataLayer || [];

/**
 * Función global para rastreo unificado de eventos
 */
window.trackAnalyticsEvent = function(eventName, eventParams = {}) {
  const payload = {
    event: eventName,
    event_timestamp: new Date().toISOString(),
    ...eventParams
  };
  window.dataLayer.push(payload);
  console.log(`[DataLayer Tracked]: ${eventName}`, payload);
};

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initPortfolioFilters();
  initRoiCalculator();
  initFaqAccordions();
  initBriefConfigurator();
  initCookieConsent();
  initMetricCounters();
  initGlobalCtaTracking();
});

/* ==========================================================================
   1. NAVEGACIÓN Y HEADER
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggleBtn = document.getElementById("mobileNavToggle");
  const drawer = document.getElementById("mobileNavDrawer");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  });

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      toggleBtn.classList.toggle("active", isOpen);
      toggleBtn.setAttribute("aria-expanded", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggleBtn.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }
}

/* ==========================================================================
   2. FILTROS DEL PORTAFOLIO & ANALÍTICA DE FILTRADO
   ========================================================================== */
function initPortfolioFilters() {
  const container = document.getElementById("portfolioGridContainer");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (container && typeof renderPortfolioCards === "function") {
    renderPortfolioCards(container, "all");

    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const filter = btn.getAttribute("data-filter") || "all";
        renderPortfolioCards(container, filter);

        // Evento analítico DataLayer
        window.trackAnalyticsEvent("showreel_filter", { category: filter });
      });
    });
  }
}

/* ==========================================================================
   3. CALCULADORA ROI INTERACTIVA & EVENTO ANALÍTICO
   ========================================================================== */
function initRoiCalculator() {
  const budgetSlider = document.getElementById("monthlyBudgetSlider");
  const adsSlider = document.getElementById("adsCountSlider");

  const budgetDisplay = document.getElementById("monthlyBudgetDisplay");
  const adsDisplay = document.getElementById("adsCountDisplay");

  const savingsAmountDisplay = document.getElementById("calcSavingsAmount");
  const traditionalCostDisplay = document.getElementById("calcTraditionalCost");
  const synapseCostDisplay = document.getElementById("calcSynapseCost");
  const timeSavedDisplay = document.getElementById("calcTimeSaved");

  if (!budgetSlider || !adsSlider) return;

  let debounceTimer;

  function calculateROI() {
    const budget = parseInt(budgetSlider.value, 10);
    const adsCount = parseInt(adsSlider.value, 10);

    if (budgetDisplay) budgetDisplay.textContent = `${budget.toLocaleString("es-ES")} €`;
    if (adsDisplay) adsDisplay.textContent = `${adsCount} anuncios / mes`;

    const traditionalCostPerAd = 420;
    const totalTraditionalCost = adsCount * traditionalCostPerAd;

    const synapseCostPerAd = 110;
    const totalSynapseCost = adsCount * synapseCostPerAd;

    const netSavings = Math.max(0, totalTraditionalCost - totalSynapseCost);
    const daysSaved = Math.round(adsCount * 3.5);

    if (savingsAmountDisplay) {
      savingsAmountDisplay.textContent = `${netSavings.toLocaleString("es-ES")} € / mes`;
    }
    if (traditionalCostDisplay) {
      traditionalCostDisplay.textContent = `${totalTraditionalCost.toLocaleString("es-ES")} €`;
    }
    if (synapseCostDisplay) {
      synapseCostDisplay.textContent = `${totalSynapseCost.toLocaleString("es-ES")} €`;
    }
    if (timeSavedDisplay) {
      timeSavedDisplay.textContent = `~${daysSaved} días de producción ahorrados`;
    }

    // Debounced tracking
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      window.trackAnalyticsEvent("roi_calculator_use", {
        monthly_budget: budget,
        ads_count: adsCount,
        estimated_savings: netSavings
      });
    }, 800);
  }

  budgetSlider.addEventListener("input", calculateROI);
  adsSlider.addEventListener("input", calculateROI);
  calculateROI();
}

/* ==========================================================================
   4. ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ)
   ========================================================================== */
function initFaqAccordions() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove("active");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("active", !isActive);
      trigger.setAttribute("aria-expanded", !isActive ? "true" : "false");
    });
  });
}

/* ==========================================================================
   5. CONFIGURADOR DE BRIEFING & FORMULARIOS CON ENDPOINT
   ========================================================================== */
function initBriefConfigurator() {
  const form = document.getElementById("interactiveBriefForm");
  if (!form) return;

  const step1 = document.getElementById("briefStep1");
  const step2 = document.getElementById("briefStep2");
  const step3 = document.getElementById("briefStep3");

  const node1 = document.getElementById("stepNode1");
  const node2 = document.getElementById("stepNode2");
  const node3 = document.getElementById("stepNode3");

  const nextToStep2 = document.getElementById("btnNextStep2");
  const backToStep1 = document.getElementById("btnBackStep1");
  const nextToStep3 = document.getElementById("btnNextStep3");
  const backToStep2 = document.getElementById("btnBackStep2");

  function goToStep(stepNum) {
    if (step1) step1.style.display = stepNum === 1 ? "block" : "none";
    if (step2) step2.style.display = stepNum === 2 ? "block" : "none";
    if (step3) step3.style.display = stepNum === 3 ? "block" : "none";

    node1?.classList.toggle("active", stepNum === 1);
    node1?.classList.toggle("completed", stepNum > 1);

    node2?.classList.toggle("active", stepNum === 2);
    node2?.classList.toggle("completed", stepNum > 2);

    node3?.classList.toggle("active", stepNum === 3);
  }

  nextToStep2?.addEventListener("click", () => goToStep(2));
  backToStep1?.addEventListener("click", () => goToStep(1));
  nextToStep3?.addEventListener("click", () => {
    const webInput = document.getElementById("websiteUrl");
    if (webInput && !webInput.checkValidity()) {
      webInput.reportValidity();
      return;
    }
    goToStep(3);
  });
  backToStep2?.addEventListener("click", () => goToStep(2));

  // Endpoint configurable de recepción de formularios (Formspree / Webhook / Make / Zapier)
  const endpointUrl = localStorage.getItem("synapse_leads_webhook_url") || "https://formspree.io/f/xbjnqkyz";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector("button[type='submit']");
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>⏳ Enviando propuesta...</span>`;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.submission_date = new Date().toISOString();
    data.source = "Configurador de Briefing Interactivo";

    // 1. Guardar en localStorage de respaldo
    const existingLeads = JSON.parse(localStorage.getItem("synapse_leads") || "[]");
    existingLeads.push(data);
    localStorage.setItem("synapse_leads", JSON.stringify(existingLeads));

    // 2. Disparar evento analítico en DataLayer
    window.trackAnalyticsEvent("briefing_submit", {
      ad_format: data.adFormat,
      ad_goal: data.adGoal,
      sector: data.companySector,
      budget: data.estimatedBudget,
      email: data.contactEmail
    });

    // 3. Envío al endpoint / webhook
    try {
      if (endpointUrl && endpointUrl !== "https://formspree.io/f/xbjnqkyz") {
        await fetch(endpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        });
      }
    } catch (err) {
      console.warn("Fallo de envío directo al webhook (guardado local disponible):", err);
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    showToast("🎉 ¡Briefing recibido con éxito! Un estratega creativo te contactará en menos de 24 horas.");
    form.reset();
    goToStep(1);
  });
}

/* ==========================================================================
   6. RASTREO GLOBAL DE CLICS EN CTAs Y WHATSAPP
   ========================================================================== */
function initGlobalCtaTracking() {
  document.addEventListener("click", (e) => {
    // Clic en WhatsApp
    const waLink = e.target.closest("a[href*='wa.me']");
    if (waLink) {
      window.trackAnalyticsEvent("whatsapp_click", {
        link_url: waLink.href,
        page_location: window.location.pathname
      });
    }

    // Clic en botones principales CTA
    const ctaBtn = e.target.closest(".btn-primary, .btn-emerald");
    if (ctaBtn && !ctaBtn.closest("form")) {
      window.trackAnalyticsEvent("cta_click", {
        cta_text: ctaBtn.textContent.trim(),
        target_href: ctaBtn.getAttribute("href") || "button_action"
      });
    }
  });
}

/* ==========================================================================
   7. GESTOR DE COOKIES RGPD
   ========================================================================== */
function initCookieConsent() {
  const banner = document.getElementById("cookieBanner");
  const acceptAllBtn = document.getElementById("acceptAllCookiesBtn");
  const rejectAllBtn = document.getElementById("rejectAllCookiesBtn");
  const configBtn = document.getElementById("configCookiesBtn");
  const modal = document.getElementById("cookieModalOverlay");
  const savePreferencesBtn = document.getElementById("saveCookiePreferencesBtn");
  const closePreferencesBtn = document.getElementById("closeCookieModalBtn");

  const consent = localStorage.getItem("synapse_cookie_consent");

  if (!consent && banner) {
    setTimeout(() => {
      banner.classList.add("visible");
    }, 1500);
  }

  acceptAllBtn?.addEventListener("click", () => {
    localStorage.setItem("synapse_cookie_consent", JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    }));
    banner?.classList.remove("visible");
    showToast("Preferencias de cookies guardadas.");
  });

  rejectAllBtn?.addEventListener("click", () => {
    localStorage.setItem("synapse_cookie_consent", JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    }));
    banner?.classList.remove("visible");
    showToast("Solo se usarán cookies técnicas necesarias.");
  });

  configBtn?.addEventListener("click", () => modal?.classList.add("open"));
  closePreferencesBtn?.addEventListener("click", () => modal?.classList.remove("open"));

  savePreferencesBtn?.addEventListener("click", () => {
    const analytics = document.getElementById("cookieToggleAnalytics")?.checked || false;
    const marketing = document.getElementById("cookieToggleMarketing")?.checked || false;

    localStorage.setItem("synapse_cookie_consent", JSON.stringify({
      necessary: true,
      analytics,
      marketing,
      timestamp: new Date().toISOString()
    }));
    modal?.classList.remove("open");
    banner?.classList.remove("visible");
    showToast("Preferencias de cookies actualizadas.");
  });
}

/* ==========================================================================
   8. CONTADORES ANIMADOS DE MÉTRICAS
   ========================================================================== */
function initMetricCounters() {
  const counters = document.querySelectorAll(".counter-value");
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetValue = parseInt(target.getAttribute("data-target"), 10) || 0;
        const prefix = target.getAttribute("data-prefix") || "";
        const suffix = target.getAttribute("data-suffix") || "";
        
        let count = 0;
        const duration = 1600;
        const increment = targetValue / (duration / 25);

        const timer = setInterval(() => {
          count += increment;
          if (count >= targetValue) {
            target.textContent = `${prefix}${targetValue}${suffix}`;
            clearInterval(timer);
          } else {
            target.textContent = `${prefix}${Math.floor(count)}${suffix}`;
          }
        }, 25);

        obs.unobserve(target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(counter => observer.observe(counter));
}

/* ==========================================================================
   9. SISTEMA GLOBAL DE NOTIFICACIONES TOAST
   ========================================================================== */
function showToast(message) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--brand-emerald); flex-shrink:0;">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
