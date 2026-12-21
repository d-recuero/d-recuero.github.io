(() => {
  const MODAL_ITEMS = {
    "proj-finops": {
      eyebrow: "Prototipo · PoC v1.0 (no en producción)",
      title: "Auditor FinOps de Google Cloud con IA",
      html: `
        <p>Prototipo de iniciativa propia desarrollado en SoftwareOne para evaluar la combinación de reglas FinOps deterministas con modelos de lenguaje. <strong>Es una prueba funcional ejecutada sobre datos sintéticos y aún no está desplegada en producción.</strong></p>
        <p><strong>Decisiones clave de arquitectura:</strong></p>
        <ul>
          <li><strong>Cálculo determinista en Python:</strong> 6 reglas (discos huérfanos, IPs sin asignar, snapshots antiguos, VMs infrautilizadas, buckets sin <em>lifecycle</em> y Cloud SQL sobredimensionado o con HA en entornos no productivos) calculan los importes con contratos <code>Pydantic v2</code>.</li>
          <li><strong>IA limitada a la narrativa:</strong> Gemini / Vertex AI recibe únicamente un JSON resumen ya auditado (~6 KB) para redactar el informe ejecutivo. La función <code>verify_grounding</code> valida cada cifra frente a Python; ante cualquier discrepancia o ausencia de API key, activa un modo offline.</li>
          <li><strong>Diseño no destructivo:</strong> No elimina recursos automáticamente. Genera evidencia auditable, comando <code>gcloud</code> validado y referencia Terraform para aplicarlo mediante PR y ventana de cambio.</li>
        </ul>
        <p><strong>Validación (dataset sintético):</strong> 23 recursos (~18.500 €/mes simulados) con 8 controles sanos para comprobar 0 falsos positivos → 15 hallazgos y ~13,44 % de ahorro teórico. <strong>22 tests en verde</strong> con <code>pytest</code>, CI en GitHub Actions y <code>Dockerfile</code> <em>no-root</em> listo para Cloud Run.</p>
      `
    },
    "proj-infracost": {
      eyebrow: "Lab público · GitHub + CI en vivo",
      title: "Shift-Left FinOps en Google Cloud (Terraform + Infracost)",
      html: `
        <p>Repositorio público diseñado como <strong>complemento preventivo</strong> del Auditor FinOps: en lugar de detectar desperdicio una vez desplegado, valida guardrails y estima el impacto económico mensual en euros dentro de la propia Pull Request antes de aprobar el <code>merge</code>.</p>
        <p><strong>Arquitectura del flujo (coste 0 €, sin credenciales reales ni <code>apply</code>):</strong></p>
        <ul>
          <li><strong>Stack Google Cloud modelado (4 recursos):</strong> Compute Engine VM (<code>e2-medium</code>), Persistent Disk SSD adicional (100 GB), Cloud SQL PostgreSQL 16 (<code>ZONAL</code>) y bucket Cloud Storage en <code>europe-southwest1</code>.</li>
          <li><strong>Guardrails automáticos con <code>terraform test</code> (<code>mock_provider</code>):</strong> verifica prevención de acceso público y UBLA en GCS, política de <em>lifecycle</em> a <code>NEARLINE</code> (90 días), VM sin IP externa y un <code>lifecycle.precondition</code> (validado con test negativo <code>expect_failures</code>) que bloquea Cloud SQL <code>REGIONAL</code> fuera de <code>pro</code>.</li>
          <li><strong>Infracost en GitHub Actions:</strong> compara la rama de la PR frente a <code>main</code> y publica automáticamente la tabla de diferencial mensual en EUR.</li>
        </ul>
        <p><strong>Demo verificable en vivo (PR #1):</strong> escalar <code>vm_machine_type</code> de <code>e2-medium</code> a <code>n2-standard-4</code> dispara ambos checks en verde y un comentario automático de <strong>+98 €/mes (+86 %, de 114 € a 212 €/mes)</strong>.</p>
        <div class="modal-actions">
          <a class="btn btn-primary" href="guia-infracost.html">Abrir guía paso a paso →</a>
          <a class="btn btn-ghost" href="https://github.com/d-recuero/tf-gcp-infracost-lab/pull/1" target="_blank" rel="noopener noreferrer">Ver PR #1 en vivo ↗</a>
          <a class="btn btn-ghost" href="https://github.com/d-recuero/tf-gcp-infracost-lab" target="_blank" rel="noopener noreferrer">Abrir repositorio ↗</a>
        </div>
      `
    },
    "proj-fast": {
      eyebrow: "Infraestructura como Código · En equipo",
      title: "Landing Zone en Google Cloud con Terraform (Fabric FAST)",
      html: `
        <p>Participación guiada junto al equipo Cloud de SoftwareOne en el despliegue de <strong>1 Landing Zone de Google Cloud</strong> en un entorno regulado utilizando Terraform y <strong>Cloud Foundation Fabric FAST</strong>.</p>
        <ul>
          <li>Arquitectura multi-proyecto segregada por entornos (<em>Hub &amp; Spoke</em>, Shared VPC y Project Factory).</li>
          <li>Revisión práctica de <code>plan</code>, gestión del estado de Terraform y cambios versionados en equipo.</li>
        </ul>
        <p>Supuso mi primera experiencia completa con esta estructura modular, consolidando buenas prácticas de gobierno y despliegue en Google Cloud.</p>
      `
    },
    "proj-ad": {
      eyebrow: "Sistemas · Ford Deysa (2023–2025)",
      title: "Hardening de Active Directory y enfoque Zero Trust",
      html: `
        <p>Principales iniciativas de seguridad y automatización ejecutadas como responsable de soporte y administración de sistemas IT antes de especializarme en Cloud:</p>
        <ul>
          <li><strong>Depuración de Active Directory con PowerShell:</strong> automatización de la detección y baja de más de 200 cuentas inactivas y refuerzo de directivas mediante GPOs.</li>
          <li><strong>Control de acceso y respaldo:</strong> rediseño de ACLs bajo enfoque Zero Trust, documentación de permisos y copia de seguridad de 100 GB de datos compartidos críticos.</li>
          <li><strong>Mantenimiento interno:</strong> modernización de la intranet heredada en HTML y scripts de inventario y backups.</li>
        </ul>
      `
    },
    "note-finops": {
      eyebrow: "Nota #01 · FinOps e IA aplicada",
      title: "Separando cálculo determinista e IA generativa en FinOps",
      html: `
        <p>Al plantear el prototipo del Auditor FinOps, la premisa de diseño fue evitar que un modelo de lenguaje analizara datos de facturación en bruto o realizara cálculos financieros directamente, reduciendo el riesgo de alucinaciones en métricas críticas.</p>
        <p>La arquitectura quedó dividida en tres capas:</p>
        <ol>
          <li><strong>Lógica determinista (Python + Pydantic v2):</strong> ejecuta las 6 reglas de optimización, calcula el ahorro exacto en <code>€/mes</code> y <code>€/año</code> y genera los comandos <code>gcloud</code> correspondientes.</li>
          <li><strong>Capa generativa acotada:</strong> Gemini / Vertex AI recibe únicamente un JSON resumen de ~6 KB ya procesado para redactar una narrativa clara orientada a perfiles técnicos y de gestión.</li>
          <li><strong>Verificación automática (<code>verify_grounding</code>):</strong> contrasta las cifras del texto generado con los valores calculados en Python. Si detecta cualquier desviación, descarta la salida del modelo y muestra el informe determinista offline.</li>
        </ol>
        <p>En entornos de costes e infraestructura, los LLM aportan valor al acelerar la síntesis ejecutiva, siempre que la exactitud y las decisiones operativas recaigan sobre código determinista y validación humana.</p>
      `
    }
  };

  // Barra superior de progreso de lectura
  const progressBar = document.getElementById("read-progress");
  const updateProgress = () => {
    if (!progressBar) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Scroll-spy sutil en cabecera
  const navLinks = [...document.querySelectorAll('.top-nav a[href^="#"]')];
  const sections = [...document.querySelectorAll("section[id]")];
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = visible.target.id;
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
      });
    },
    { threshold: [0.25, 0.55], rootMargin: "-20% 0px -35% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // Revelado sutil de bloques al hacer scroll
  const reveals = document.querySelectorAll(".reveal");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // Filtros de proyectos
  const filterBtns = [...document.querySelectorAll(".filter-btn")];
  const workCards = [...document.querySelectorAll(".work-card")];
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.kind === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Modal accesible
  const backdrop = document.getElementById("detail-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  let lastTrigger = null;

  const openModal = (key, trigger) => {
    const item = MODAL_ITEMS[key];
    if (!item || !backdrop) return;
    lastTrigger = trigger || null;
    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = item.html;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.modal, btn));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  // Escape cierra modal; teclas 1-4 saltan de sección
  const sectionMap = { "1": "trabajo", "2": "recorrido", "3": "certificaciones", "4": "nota" };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && backdrop.classList.contains("is-open")) {
      closeModal();
      return;
    }
    if (backdrop && backdrop.classList.contains("is-open")) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
    const targetId = sectionMap[e.key];
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Copiar enlace de la web en el footer
  const copyBtn = document.getElementById("copy-url");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = "https://d-recuero.github.io/";
      try {
        await navigator.clipboard.writeText(url);
        copyBtn.textContent = "Enlace copiado ✓";
      } catch {
        copyBtn.textContent = url;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copiar enlace";
      }, 2200);
    });
  }
})();
