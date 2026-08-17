/**
 * SYNAPSE ADS - Portafolio de Demos de Anuncios Generados con IA
 * Base de datos estructurada con metadata, prompts, objetivos simulados y formatos
 */

const PORTFOLIO_DATA = [
  {
    id: "demo-01",
    title: "Campaña Viral TikTok: Sérum Facial Lumina",
    category: "ecommerce",
    categoryLabel: "E-Commerce & Cosmética",
    format: "9:16 Vertical (TikTok / Reels / Shorts)",
    formatBadge: "9:16 Video Ad",
    aspectRatioClass: "ratio-vertical",
    turnaround: "24 Horas",
    simulatedGoal: "Maximizar ROAS en TikTok Ads con gancho visual en los primeros 1.5s",
    simulatedCTR: "4.8% CTR Estimado",
    variationsCount: "4 Variantes A/B Generadas",
    promptUsed: "Cinematic close-up product commercial for luxury skincare serum, bioluminescent droplet falling in slow-motion, glass refraction, ultra-clean studio lighting, 8k hyper-realistic commercial render.",
    voiceoverScript: "Descubre la fórmula que regenera tu piel mientras duermes. Ciencia e hidratación profunda en una sola gota.",
    thumbnailBg: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 50%, #06B6D4 100%)",
    svgVisual: `
      <svg viewBox="0 0 360 640" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#0F172A;">
        <defs>
          <linearGradient id="gradSerum" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6366F1" />
            <stop offset="50%" stop-color="#06B6D4" />
            <stop offset="100%" stop-color="#34D399" />
          </linearGradient>
          <radialGradient id="glowDroplet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Background Lighting -->
        <circle cx="180" cy="240" r="160" fill="url(#glowDroplet)" />
        
        <!-- Product Bottle Mockup -->
        <rect x="135" y="180" width="90" height="170" rx="20" fill="url(#gradSerum)" opacity="0.9"/>
        <rect x="155" y="140" width="50" height="40" rx="8" fill="#F8FAFC" opacity="0.8"/>
        <rect x="170" y="115" width="20" height="25" rx="4" fill="#06B6D4"/>
        
        <!-- Glow accents -->
        <circle cx="180" cy="100" r="10" fill="#22D3EE">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
        </circle>
        
        <!-- UI Elements (TikTok Ad Simulation) -->
        <text x="180" y="440" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="18" text-anchor="middle">LUMINA SKIN AI</text>
        <text x="180" y="470" fill="#94A3B8" font-family="sans-serif" font-size="12" text-anchor="middle">Piel radiante en 7 días • 100% Vegano</text>
        
        <!-- Action CTA Button in simulated ad -->
        <rect x="60" y="520" width="240" height="46" rx="23" fill="#6366F1" />
        <text x="180" y="548" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="14" text-anchor="middle">COMPRAR CON 30% OFF</text>
      </svg>
    `,
    description: "Creatividad dinámica generada íntegramente con modelos de difusión de vídeo y renderizado hiperrealista de producto para optimización de e-commerce."
  },
  {
    id: "demo-02",
    title: "Vídeo B2B SaaS: Plataforma FlowAI Analytics",
    category: "saas",
    categoryLabel: "SaaS & Software B2B",
    format: "16:9 Landscape (LinkedIn Ads & YouTube)",
    formatBadge: "16:9 Video Ad",
    aspectRatioClass: "",
    turnaround: "48 Horas",
    simulatedGoal: "Captación de leads cualificados (C-Level & Directores de Marketing) en LinkedIn",
    simulatedCTR: "3.4% CTR en LinkedIn Sponsored Content",
    variationsCount: "3 Variantes con Hook de dolor",
    promptUsed: "Modern 3D isometric interface visualization of enterprise predictive dashboard, floating neon data nodes, holographic analytics charts, sleek dark UI, high fidelity motion graphics.",
    voiceoverScript: "¿Tu equipo pierde 15 horas a la semana creando reportes manuales? Automatiza tu toma de decisiones con FlowAI.",
    thumbnailBg: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
    svgVisual: `
      <svg viewBox="0 0 640 360" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#090E1A;">
        <defs>
          <linearGradient id="saasGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4F46E5" />
            <stop offset="100%" stop-color="#06B6D4" />
          </linearGradient>
        </defs>
        <!-- Grid lines -->
        <line x1="0" y1="90" x2="640" y2="90" stroke="rgba(255,255,255,0.05)" />
        <line x1="0" y1="180" x2="640" y2="180" stroke="rgba(255,255,255,0.05)" />
        <line x1="0" y1="270" x2="640" y2="270" stroke="rgba(255,255,255,0.05)" />
        
        <!-- Dashboard Mockup Window -->
        <rect x="60" y="50" width="520" height="240" rx="12" fill="#11192E" stroke="#1E293B" stroke-width="2"/>
        
        <!-- Chart Bars -->
        <rect x="100" y="180" width="30" height="70" rx="4" fill="#6366F1" />
        <rect x="150" y="140" width="30" height="110" rx="4" fill="#818CF8" />
        <rect x="200" y="110" width="30" height="140" rx="4" fill="#06B6D4" />
        <rect x="250" y="90" width="30" height="160" rx="4" fill="#10B981" />
        
        <!-- Text overlay -->
        <text x="320" y="130" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="22">REDUCE UN 60% EL TIEMPO DE ANÁLISIS</text>
        <text x="320" y="165" fill="#94A3B8" font-family="sans-serif" font-size="14">Inteligencia Predictiva en tiempo real para tu negocio</text>
        
        <rect x="320" y="200" width="180" height="42" rx="8" fill="url(#saasGrad)" />
        <text x="410" y="226" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="13" text-anchor="middle">AGENDAR DEMO B2B</text>
      </svg>
    `,
    description: "Anuncio de captación para tomadores de decisiones combinando visualización 3D generativa con locución ejecutiva sintetizada con IA."
  },
  {
    id: "demo-03",
    title: "Lead Generation Real Estate: Residencial Oasis",
    category: "inmobiliaria",
    categoryLabel: "Inmobiliaria & Alta Gama",
    format: "9:16 Vertical (Meta Ads / Instagram Stories)",
    formatBadge: "9:16 Story Ad",
    aspectRatioClass: "ratio-vertical",
    turnaround: "24 Horas",
    simulatedGoal: "Captación de leads cualificados de compradores de vivienda de lujo con CPL reducido",
    simulatedCTR: "5.1% CTR en Instagram",
    variationsCount: "5 Ángulos de cámara generados",
    promptUsed: "Ultra luxury villa architectural visualization at sunset, infinity pool reflecting dusk sky, floor-to-ceiling glass walls, warm ambient interior lights, photorealistic drone flight angle.",
    voiceoverScript: "Tu nuevo hogar frente al mar te espera en la Costa del Sol. Espacios abiertos, luz infinita y máxima privacidad.",
    thumbnailBg: "linear-gradient(135deg, #78350F 0%, #1E1B4B 100%)",
    svgVisual: `
      <svg viewBox="0 0 360 640" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#0B1120;">
        <defs>
          <linearGradient id="sunsetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.8"/>
            <stop offset="50%" stop-color="#9333EA" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#0B1120"/>
          </linearGradient>
        </defs>
        <!-- Sunset Sky -->
        <rect x="0" y="0" width="360" height="350" fill="url(#sunsetGrad)" />
        
        <!-- Architecture Structure -->
        <polygon points="40,240 320,200 320,420 40,420" fill="#1E293B" opacity="0.9"/>
        <rect x="70" y="270" width="90" height="110" fill="#FDE68A" opacity="0.8"/>
        <rect x="190" y="260" width="100" height="120" fill="#93C5FD" opacity="0.7"/>
        
        <!-- Infinity Pool -->
        <polygon points="20,430 340,430 360,520 0,520" fill="#0EA5E9" opacity="0.7"/>
        
        <!-- Ad Content -->
        <text x="180" y="555" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="18" text-anchor="middle">VILLAS OASIS MARBELLA</text>
        <text x="180" y="580" fill="#FCD34D" font-family="sans-serif" font-weight="bold" font-size="13" text-anchor="middle">Desde 450.000€ • Entrega 2026</text>
      </svg>
    `,
    description: "Render arquitectónico con IA fotorrealista adaptado a formato vertical interactivo para Meta Instant Experience."
  },
  {
    id: "demo-04",
    title: "UGC Style Ad: Suplemento Natural Apex Nutri",
    category: "fitness",
    categoryLabel: "Salud, Fitness & UGC AI",
    format: "9:16 UGC Avatar (TikTok / Meta Ads)",
    formatBadge: "9:16 UGC Video",
    aspectRatioClass: "ratio-vertical",
    turnaround: "24 Horas",
    simulatedGoal: "Escalar ventas directas de e-commerce con formato orgánico tipo creador de contenido",
    simulatedCTR: "6.2% CTR en TikTok Spark Ads",
    variationsCount: "6 Hooks iniciales para A/B Testing",
    promptUsed: "Hyper-realistic Spanish athletic fitness creator speaking directly to smartphone camera in modern gym setting, energetic natural facial expressions, synchronized lip-sync, native UGC aesthetic.",
    voiceoverScript: "Dejé de tomar café por las tardes y cambié a esto. Mi energía está al 100% sin bajones.",
    thumbnailBg: "linear-gradient(135deg, #064E3B 0%, #0F172A 100%)",
    svgVisual: `
      <svg viewBox="0 0 360 640" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#06101E;">
        <!-- Avatar Face Mockup -->
        <circle cx="180" cy="220" r="90" fill="#334155" />
        <circle cx="180" cy="200" r="60" fill="#F1F5F9" opacity="0.85"/>
        
        <!-- UGC Captions Badge -->
        <rect x="40" y="360" width="280" height="70" rx="12" fill="#000000" opacity="0.75"/>
        <text x="180" y="390" fill="#FACC15" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle">"EL SECRETO PARA ENTRENAR"</text>
        <text x="180" y="415" fill="#FFFFFF" font-family="sans-serif" font-size="13" text-anchor="middle">Sin temblores ni bajones de energía</text>
        
        <!-- Product Badge -->
        <circle cx="280" cy="490" r="45" fill="#10B981" />
        <text x="280" y="495" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="12" text-anchor="middle">OFERTA 2x1</text>
      </svg>
    `,
    description: "Avatar sintético generado con IA con sincronización labial perfecta (lip-sync) diseñado para simular contenido orgánico de alto enganche."
  },
  {
    id: "demo-05",
    title: "Pack Display Multiformato: Fintech NexoPay",
    category: "fintech",
    categoryLabel: "Fintech & App Installs",
    format: "1:1 Cuadrado & Display 300x250 / 1200x628",
    formatBadge: "1:1 Feed & Display",
    aspectRatioClass: "ratio-square",
    turnaround: "24 Horas",
    simulatedGoal: "Aumentar descargas de app móvil manteniendo CPI por debajo de 1.20€",
    simulatedCTR: "4.1% CTR en Google Display & Meta",
    variationsCount: "8 Formatos adaptativos generados",
    promptUsed: "Futuristic glowing titanium smart credit card floating on dark reflective pedestal, electric cyan lasers, 3D typography, premium banking commercial aesthetic.",
    voiceoverScript: "Transfiere al instante sin comisiones ocultas. La banca digital que se adapta a ti.",
    thumbnailBg: "linear-gradient(135deg, #0369A1 0%, #0F172A 100%)",
    svgVisual: `
      <svg viewBox="0 0 500 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#0A0F1D;">
        <defs>
          <linearGradient id="cardMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0284C7" />
            <stop offset="50%" stop-color="#6366F1" />
            <stop offset="100%" stop-color="#06B6D4" />
          </linearGradient>
        </defs>
        
        <!-- Floating Titanium Card -->
        <rect x="90" y="130" width="320" height="190" rx="16" fill="url(#cardMetal)" stroke="#38BDF8" stroke-width="2" transform="rotate(-6 250 225)"/>
        <circle cx="150" cy="180" r="18" fill="#F8FAFC" opacity="0.8" transform="rotate(-6 250 225)"/>
        
        <!-- Text -->
        <text x="250" y="380" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="22" text-anchor="middle">TU DINERO SIN FRONTERAS</text>
        <text x="250" y="415" fill="#94A3B8" font-family="sans-serif" font-size="14" text-anchor="middle">Descarga gratis y recibe 10€ de bienvenida</text>
      </svg>
    `,
    description: "Pack multiformato adaptado automáticamente para Google Performance Max, Meta Ads y Red de Display."
  },
  {
    id: "demo-06",
    title: "Campaña Delivery Rápido: Burger Craft House",
    category: "ecommerce",
    categoryLabel: "Restauración & Delivery",
    format: "9:16 Vertical & 1:1 Feed",
    formatBadge: "9:16 Dynamic Ad",
    aspectRatioClass: "ratio-vertical",
    turnaround: "24 Horas",
    simulatedGoal: "Generar pedidos inmediatos por app de delivery durante horas pico de fin de semana",
    simulatedCTR: "5.7% CTR Local",
    variationsCount: "3 Variantes por horario (Comida/Cena)",
    promptUsed: "Cinematic commercial macro slow-motion shot of gourmet burger assembly, melted cheddar cheese cascade, charcoal flame grill background, ultra juicy food photography, commercial 8k lighting.",
    voiceoverScript: "¿Hambre ahora mismo? Pide tus smash burgers favoritas con entrega en menos de 30 minutos.",
    thumbnailBg: "linear-gradient(135deg, #7C2D12 0%, #18181B 100%)",
    svgVisual: `
      <svg viewBox="0 0 360 640" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#0F0D0C;">
        <!-- Burger Layers Simulation -->
        <circle cx="180" cy="200" r="100" fill="#EA580C" opacity="0.2"/>
        <rect x="80" y="160" width="200" height="60" rx="30" fill="#D97706" />
        <rect x="60" y="230" width="240" height="30" rx="8" fill="#DC2626" />
        <rect x="70" y="270" width="220" height="40" rx="10" fill="#F59E0B" />
        <rect x="80" y="320" width="200" height="50" rx="25" fill="#B45309" />
        
        <!-- Offer Banner -->
        <rect x="40" y="440" width="280" height="70" rx="16" fill="#1C1917" stroke="#EA580C" stroke-width="2"/>
        <text x="180" y="470" fill="#FFFFFF" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle">ENVÍO GRATIS ESTA NOCHE</text>
        <text x="180" y="495" fill="#F59E0B" font-family="sans-serif" font-weight="bold" font-size="13" text-anchor="middle">Usa el código: CRAFTIA</text>
      </svg>
    `,
    description: "Anuncio de alto apetito visual generado con IA generativa especializada en gastronomía y animación de fluidos."
  }
];

// Helper para renderizar tarjetas de demos
function renderPortfolioCards(containerElement, filter = "all") {
  if (!containerElement) return;
  
  const filteredData = filter === "all" 
    ? PORTFOLIO_DATA 
    : PORTFOLIO_DATA.filter(item => item.category === filter);

  containerElement.innerHTML = filteredData.map(item => `
    <div class="portfolio-card" data-id="${item.id}" data-category="${item.category}">
      <div class="portfolio-media ${item.aspectRatioClass}">
        <div class="portfolio-media-thumb" style="width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
          ${item.svgVisual}
        </div>
        <span class="portfolio-badge-demo">Demo IA</span>
        <span class="portfolio-badge-format">${item.formatBadge}</span>
        <div class="portfolio-play-trigger" onclick="openDemoModal('${item.id}')" title="Ver detalles y prompt de la demo">
          <div class="play-icon-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
        </div>
      </div>
      
      <div class="portfolio-info">
        <div>
          <div class="portfolio-meta-category">${item.categoryLabel}</div>
          <h3 class="portfolio-title">${item.title}</h3>
          <p class="portfolio-goal"><strong>Objetivo simulado:</strong> ${item.simulatedGoal}</p>
        </div>
        
        <div>
          <div class="portfolio-prompt-preview" title="${item.promptUsed}">
            ⚡ <em>Prompt:</em> "${item.promptUsed}"
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.8rem; color:var(--brand-emerald-light); font-weight:700;">${item.simulatedCTR}</span>
            <button class="btn btn-outline btn-sm" onclick="openDemoModal('${item.id}')">Inspeccionar Demo</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// Modal Inspector de Demo
function openDemoModal(id) {
  const item = PORTFOLIO_DATA.find(d => d.id === id);
  if (!item) return;

  const modalOverlay = document.getElementById("demoModalOverlay");
  const modalContent = document.getElementById("demoModalContent");
  if (!modalOverlay || !modalContent) return;

  modalContent.innerHTML = `
    <div style="background:#050811; padding:1.5rem; display:flex; align-items:center; justify-content:center; border-right:1px solid var(--border-subtle);">
      <div style="max-height:500px; width:100%; max-width:320px;">
        ${item.svgVisual}
      </div>
    </div>
    <div style="padding:2.5rem; display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div style="display:flex; gap:0.5rem; margin-bottom:0.75rem;">
          <span class="portfolio-badge-demo" style="position:static;">Demo Generada con IA</span>
          <span class="portfolio-badge-format" style="position:static;">${item.formatBadge}</span>
        </div>
        <h2 style="font-size:1.6rem; margin-bottom:0.5rem;">${item.title}</h2>
        <p style="color:var(--brand-cyan-light); font-weight:600; font-size:0.9rem; margin-bottom:1.25rem;">${item.categoryLabel}</p>
        
        <div style="background:var(--bg-surface); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-subtle); margin-bottom:1.25rem;">
          <div style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:0.25rem;">Prompt de Inteligencia Artificial:</div>
          <div style="font-family:var(--font-mono); font-size:0.8rem; color:#A5B4FC; line-height:1.5;">"${item.promptUsed}"</div>
        </div>

        <div style="margin-bottom:1.25rem;">
          <div style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:0.25rem;">Guión / Locución IA (Voiceover):</div>
          <p style="font-size:0.9rem; font-style:italic; color:#E2E8F0;">"${item.voiceoverScript}"</p>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1.5rem;">
          <div style="background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:var(--radius-sm);">
            <div style="font-size:0.7rem; color:var(--text-muted);">TIEMPO DE ENTREGA</div>
            <div style="font-weight:700; font-size:0.95rem; color:var(--text-primary);">${item.turnaround}</div>
          </div>
          <div style="background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:var(--radius-sm);">
            <div style="font-size:0.7rem; color:var(--text-muted);">VARIACIONES DE TEST</div>
            <div style="font-weight:700; font-size:0.95rem; color:var(--brand-emerald-light);">${item.variationsCount}</div>
          </div>
        </div>
      </div>

      <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        <a href="contacto.html?service=${item.category}" class="btn btn-primary btn-sm" style="flex:1;">
          Solicitar Demo para mi Empresa
        </a>
        <button class="btn btn-secondary btn-sm" onclick="closeDemoModal()">Cerrar</button>
      </div>
    </div>
  `;

  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDemoModal() {
  const modalOverlay = document.getElementById("demoModalOverlay");
  if (modalOverlay) {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "auto";
  }
}
