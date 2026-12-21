# David Recuero — Web personal (`d-recuero.github.io`)

Sitio estático minimalista (HTML + CSS + JS vanilla, **0 dependencias de build**) para mostrar certificaciones, hitos reales, prototipos y notas técnicas sin el ruido de un feed social.

Inspirado en la estética de líneas de metro y jerarquía Google Cloud de `florian-chrometz.com` (superficies alternas navy/paper, rail lateral de estaciones, diagrama `ORG → FOLDER → PROJECT`, marquee de credenciales y sitemap vertical).

## Qué contiene (100 % real y anonimizado)

- **01 · Día a día:** perfil en SoftwareOne (GCP), stack principal, cifras reales y certificaciones (`ACE`, `AZ-900`, `Google Cybersecurity`) + enlaces a Credly, LinkedIn y GitHub.
- **02 · Proyectos y prototipos:** PoC **Auditor FinOps GCP con IA** *(etiquetada explícitamente como prototipo sobre datos sintéticos, no en producción)*, despliegue en equipo de 1 Landing Zone con Fabric FAST y Hardening AD / Zero Trust en Ford Deysa.
- **03 · Hitos:** línea temporal resumida desde 2023 (con base previa 2017–2023 condensada).
- **04 · Notas:** nota técnica sobre la arquitectura anti-alucinaciones del prototipo FinOps.

## Cómo actualizarla

- **Textos y tarjetas:** `index.html` y objeto `MODAL_ITEMS` en `script.js`.
- **Foto opcional en el Hero:** sustituye el `<svg>` dentro de `.orbit-frame` en `index.html` por un `<img src="avatar.jpg" ... />`.
- **Regla de privacidad:** nunca añadir nombres de clientes, compañeros, proyectos internos ni IDs reales de GCP.
