# Changelog — `chusbzn.com`

Registro cronológico de mejoras desplegadas en producción (`main` → GitHub Pages).

---

## [v2.6.5] — 2026-12-23

### Accesibilidad y calidad técnica: contraste WCAG AA, landmarks y semántica
- **Contraste de texto (WCAG 1.4.3):** corregidas opacidades sin clase generada (`text-white/65` y `text-white/40` → `text-white/70`) en footers y etiquetas; enlaces de consentimiento y navegación móvil pasa a `#ff1f1f`; botones de `videos/*`, 404 y `blog.html` ajustados para superar 4.5:1; `privacidad.html` actualizada a `--red:#ff3b3b` y botón sólido `#c41616`.
- **Landmarks y estructura:** añadido `<main>` en `privacidad.html`, `blog.html` y `post.html`; `#live-terminal` decorativo marcado con `aria-hidden="true"` en las tres homes; títulos de tarjetas del blog pasan a `<h2>` y se evita cualquier título vacío del feed.
- **Breadcrumbs de `videos/*`:** enlaces con subrayado y contraste reforzado (`rgba(255,255,255,.85)`); footer a `.72` y botones `#d91616` / hover `#b31212`.
- **CLS/imágenes:** `width`/`height`/`decoding` añadidos a los logos `assets/logo.jpg` que faltaban.
- Verificado con axe-core 4.14.1 (WCAG 2.1 AA + buenas prácticas): **0 violaciones** en las 30 URLs del sitemap × escritorio/móvil y en 404, blog, post, privacidad y redirecciones; `node --check` y `git diff --check` limpios.

---

## [v2.6.4] — 2026-12-23

### SEO on-page Fase 1: metadata, FAQ y enlazado interno en landings clave
- **Streaming (`streaming-directos-barcelona.html`):** nuevo `title` orientado a eventos («Streaming para Eventos y Directos en Barcelona | CHUS BZN»), `description`, H1, hero y 6.ª FAQ sobre streaming para eventos; sincronizados OG/Twitter, `Service` y `BreadcrumbList` JSON-LD.
- **Sonido (`sonido-identidad-sonora-barcelona.html`):** incorpora «Sonido broadcast» en `title`, `description`, H1, hero y FAQ específica de broadcast para TV y eventos.
- **Spot (`spot-publicitario-barcelona.html`):** posiciona «Productora de spots publicitarios» en `title`, `description`, H1, hero y FAQ; refuerza la intención de búsqueda del servicio.
- **DJ (`dj-sessions-barcelona.html`):** amplía `title` y H1 a eventos, empresas, bodas y fiestas; añade FAQ para empresas y fiestas manteniendo la descripción.
- **Enlazado interno (`eventos-sonido-iluminacion-barcelona.html`):** el enlace a streaming pasa a anclarse como «Streaming para eventos», alineado con la nueva intención de la landing.

---

## [v2.6.3] — 2026-12-16

### Simplificación del pie de página, retirada de Partner Agencias y refuerzo SEO/IA en `<meta description>`
- **Pie de página limpio en todo el sitio:** eliminada la columna inferior `// SERVICIOS EN BARCELONA` (`// SERVEIS A BARCELONA` / `// SERVICES IN BARCELONA`) en `index.html`, `ca/index.html`, `en/index.html`, `video-corporativo-barcelona.html` y `eventos-sonido-iluminacion-barcelona.html`, concentrando la oferta comercial en los **7 servicios principales** de `#servicios`.
- **Anulación completa de «Partner audiovisual e IA para agencias»:** retirado el enlace de cabecera bajo créditos del Hero (`ES`/`CA`/`EN`), eliminadas las píldoras y menciones inferiores en `perfil.html`, `ca/perfil.html`, `en/perfil.html`, `videos/index.html`, `video-corporativo-barcelona.html`, `hasOfferCatalog`, `llms.txt` y `sitemap.xml`, y convertida `partner-agencias-barcelona.html` en redirección limpia (`noindex, follow` + `canonical` → `/#servicios`) para evitar cualquier `404` en Search Console.
- **Compatibilidad universal de `<meta name="description">` y semántica local:** normalizado el orden de atributos `name="description" content="..."` en `index.html`, `ca/index.html` y `en/index.html` incorporando explícitamente *«Servicio de producción de vídeo en Barcelona»* para máxima lectura tanto en Google como en rastreadores externos y motores de IA.

---

## [v2.6.2] — 2026-12-16

### Jerarquía comercial del Hero, aire bajo CTAs y pilares B2B a 3 columnas
- **Separación vertical y presencia de CTAs (`.hero-cta-row`):** añadidos `36px` reales de aire bajo los botones `PEDIR PRESUPUESTO` y `VER NUESTRO TRABAJO` (altura mínima `54px`) y `40px` hacia la franja de pilares, sustituyendo utilidades ausentes en `css/tailwind.css` precompilado.
- **Cápsula destacada del `-15%` de lanzamiento (`.hero-discount-callout`):** escalada de `13px` plano a `16px → 20.5px` con insignia roja de alto contraste `● -15%` (`5.35:1` WCAG AA) y cuerpo blanco (`19.19:1` WCAG AAA), sincronizada mediante la clave `t_hero_discount` en los 10 idiomas (`es`, `ca`, `en`, `it`, `de`, `ru`, `ja`, `uk`, `zh-CN`, `ar`).
- **3 pilares comerciales en rejilla horizontal real (`.hero-specs-grid`):** maquetación CSS nativa de 3 tarjetas (`.hero-spec-card`, `max-width: 1180px`) en tablet/escritorio con titulares `100%` · `BROADCAST` · `24H` escalados a `33.6px → 47.2px` (`4.82:1` AA) y subtítulos `.spec-label` en `16px → 18.9px` (`18.50:1` AAA).
- **Unificación trilingüe del Hero (`ES` / `CA` / `EN`):** alineado el contenedor editorial de `1440px`, el centrado tipográfico del subtítulo principal y el contraste `text-white/70` del encabezado de trayectoria en `index.html`, `ca/index.html` y `en/index.html`.

---

## [v2.6.1] — 2026-12-15

### Refuerzo de posicionamiento Google SEO, enlazado interno y Video Sitemap
- **Grafo de entidad y catálogo estructurado (`LocalBusiness` / `Person`):** actualizado `logo` oficial `512×512`, ampliado `sameAs` (Google Business Profile, Blogger, Spotify, SoundCloud) en `index.html`, `ca/index.html`, `en/index.html` y perfiles, y enriquecido `hasOfferCatalog` con las 15 URLs comerciales.
- **Distribución de autoridad interna (PageRank):** añadida la 3.ª columna del pie de página (`Servicios en Barcelona` / `Serveis a Barcelona` / `Services in Barcelona`) en las 3 portadas y en las landings prioritarias, elevando el enlazado interno entrante de las 15 landings comerciales.
- **Optimización SEO de `/videos/` (10 páginas) y `sitemap.xml`:** nuevos `<title>` (55–60 caracteres), `<meta description>` (151–159 caracteres), `VideoObject` con `encodingFormat: "video/mp4"`, enlaces cruzados hacia servicios y sincronización completa de `<video:title>` / `<video:description>` en `sitemap.xml`.
- **Refuerzo E-E-A-T y CTR en landings de alta impresión:** potenciadas `video-corporativo-barcelona.html` (1.186 impresiones GSC) y `eventos-sonido-iluminacion-barcelona.html` (411 impresiones GSC), y ajustada la meta description de `partner-agencias-barcelona.html` (154 caracteres, sin truncamiento en SERP).

---

## [v2.6.0] — 2026-12-15

### Movimiento orgánico GPU, vídeos CFR y Accesibilidad 100/100 (`d0294e3`)
- **Iconos rojos de servicios (`.icon-float-glow`):** añadida animación orgánica GPU escalonada (`service-icon-breathe`, `0s` a `2.7s`) y retirado el bloqueo heredado `opacity: 1 !important` en `@media (prefers-reduced-motion: reduce)` para garantizar intermitencia luminosa perceptible (`icon-signal-pulse`) incluso con *Reducir movimiento* activo.
- **Imagotipos Ecosistema IA (`Studio Pro Suite`, `Cine Station Pro`, `Brand Music Curator`):** animación CSS pura escalonada (`eco-imagotype-float`) en `index.html`, `ca/index.html`, `en/index.html`, `perfil.html`, `ca/perfil.html` y `en/perfil.html`.
- **Vídeos hardware-friendly sin *drops*:**
  - Recodificado `assets/proxy/presentacion_720_revenges.mp4` a **H.264 Main L3.1, `ref=2`, `bframes=2`, `keyint=48`, 24 fps CFR, AAC 160k, `+faststart`** (`9.18 MB`).
  - Normalizado `assets/american_job.mp4` de `29.361 fps` VFR a **H.264 Main L3.0, 30 fps CFR, `ref=2`, `+faststart`** (`376 KB`).
  - Retirado `src` redundante del `<video id="hero-spot">` en `ca/index.html` y `en/index.html`.
- **Agilidad y contención:** `contain: layout style` en secciones bajo el pliegue, pausa automática fuera de pantalla para `.cine-marquee`, optimización del observador de `#showcase` y retirada de `will-change` superfluo en `.glass-panel` de las páginas de perfil.
- **Accesibilidad (100/100) y cero CLS:** `aria-label` en enlaces sociales de cabecera, `skip-link` y `main-content` en CA/EN y perfiles, contraste WCAG AA (`text-white/70` y `#ff4d4d` en paneles oscuros), `width`/`height` reales en imágenes y `preload` de `anton-400.woff2` / `hanken-variable.woff2` en perfiles y landing B2B.
- **Verificación en producción:** Lighthouse **100 / 100 / 100 / 100** en escritorio (`/` y `/ca/`), **92 / 100 / 100 / 100** en móvil 4G *throttled*, `CLS 0`, `15/15` concurrentes `200 OK` (media `120.5 ms`).

---

## [v2.5.0] — 2026-12-14

### Vídeo hero limpio, fluidez 60 FPS GPU y reequilibrio de Currículum (`7d55644`, `1a46359`)
- Retirada la insignia `SHOWREEL · HD 1080P` del vídeo principal de portada.
- Recodificado `assets/proxy/presentacion_revenges.mp4` (1080p) a **H.264 Main L4.0, `ref=2`, `bframes=2`, `keyint=48`, AAC 192k, `+faststart`** (`16.1 MB`).
- Selector adaptativo ampliado para servir `720p` en pantallas `<= 1366 px` o equipos `<= 4` hilos, más pausa automática fuera de pantalla.
- Eliminados cuellos de botella GPU (`filter: blur(...)` en orbes fijos, `feTurbulence`, `backdrop-filter` masivo, capa fantasma `.marquee-track--back`, bucle duplicado `matrixEngine` con `ctx.shadowBlur`).
- Corregido el salto de bucle de las marquesinas (`padding-right: 2rem`).
- Reequilibrada la maquetación de `perfil.html`, `ca/perfil.html` y `en/perfil.html` (grid simétrico 2 columnas + tarjeta base a ancho completo + fila 3 columnas de acreditaciones + barra B2B + footer compacto) y actualizados titulares a **«Currículum & Trayectoria»** / **«Currículum & Trajectòria»** / **«Career & Track Record»**.

---

## [v2.4.0] — 2026-12-14

### Salto de Performance, escalera 3 niveles y Landing B2B Agencias (`7abbdba`, `02d918d`)
- Creada la landing comercial **`partner-agencias-barcelona.html`** (`Service` + `BreadcrumbList` + `FAQPage` JSON-LD), integrada en `sitemap.xml`, `llms.txt` y enlazada desde portadas y perfiles.
- Generado póster hero `1920×1080` WebP (`assets/presentacion_poster.webp`, `125 KB`) con `fetchpriority="high"`.
- Optimizado `js/i18n.js` para omitir reescrituras DOM redundantes en carga inicial cuando el HTML estático coincide con el idioma activo.
- Añadida franja editorial de trayectoria y créditos profesionales en portada, barra de progreso GPU `2px` en vídeo hero y micro-línea CRO (`-15% · <24h`).
- Etiqueta de seguridad previa creada: `backup/pre-upgrade-2026-12-14` (`c0da0d1`).

---

## [v2.3.0] — 2026-12-14

### SEO técnico, Video Sitemap, Search Console y E-E-A-T (`ea1b761`, `c0da0d1`)
- Unificados `336` enlaces internos no canónicos (`index.html` y enlaces cruzados de idioma) en `31` archivos HTML y añadido `favicon.ico` en raíz.
- Creadas redirecciones limpias para URLs históricas (`/contacto/` → `/#presupuesto`, `/servicios.html` → `/#servicios`).
- Actualizado `sitemap.xml` con etiquetas oficiales `<video:video>` para las 9 páginas `/videos/*.html`, validado en Google Search Console (`31` páginas + `9` vídeos).
- Traducido `FAQPage` JSON-LD en `ca/index.html` y `en/index.html` y optimizados metadatos CTR en 4 landings clave.
- Incorporada trayectoria profesional 1984–2026, acreditación FPCAT Nivel 3 (14 UC) y certificaciones IA 2026 en `perfil.html`, `ca/perfil.html` y `en/perfil.html`.
