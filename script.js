(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let animationsPaused = prefersReduced;

  // Datos de modales (100 % reales y anonimizados)
  const MODAL_ITEMS = {
    "proj-finops": {
      eyebrow: "Prototipo · PoC v1.0 (no en producción)",
      title: "Auditor FinOps de Google Cloud (GCP) con IA",
      html: `
        <p>Prototipo nacido de una idea propia en SoftwareOne para automatizar la detección de desperdicio en entornos GCP y traducirlo a un informe ejecutivo claro. <strong>Actualmente es una PoC funcional sobre datos sintéticos, no está desplegada en producción.</strong></p>
        <p><strong>Decisiones clave de arquitectura:</strong></p>
        <ul>
          <li><strong>Privacidad 100 %:</strong> Probada exclusivamente con un dataset sintético reproducible (23 recursos en <code>pro</code>/<code>pre</code>/<code>dev</code>, incluyendo 8 controles sanos para verificar 0 falsos positivos).</li>
          <li><strong>Cálculo determinista en Python:</strong> 6 reglas FinOps, ahorros en <code>€/mes</code> y <code>€/año</code> y comandos <code>gcloud</code> salen de Python + contratos <code>Pydantic v2</code>. El LLM nunca inventa importes.</li>
          <li><strong>IA desacoplada con grounding:</strong> El adaptador Gemini / Vertex AI solo recibe un JSON resumen ya auditado (~6 KB) para redactar la narrativa ejecutiva. Una función <code>verify_grounding</code> valida cada cifra frente a Python con fallback 100 % offline.</li>
          <li><strong>No destructiva por diseño:</strong> No borra nada en caliente; genera evidencia, comando validado y pista Terraform para aplicar vía PR y ventana de cambio.</li>
        </ul>
        <p><strong>Stack:</strong> Python 3.12, FastAPI, Pydantic v2, <code>pytest</code> (22 tests en verde), HTML/CSS/JS autocontenido, <code>Dockerfile</code> <em>no-root</em> listo para Cloud Run (<code>min-instances=0</code>), CI en GitHub Actions y ADRs.</p>
        <p><strong>Resultado en demo sintética (~18.500 €/mes simulados):</strong> 15 hallazgos, ahorro potencial del 13,44 % (~2.486 €/mes · ~29.834 €/año) y 10 <em>quick wins</em> de bajo riesgo.</p>
      `
    },
    "proj-fast": {
      eyebrow: "IaC · Trabajo en equipo",
      title: "Despliegue de Landing Zone GCP con Fabric FAST",
      html: `
        <p>Participación guiada dentro del equipo Cloud de SoftwareOne en el despliegue de <strong>1 Landing Zone GCP</strong> en un entorno <em>enterprise</em> regulado utilizando Terraform y <strong>Cloud Foundation Fabric FAST</strong>.</p>
        <ul>
          <li>Estructura multi-proyecto segregada (<em>Hub &amp; Spoke</em>, Shared VPC y Project Factory).</li>
          <li>Aprendizaje práctico de revisión de planes, gestión de estado y cambios versionados en equipo.</li>
        </ul>
      `
    },
    "proj-ad": {
      eyebrow: "Sistemas · Ford Deysa (2023–2025)",
      title: "Hardening de Active Directory y migración Zero Trust",
      html: `
        <p>Iniciativas de seguridad y automatización ejecutadas como responsable de soporte y administración de sistemas IT antes de dar el salto a Google Cloud.</p>
        <ul>
          <li>Automatización con <strong>PowerShell</strong> para identificar y eliminar más de 200 cuentas inactivas y refuerzo de directivas con GPOs.</li>
          <li>Rediseño de permisos (ACLs) bajo enfoque Zero Trust, documentación y copia de seguridad de 100 GB de datos críticos compartidos.</li>
          <li>Modernización de la intranet corporativa de HTML heredado a código limpio y scripts de inventario/backups.</li>
        </ul>
      `
    },
    "note-finops": {
      eyebrow: "Nota técnica · FinOps & IA aplicada",
      title: "Por qué no pasarle un CSV de costes cloud a un LLM y rezar",
      html: `
        <p>Cuando empecé a construir la PoC del <strong>Auditor FinOps de GCP con IA</strong> (un prototipo personal que todavía no está en producción), mi primera regla de arquitectura fue justo la contraria a lo habitual: <strong>el LLM no toca ni un dato crudo ni calcula un solo euro.</strong></p>
        <ol>
          <li><strong>Cálculo 100 % determinista en Python + Pydantic v2:</strong> 6 reglas FinOps auditan el inventario sintético, calculan el ahorro exacto en <code>€/mes</code> y <code>€/año</code> y generan comandos <code>gcloud</code> validados + pista Terraform. Validado con controles sanos para garantizar 0 falsos positivos y 22 tests en verde.</li>
          <li><strong>La IA solo redacta, nunca inventa:</strong> Gemini / Vertex AI recibe únicamente un JSON resumen ya auditado (~6 KB). Una verificación automática comprueba que cada cifra redactada coincide al céntimo con Python; si no, hace <em>fallback</em> a modo 100 % offline.</li>
          <li><strong>Privacidad y seguridad por diseño:</strong> Datos 100 % sintéticos, contenedor ligero <em>no-root</em> listo para Cloud Run (<code>min-instances=0</code>) y enfoque no destructivo: genera la evidencia y el fix para aplicarlo vía PR.</li>
        </ol>
        <p><strong>Conclusión tras probar la PoC:</strong> la IA generativa brilla al traducir hallazgos técnicos a decisiones ejecutivas en segundos, pero la fiabilidad en Cloud y FinOps sigue dependiendo de código determinista, contratos estrictos y criterio humano.</p>
      `
    }
  };

  // Scroll-spy para cabecera y rail lateral
  const sections = [...document.querySelectorAll("section[id], footer[id]")];
  const railLinks = [...document.querySelectorAll(".rail-link")];
  const topLinks = [...document.querySelectorAll(".top-nav a")];

  const setActive = (id) => {
    railLinks.forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("href") === `#${id}`);
    });
    topLinks.forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("href") === `#${id}`);
    });
  };

  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { threshold: [0.25, 0.5], rootMargin: "-18% 0px -35% 0px" }
  );

  sections.forEach((s) => spy.observe(s));

  // Pausar insignias / animaciones globales
  const badgeBtn = document.getElementById("toggle-badges");
  const marqueeWrap = document.getElementById("badges-marquee");
  if (badgeBtn && marqueeWrap) {
    badgeBtn.addEventListener("click", () => {
      const paused = marqueeWrap.classList.toggle("paused");
      badgeBtn.textContent = paused ? "Reanudar insignias" : "Pausar insignias";
      badgeBtn.setAttribute("aria-pressed", String(paused));
    });
  }

  const pauseAllBtn = document.getElementById("toggle-animations");
  const syncPauseUI = () => {
    document.body.classList.toggle("is-paused", animationsPaused);
    if (pauseAllBtn) {
      pauseAllBtn.textContent = animationsPaused ? "Reanudar animaciones" : "Pausar animaciones";
      pauseAllBtn.setAttribute("aria-pressed", String(animationsPaused));
    }
  };
  syncPauseUI();
  if (pauseAllBtn) {
    pauseAllBtn.addEventListener("click", () => {
      animationsPaused = !animationsPaused;
      syncPauseUI();
    });
  }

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
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && backdrop.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Canvas de estrellas sutil en el hero
  const canvas = document.getElementById("star-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const colors = ["#57caff", "#a8c0db", "#5cdb6d", "#ffd427", "#ffffff"];
    let stars = [];
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
      const count = Math.min(72, Math.floor((width * height) / 14000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        vy: Math.random() * 0.14 + 0.04,
        alpha: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (!animationsPaused) {
          s.y -= s.vy;
          if (s.y < -4) s.y = height + 4;
        }
        const twinkle = animationsPaused ? s.alpha : s.alpha * (0.65 + 0.35 * Math.sin(t * 0.0012 + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }
})();
