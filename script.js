(() => {
  const MODAL_ITEMS = {
    "proj-finops": {
      eyebrow: "Prototipo · PoC v1.0 (no está en producción)",
      title: "Auditor FinOps de Google Cloud con IA",
      html: `
        <p>Es una idea que saqué adelante por mi cuenta dentro de SoftwareOne para ver hasta dónde tenía sentido mezclar reglas FinOps con un LLM. <strong>Es una prueba funcional con datos sintéticos, todavía no corre en producción.</strong></p>
        <p><strong>Cómo está pensado para no inventarse cifras:</strong></p>
        <ul>
          <li><strong>Cuentas en Python, no en el prompt:</strong> 6 reglas (discos huérfanos, IPs libres, snapshots antiguos, VMs infrautilizadas, buckets sin <em>lifecycle</em> y Cloud SQL sobredimensionado/HA en no-pro) calculan todo con <code>Pydantic v2</code>.</li>
          <li><strong>La IA solo redacta:</strong> Gemini / Vertex AI recibe únicamente un JSON resumen ya auditado (~6 KB) para escribir el informe ejecutivo. Antes de enseñarlo, <code>verify_grounding</code> comprueba que los números cuadran con Python; si falla o no hay API key, cae a un modo offline.</li>
          <li><strong>Cero borrados en caliente:</strong> Como en entornos con Terraform nadie quiere un script borrando cosas solo, devuelve la evidencia, el comando <code>gcloud</code> y la pista Terraform para meterlo por PR.</li>
        </ul>
        <p><strong>Datos de la prueba (100 % inventados):</strong> dataset de 23 recursos (~18.500 €/mes simulados) con 8 controles sanos para asegurar 0 falsos positivos → 15 hallazgos y ~13,44 % de ahorro teórico. <strong>22 tests en verde</strong> con <code>pytest</code>, CI en GitHub Actions y <code>Dockerfile</code> <em>no-root</em> preparado para Cloud Run.</p>
      `
    },
    "proj-fast": {
      eyebrow: "Infraestructura como Código · En equipo",
      title: "Landing Zone en GCP con Terraform (Fabric FAST)",
      html: `
        <p>Participación guiada junto al equipo Cloud de SoftwareOne en el despliegue de <strong>1 Landing Zone de Google Cloud</strong> en un entorno regulado usando Terraform y <strong>Cloud Foundation Fabric FAST</strong>.</p>
        <ul>
          <li>Arquitectura multi-proyecto separada por entornos (<em>Hub &amp; Spoke</em>, Shared VPC y Project Factory).</li>
          <li>Trabajo real de revisión de <code>plan</code>, control del estado de Terraform y cambios versionados en equipo.</li>
        </ul>
        <p>Fue la primera que hice de punta a punta con ayuda del equipo, y donde de verdad pillé el truco a cómo se estructura un entorno GCP serio desde cero.</p>
      `
    },
    "proj-ad": {
      eyebrow: "Sistemas · Ford Deysa (2023–2025)",
      title: "Hardening de Active Directory y limpieza Zero Trust",
      html: `
        <p>Antes de pasarme a Cloud llevé soporte y administración de sistemas IT en Ford Deysa. Dos frentes que sí cambiaron el día a día allí:</p>
        <ul>
          <li><strong>Limpieza de AD con PowerShell:</strong> automaticé la detección y baja de más de 200 cuentas inactivas y reforcé políticas con GPOs.</li>
          <li><strong>Permisos y backup de datos compartidos:</strong> rehíce las ACLs con enfoque Zero Trust, documenté quién accedía a qué y aseguré la copia de 100 GB críticos.</li>
          <li>Aparte, limpié una intranet heredada en HTML antiguo y dejé scripts para backups e inventarios.</li>
        </ul>
      `
    },
    "note-finops": {
      eyebrow: "Nota #01 · FinOps e IA aplicada",
      title: "Por qué no pasarle un CSV de costes cloud a un LLM y rezar",
      html: `
        <p>Cuando empecé la prueba del Auditor FinOps tenía clara una cosa: si le sueltas un CSV de billing a un modelo y le pides que saque ahorros, tarde o temprano te va a colar un número inventado y quedas retratado.</p>
        <p>Así que decidí hacerlo justo al revés:</p>
        <ol>
          <li><strong>Primero Python y contratos estrictos:</strong> el código normal ejecuta las 6 reglas, saca el ahorro exacto en <code>€/mes</code> y <code>€/año</code> y prepara los comandos <code>gcloud</code>. Ahí no entra ningún LLM.</li>
          <li><strong>Después la IA, atada corto:</strong> a Gemini / Vertex AI solo le paso un JSON pequeño (~6 KB) con lo ya calculado para que redacte un resumen entendible para alguien no técnico.</li>
          <li><strong>Verificación automática antes de enseñar nada:</strong> una función <code>verify_grounding</code> cruza las cifras del texto contra las de Python. Si algo no cuadra, se descarta y se muestra el informe determinista offline.</li>
        </ol>
        <p>Al final, para cosas de dinero o infraestructura en producción, la IA viene de lujo para explicar rápido lo que pasa, pero las cuentas y el criterio tienen que salir de código predecible.</p>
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
