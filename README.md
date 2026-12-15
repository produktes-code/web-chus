# CHUS BZN — Sitio web oficial (`chusbzn.com`)

Sitio web corporativo, portfolio interactivo y plataforma SEO/audiovisual de **CHUS BZN (Jesús Ferrer García)** — Productora Audiovisual, Sonido Broadcast e Integración de IA Generativa en Barcelona (+33 años de trayectoria en cine, televisión nacional, publicidad y tecnología).

- **Producción:** [https://chusbzn.com/](https://chusbzn.com/) (GitHub Pages · HTTPS forzado · Apex domain)
- **Repositorio oficial:** [https://github.com/produktes-code/web-chus](https://github.com/produktes-code/web-chus)
- **Rama de producción:** `main` · **Etiqueta de respaldo previo al upgrade:** `backup/pre-upgrade-2026-12-14`
- **Contacto comercial:** `info@chusbzn.com` (respuesta garantizada `< 24 h`, 24/365)

---

## Métricas auditadas en producción (diciembre 2026)

Verificadas directamente contra `https://chusbzn.com/` (GitHub Pages CDN):

| Página (producción) | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` (ES · escritorio) | **100** | **100** | **100** | **100** | 0.5 s | 30 ms | **0** |
| `/` (ES · móvil 4G *throttled*) | **92** | **100** | **100** | **100** | 2.1 s | 290 ms | **0** |
| `/ca/` (CA · escritorio) | **100** | **100** | **100** | **100** | 0.4 s | 60 ms | **0.004** |
| `/perfil.html` (escritorio) | **97** | 96 | **100** | **100** | 0.3 s | **0 ms** | 0.096 |

- **Integridad técnica:** `38` HTML locales · `0` enlaces rotos · `0` enlaces no canónicos (`index.html`) · `86/86` bloques JSON-LD válidos · `31` URLs + `9` `<video:video>` en `sitemap.xml`.
- **Concurrencia y latencia (15 peticiones simultáneas a `/`):** `15/15 HTTP 200 OK` · media `120.5 ms` · p95 `244.9 ms`.
- **Streaming de vídeo:** `HTTP 206 Partial Content` (Range bytes) activo en todos los MP4 con átomo `moov` al inicio (`+faststart`).

---

## Arquitectura del sitio (31 URLs indexables)

| Ruta / Archivo | Descripción |
| --- | --- |
| `index.html`, `ca/index.html`, `en/index.html` | Portadas trilingües estáticas (ES, CA, EN) + motor i18n para 10 idiomas (`es ca en it de ru ja uk zh-CN ar`) |
| `perfil.html`, `ca/perfil.html`, `en/perfil.html` | **Currículum & Trayectoria (1984–2026)**, acreditación FPCAT Nivel 3 (14 UC), certificaciones IA 2026, entidades SGAE/AISGE/AIE/AEDYP y ecosistema propio |
| `partner-agencias-barcelona.html` | Landing B2B específica para agencias de comunicación, marketing digital, diseño web y cartelería en Barcelona |
| `*-barcelona.html` / `implantacion-ia-pymes.html` / `formacion-consultoria-audiovisual.html` | 12 landings SEO especializadas por vertical (vídeo corporativo, spots, streaming/directos, podcast, sonido, postproducción IA, implantación IA, webs/SEO, videoclips, eventos, DJ sessions, mastering/formatos) |
| `videos/` y `videos/*.html` (9 páginas) | Hub audiovisual y 9 páginas dedicadas de visualización (`showreel`, `american-job`, `barcelona-clown`, `bronx-1980`, `cocacola`, `code-black`, `doritos`, `killa`, `veneno`) con marcado `VideoObject` y entrada en Video Sitemap |
| `blog.html` y `post.html` | Blog integrado vía feed público JSONP de Blogger (`chusbzn.blogspot.com`, sin API key) + sistema de comentarios en `localStorage` |
| `privacidad.html` | Política de privacidad, cookies y consentimiento (`js/consent-ga.js`) |
| `contacto/index.html` y `servicios.html` | Redirecciones limpias (`noindex, follow` + `canonical`) para preservar URLs históricas detectadas en Search Console |
| `sitemap.xml`, `robots.txt`, `llms.txt`, `favicon.ico` | Sitemap unificado con extensión Google Video (`31` URLs + `9` vídeos), directivas de rastreo, ficha estructurada para LLMs y favicon en raíz |
| `js/translations.js`, `js/translations/<lang>.js`, `js/i18n.js` | Cargador i18n ligero (solo descarga el idioma activo + fallback `es`) con salto de reescritura DOM redundante en carga inicial |
| `css/tailwind.css`, `css/fonts.css`, `css/mobile-nav.css` | Tailwind v3.4.10 precompilado estáticamente, fuentes autoalojadas (`Anton`, `Hanken Grotesk`, `JetBrains Mono` en WOFF2) y navegación móvil |
| `srv.mjs`, `CNAME`, `.nojekyll` | Servidor local de pruebas (gzip + HTTP Range/206 + `304`), dominio personalizado y desactivación de Jekyll en GitHub Pages |

> **Nota técnica importante sobre CSS:** `css/tailwind.css` está precompilado de forma estática (no hay paso de build en GitHub Pages). Antes de añadir clases nuevas de utilidad Tailwind (p. ej. `gap-*`, `text-white/*` o `scroll-mt-*`), comprobar siempre si existen en `css/tailwind.css` o declararlas en CSS explícito.

---

## Escalera adaptativa de vídeo (3 niveles CFR · cero *drops*)

El vídeo principal de portada (`#hero-spot`) arranca en diferido tras `load` + `requestIdleCallback` mostrando de inmediato el póster `1920×1080` WebP (`assets/presentacion_poster.webp`, `fetchpriority="high"`), y selecciona automáticamente el nivel óptimo según red, resolución y núcleos de CPU:

| Nivel | Archivo | Perfil H.264 / Audio | Peso | Cuándo se sirve |
| --- | --- | --- | ---: | --- |
| **1080p Master** | `assets/proxy/presentacion_revenges.mp4` | `1920×1080` · Main L4.0 · `ref=2`, `bframes=2`, `keyint=48` (24 fps CFR) · AAC 192k · `+faststart` | 16.1 MB | Escritorio `> 1366 px` y `> 4` hilos |
| **720p Retina / Laptop** | `assets/proxy/presentacion_720_revenges.mp4` | `1280×720` · Main L3.1 · `ref=2`, `bframes=2`, `keyint=48` (24 fps CFR) · AAC 160k · `+faststart` | 9.2 MB | Portátiles `<= 1366 px`, equipos `<= 4` hilos y móviles |
| **540p Red lenta** | `assets/proxy/presentacion_540_revenges.mp4` | `960×540` · High L3.1 · 24 fps CFR · AAC 128k · `+faststart` | 4.5 MB | `saveData` o redes `2g`/`3g` |

- **Pausa automática fuera de pantalla:** `IntersectionObserver` pausa `#hero-spot` y el resto de vídeos cuando salen del viewport o al pasar la pestaña a segundo plano (`visibilitychange`).
- **Showcase (8 producciones generativas):** solo se reproduce el *preview* más centrado (`MAX_ACTIVE = 1`, `preload="none"` inicial) con atajo de `getBoundingClientRect()` fuera de `#showcase`. Todos los *previews* (`assets/*.mp4`) usan cadencia constante CFR (`24` o `30 fps`, `+faststart`), incluido `assets/american_job.mp4` normalizado a `30 fps CFR Main L3.0`.

---

## Movimiento orgánico 60 FPS GPU y Accesibilidad (WCAG AA)

Todas las animaciones continuas operan exclusivamente sobre propiedades compuestas en GPU (`transform` y `opacity`), sin *reflow* ni *repaint* por fotograma:

- **7 iconos rojos de servicios (`.icon-float-glow`):** halo rojo fijo (`drop-shadow` estático, nunca animado) + flotación e intermitencia luminosa escalonada (`service-icon-breathe`, `0s` a `2.7s`).
- **3 imagotipos del ecosistema IA (`Studio Pro Suite`, `Cine Station Pro`, `Brand Music Curator`):** flotación orgánica escalonada (`eco-imagotype-float`) en portadas y páginas de perfil.
- **Marquesinas (`.marquee-container` y `.cine-marquee`):** bucle continuo sin salto (`padding-right: 2rem`), `contain: layout paint style` y pausa automática fuera de pantalla.
- **Matrix Rain (`js/i18n.js`):** motor único sobre `requestAnimationFrame` (`alpha: false`), sin `ctx.shadowBlur` y con `cancelAnimationFrame` automático fuera de pantalla.
- **Compatibilidad con `prefers-reduced-motion: reduce`:** elimina desplazamientos espaciales molestos manteniendo una intermitencia luminosa suave y perceptible (`icon-signal-pulse` / `eco-soft-pulse`) en los iconos de servicio, imagotipos IA y enlaces «Ver servicio».
- **Accesibilidad 100/100:** `skip-link` al contenido principal, `:focus-visible` de alto contraste, `aria-label` completos en todos los enlaces de icono y controles, jerarquía `h1–h3` limpia, contraste WCAG AA y `width`/`height` explícitos en imágenes (`CLS 0`).

---

## SEO técnico, datos estructurados y cumplimiento

- **Canónicas y `hreflang`:** todas las rutas internas usan URLs canónicas limpias (cero referencias a `index.html`), con `hreflang` recíproco `es`, `ca`, `en` y `x-default`.
- **JSON-LD (`86` bloques válidos):** `LocalBusiness` / `Organization`, `WebSite`, `Service`, `FAQPage` localizado (ES/CA/EN), `ProfilePage`, `BreadcrumbList`, `ItemList` y `VideoObject`.
- **Video Sitemap:** `sitemap.xml` validado en Google Search Console con `31` páginas y `9` vídeos declarados.
- **Formulario de presupuesto (`#presupuesto`):** envío AJAX a `FormSubmit.co` (`info@chusbzn.com`) con honeypot `_honey` y mensajes de estado localizados.
- **Privacidad y seguridad:** `Content-Security-Policy`, `Referrer-Policy: strict-origin-when-cross-origin`, consentimiento de analítica (`js/consent-ga.js`) y cumplimiento EU AI Act / SGAE / AISGE / AIE / AEDYP.

---

## Desarrollo local y despliegue

Para probar localmente con soporte real de streaming de vídeo (`HTTP 206 Partial Content`) y compresión gzip:

```bash
node srv.mjs 8081
# Abrir http://localhost:8081/
```

### Publicación en GitHub Pages

1. Verificar sintaxis JS (`node --check js/i18n.js js/translations.js js/consent-ga.js`), enlaces locales, JSON-LD y ausencia de archivos temporales.
2. Hacer `commit` y `push` a `origin/main` (GitHub Pages compila y publica automáticamente en `https://chusbzn.com/` en ~30–60 segundos).
3. Validar en producción: `HTTP 200` en rutas principales, `HTTP 206` en MP4 y auditoría Lighthouse.

### Restauración rápida (rollback)

En caso de necesitar volver al estado anterior al gran rediseño de diciembre 2026:

```bash
git checkout backup/pre-upgrade-2026-12-14
```
