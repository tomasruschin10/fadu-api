# Job Offers Scraping — Pending Decision (2026-04-22)

## 1. Estado actual

- **0 ofertas en DB** — tabla `job_offers` existe pero vacía
- **UI de logos deployada** — mobile card muestra `company_logo_url` si existe, briefcase fallback si no
- **Detail view** muestra logo arriba del título
- **4 scrapers existentes** en codebase, ninguno funcional en producción
- **Cron configurado** — daily 09:00 UTC + weekly viernes 11:00 UTC, corre pero inserta 0

## 2. Scrapers y sus problemas

| Scraper | Source | Problema | Fix posible |
|---|---|---|---|
| **Computrabajo** | manual | DO datacenter IP bloqueada. HTML + selectores funcionan desde IP residencial (tested OK local con 20 ofertas). Cheerio compatible. Extrae logos. | Proxy residencial ($5-20/mes) |
| **Google Jobs** | google_jobs | Google bloquea scraping directo. No hay API pública. | SerpAPI (~$50/mes) o ScraperAPI |
| **LinkedIn** | linkedin | Captcha + login wall. Bloquea agresivamente. | LinkedIn Jobs API (requiere partnership) |
| **ZonaJobs** | zonajobs | SPA (React). Cheerio no puede parsear JS-rendered content. | Playwright/Puppeteer (headless browser) |

### Computrabajo — detalle del test local (2026-04-22)

```
URL: https://ar.computrabajo.com/trabajo-de-pasantia-estudiante-universitario
Response: HTTP 200, 302KB HTML
Offers found: 20
Selector: a[href*='/ofertas-de-trabajo/oferta-de-trabajo-de-']
Titles extractable: ✅
Logos extractable: ✅ (img[src*=logo])
Location filter: passes ("Argentina" matches /argentina/i)
```

Funciona perfecto desde Mac. Desde DO (datacenter IP) devuelve 0 o captcha.

## 3. Bolsas de trabajo UBA (alternativa investigada)

| Facultad | URL | Scrapeable | Ofertas | Logos |
|---|---|---|---|---|
| Sociales | sociales.uba.ar/.../busquedas-de-empleo/ | ✅ WordPress | ~30 | ❌ |
| Agronomía | busquedas.agro.uba.ar | ✅ jQuery | ~3 | ❌ |
| Exactas | exactas.uba.ar/ofertas-de-trabajo/ | ✅ HTML | ~4 | ❌ |
| Ingeniería | bolsadetrabajo.fi.uba.ar | ❌ React SPA | ? | ? |
| FADU | reddeempleo.fadu.uba.ar | ❌ 403 | ? | ? |
| Económicas | mi.econ.uba.ar | ❌ Login-gated | ? | ? |
| Veterinarias | fvet.uba.ar/ofertasLaboralesFcv/ | ❌ Email-gated | ? | ? |
| Derecho, Filo, Farmacia, Psicología | Varios | ⚠️ 0 listings | 0 | — |
| Medicina, Odontología | — | ❌ No portal | 0 | — |

**Total scrapeable: ~37 ofertas sin logos. No escala.**

## 4. Opciones futuras

### A) Proxy residencial ($5-20/mes)
- Servicios: Bright Data, Oxylabs, SmartProxy
- Arregla Computrabajo inmediatamente
- ~50+ ofertas/semana con logos
- Esfuerzo: 30 min código (agregar proxy config a axios)

### B) API paga tipo SerpAPI (~$50/mes)
- Google Jobs API con resultados estructurados + logos
- 100+ ofertas/semana de calidad
- Esfuerzo: 2-3 horas (nuevo scraper contra API REST)

### C) Feature orgánica (empresas/alumnos suben ofertas)
- El endpoint POST /job-offers ya existe
- Dashboard admin ya puede crear ofertas manuales
- Falta: formulario público para que empresas suban directamente
- Esfuerzo: 1-2 días (form público + moderación)

### D) Combinación: A + C
- Proxy para volumen automatizado (Computrabajo)
- Form público para ofertas específicas de facultad
- Mejor balance costo/beneficio

## 5. Recomendación

Definir en reunión de producto. No es problema técnico — los scrapers están escritos y el UI está listo. Es decisión de:
- ¿Invertir $5-50/mes en datos automatizados?
- ¿O construir feature orgánica donde empresas suben ofertas?
- ¿O ambas?

El campo `company_logo_url` ya está en la tabla y el UI ya lo muestra. Cuando haya data, los logos aparecen automáticamente.
