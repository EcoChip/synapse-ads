# 🚀 Synapse Ads | Web Oficial de la Agencia de Publicidad con IA

Plataforma web profesional, moderna y de alta conversión para una agencia especializada en la **creación de anuncios publicitarios con Inteligencia Artificial** para empresas (vídeos 9:16 para TikTok/Reels, avatares sintéticos UGC, banners display, creatividades estáticas y packs de A/B testing).

---

## 🔒 1. Arquitectura de Seguridad y Proxy de Gemini

> [!TIP]
> **CERO EXPOSICIÓN DE CLAVES EN EL FRONTEND:**
> La integración con Google Gemini se realiza a través de un **Worker seguro de Cloudflare** que actúa como proxy intermediario:
> 
> `https://aviah-proxy.nda941237.workers.dev/`
> 
> La clave secreta de la API de Google Gemini se almacena exclusivamente como variable de entorno cifrada (`GEMINI_API_KEY`) dentro de Cloudflare Workers. El navegador web realiza peticiones `fetch` directamente al proxy sin incluir ninguna clave en cabeceras ni parámetros visibles en el código frontend.

---

## 🤖 2. Asistente Virtual con IA: Aviah (`gemini-3.5-flash`)

El sitio web incorpora a **Aviah**, la especialista virtual en estrategia creativa y anuncios con IA de Synapse Ads, accesible a través de una **bolita flotante en la esquina inferior derecha**.

### Características Técnicas de Aviah:
- **Identificador de Modelo Oficial:** `gemini-3.5-flash`
- **Saludo Inicial Obligatorio:** `"Hola, soy Aviah, tu asistente. ¿En qué puedo ayudarte?"`
- **Canal de Conexión:** Proxy seguro Cloudflare (`https://aviah-proxy.nda941237.workers.dev/`)
- **Modo Dual Inteligente (Híbrido):** 
  - *Modo Proxy en Vivo*: Razona en tiempo real con Gemini 3.5 Flash a través del Worker.
  - *Modo Local Heurístico de Respaldo*: Si el usuario navega offline o hay microcortes de red, su motor heurístico local experto responde de inmediato con la misma personalidad y conocimiento de servicios, precios y plazos.
- **Cualificación y Transferencia:** Pide de forma natural el negocio, objetivo, formato deseado y presupuesto, y permite transferir el resumen directamente a **WhatsApp Business**.

---

## 🚀 3. Guía de Subida a GitHub y Despliegue en Cloudflare Pages

### Paso A: Subir el proyecto a GitHub

1. Abre una terminal en la carpeta del proyecto `agenciaMArqueTIjn`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Synapse Ads website"
   git branch -M main
   ```
2. Crea un nuevo repositorio en tu cuenta de [GitHub](https://github.com/new) (ej: `synapse-ads-web`).
3. Vincula y sube el código:
   ```bash
   git remote add origin https://github.com/TU_USUARIO/synapse-ads-web.git
   git push -u origin main
   ```

### Paso B: Despliegue en Cloudflare Pages

1. Inicia sesión en tu panel de [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Ve a **Workers & Pages** > **Create application** > pestaña **Pages** > **Connect to Git**.
3. Selecciona tu repositorio de GitHub `synapse-ads-web`.
4. En los ajustes de compilación (*Build settings*):
   - **Framework preset:** `None` (HTML/CSS/JS estático)
   - **Build command:** *(dejar vacío)*
   - **Build output directory:** `.` (o dejar en raíz)
5. Haz clic en **Save and Deploy**. En menos de 30 segundos tu web estará en vivo con HTTPS gratuito y CDN global ultrarrápido.

---

## 📊 4. Analítica y Medición (Google Tag Manager + GA4)

Todas las páginas incluyen la integración lista para **Google Tag Manager** (reemplaza `GTM-XXXXXXX` en las cabeceras HTML) y disparan eventos personalizados en la capa de datos (`window.dataLayer`):

| Nombre del Evento | Cuándo se Dispara | Parámetros Enviados |
| :--- | :--- | :--- |
| `chatbot_start` | Al abrir la ventana de chat de Aviah | `assistant: "Aviah"`, `mode: "proxy_secure"` |
| `chatbot_lead_submit` | Cuando Aviah detecta un lead en el chat | `contact: email/telefono` |
| `briefing_submit` | Envío del formulario de briefing por pasos | `ad_format`, `ad_goal`, `sector`, `budget`, `email` |
| `form_contact_submit` | Envío del formulario general de contacto | `service`, `email` |
| `roi_calculator_use` | Al mover los sliders de la calculadora de ROI | `monthly_budget`, `ads_count`, `estimated_savings` |
| `showreel_filter` | Al filtrar las demos por sector publicitario | `category: "ecommerce"`, `"saas"`, etc. |
| `whatsapp_click` | Clic en cualquier botón de WhatsApp directo | `link_url`, `page_location` |
| `cta_click` | Clic en los botones principales de llamada a la acción | `cta_text`, `target_href` |

---

## 🛡️ 5. Cabeceras de Seguridad Recomendadas

Al desplegar en producción en servidores como **Cloudflare Pages**, **Vercel** o **Nginx**, añade las siguientes cabeceras HTTP de seguridad:

```http
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://aviah-proxy.nda941237.workers.dev https://www.google-analytics.com https://formspree.io https://*.make.com https://*.zapier.com;
```

---

## 📨 6. Configuración de Recepción de Formularios y Webhooks

El sistema cuenta con un gestor centralizado en `js/main.js` y `js/gemini-chatbot.js` compatible con cualquier webhook:

1. **Formspree / Zapier / Make / n8n / Webhook propio**:
   Abre `js/main.js` y `js/gemini-chatbot.js` y modifica la constante `endpointUrl`:
   ```javascript
   const endpointUrl = "https://hook.eu1.make.com/TU_WEBHOOK_SECRETO";
   ```
2. **Respaldo Local Automático**:
   Incluso si el servidor de correo se desconecta, todos los leads se almacenan de forma segura en el `localStorage` del navegador para que no se pierda ninguna oportunidad de negocio.

---

## 🎨 7. Personalización de Marca, Colores y Precios

### Cambiar Colores Corporativos:
Edita las variables CSS en la raíz de `css/styles.css`:
```css
:root {
  --bg-primary: #080C17;       /* Fondo Slate oscuro */
  --brand-indigo: #6366F1;     /* Acento principal */
  --brand-cyan: #06B6D4;       /* Acento secundario y contrastes */
  --brand-emerald: #10B981;    /* Botones de conversión y WhatsApp */
}
```

### Cambiar Teléfono de WhatsApp:
Busca y sustituye el número `34600000000` en los archivos HTML por tu número corporativo con código de país (ejemplo: `34612345678`).

---

## 📁 Estructura del Repositorio

```
agenciaMArqueTIjn/
├── .gitignore                  # Exclusiones de archivos sensibles y temporales
├── index.html                  # Landing principal de alta conversión
├── servicios.html              # Catálogo detallado de servicios y comparativa
├── showreel.html               # Showroom de demos con Inspector de Prompts
├── proceso.html                # Metodología en 4 fases, SLAs y garantías
├── nosotros.html               # Historia, visión y Manifiesto Ético de IA
├── faq.html                    # Preguntas frecuentes completas con JSON-LD
├── contacto.html               # Configurador de briefing interactivo
├── legal/
│   ├── aviso-legal.html        # Aviso legal LSSI-CE
│   ├── privacidad.html         # Política de Privacidad RGPD / LOPDGDD
│   ├── cookies.html            # Política de cookies con tabla detallada
│   └── terminos.html           # Términos y condiciones de contratación
├── css/
│   └── styles.css              # Sistema de diseño integral
├── js/
│   ├── main.js                 # Lógica frontend, calculadora ROI, eventos GTM/GA4
│   ├── gemini-chatbot.js       # Asistente Aviah (Proxy Cloudflare + Fallback Local)
│   └── portfolio-data.js       # Base de datos de demos publicitarias
├── robots.txt                  # Directivas de indexación
├── sitemap.xml                 # Mapa del sitio estructurado para buscadores
└── README.md                   # Esta documentación técnica
```

---

© 2026 Synapse Ads. Todos los derechos reservados.
