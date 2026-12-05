/* ==========================================================================
   Nirvana Desktop — Interactive Controllers & Deterministic Motion Engine
   100% offline, zero external network requests, reduced-motion compliant
   Supports en, pt-BR, and es based on <html lang="...">
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const rawLang = (root.lang || "en").toLowerCase();
  const locale = rawLang.startsWith("pt") ? "pt" : rawLang.startsWith("es") ? "es" : "en";

  const I18N = {
    pt: {
      pauseMotion: "Pausar animações",
      resumeMotion: "Retomar animações",
      wsStatus: {
        conversa: "Conversa leve · nenhuma execução disparada",
        briefing: "Briefing pronto para revisão humana",
        execucoes: "Em execução · aguardando sua decisão",
        entregas: "Concluído · gate aprovado em outputs/"
      },
      simDecisionDone: (choice) =>
        `Decisão registrada (${choice}). Verificação concluída e arquivos prontos em outputs/.`,
      simStep4Done: "Aprovado",
      simStep5Done: "Entregue",
      simWsDone: "Concluído · decisão aplicada e entregue",
      stageLabel: (step) => `Etapa ${step} de 05`,
      showReviewLoop: "Ver ciclo de revisão automática",
      hideReviewLoop: "Ocultar ciclo de revisão",
      cmdCopied: "Comando copiado",
      cmdCopyFallback: "Selecione e copie",
      tgReply: (reply) => `Resposta recebida no desktop: ${reply}.`,
      permMessages: {
        once: "Permitido apenas para este comando. A próxima ação volta a pedir confirmação.",
        chat: "Permitido nesta conversa. Janela do Nirvana e avisos de senha continuam fora do alcance.",
        deny: "Ação bloqueada com segurança. Nenhum arquivo foi alterado no projeto."
      },
      layerData: {
        empresas: {
          path: "~/businesses/",
          title: "Empresas — Organizações com cargos e memória própria",
          desc: "Cada empresa carrega seu organograma, cadeiras especializadas e uma crítica de qualidade independente que acompanha entregas entre projetos."
        },
        squads: {
          path: "~/squads/",
          title: "Squads — Equipes portáteis com processos repetíveis",
          desc: "Conjuntos de agentes, tarefas, templates e checagens automatizadas que transformam pedidos recorrentes em fluxo previsível."
        },
        clones: {
          path: "~/businesses/_library/dna/",
          title: "Mind-clones — Jeitos de pensar em cinco camadas",
          desc: "Estruturas de método e tomada de decisão inspiradas em especialistas reais para manter consistência de raciocínio e estilo."
        }
      },
      bots: [
        {
          name: "Revisor de PR",
          role: "Audita diffs, testes e acessibilidade antes do merge.",
          runtime: "Claude Code · aguarda OK para executar"
        },
        {
          name: "Chefe de Pesquisa",
          role: "Consolida notas técnicas e citações de repositórios locais.",
          runtime: "Codex · aguarda OK para executar"
        },
        {
          name: "Editor de Release",
          role: "Redige notas de versão claras em português e inglês.",
          runtime: "Antigravity CLI · aguarda OK para executar"
        }
      ],
      pipelineStages: [
        {
          step: "01",
          name: "Briefing",
          badge: "Aprovação explícita",
          title: "O pedido vira um contrato curto antes de gastar um único token.",
          desc: "Você edita o escopo, escolhe quem executa, define o runtime e trava o teto. Nada começa enquanto você não clicar em Começar o trabalho.",
          rows: [
            ["Artefato gerado", "brief/requisitos.md (escopo travado)"],
            ["Equipe selecionada", "masterpiece-studio · 4 cadeiras"],
            ["Runtime e conta", "Claude Code · sessão local do computador"],
            ["Estado", "Aguardando seu clique explícito"]
          ]
        },
        {
          step: "02",
          name: "Trabalho",
          badge: "Execução em segundo plano",
          title: "Empresas, squads e mind-clones trabalham na sua pasta local.",
          desc: "Enquanto você segue em outras tarefas ou conversas, a equipe executa pesquisa, redação e código no runtime escolhido sem alterar sua conversa principal.",
          rows: [
            ["Processo ativo", "nrv dispatch em segundo plano"],
            ["Escrita local", "outputs/<projeto>/deliverables/"],
            ["Perguntas humanas", "Enviadas no app e no seu bot do Telegram"],
            ["Troca automática de modelo", "Nunca — respeita exatamente sua escolha"]
          ]
        },
        {
          step: "03",
          name: "Verificação",
          badge: "Checagens objetivas",
          title: "O engine confere integridade técnica antes de chamar o controle de qualidade.",
          desc: "Programas verificam se os arquivos abrem, se nenhuma credencial ou termo interno vazou e se os requisitos estruturais do briefing foram cumpridos.",
          rows: [
            ["Integridade dos arquivos", "HTML, CSS, JSON e mídias presentes"],
            ["Vazamento de segredos", "0 tokens ou chaves detectados"],
            ["Conformidade offline", "0 dependências externas no carregamento"],
            ["Resultado da checagem", "Passou · liberado para Qualidade"]
          ]
        },
        {
          step: "04",
          name: "Qualidade",
          badge: "Gate rigoroso + revisão",
          title: "Uma crítica independente mede cada entrega contra o briefing.",
          desc: "Responsividade, contraste, consistência e aderência ao pedido são avaliados. Se qualquer item ficar aquém, o trabalho volta para revisão automática antes de chegar a você.",
          rows: [
            ["Avaliação", "Crítica contra cada linha do briefing"],
            ["Contraste e UX", "Mínimo 4,5:1 e alvos de 44 px conferidos"],
            ["Se reprovar", "Retorna com lista exata de defeitos"],
            ["Veredito", "Aprovado após nova medição"]
          ]
        },
        {
          step: "05",
          name: "Entrega",
          badge: "Pronto em outputs/",
          title: "Arquivos finais na pasta do projeto com recibo completo.",
          desc: "Você abre o resultado direto no seu computador, acompanhado do resumo executivo, do custo registrado e do histórico de todas as etapas percorridas.",
          rows: [
            ["Destino local", "outputs/<execução>/deliverables/"],
            ["Resumo da entrega", "_SUMMARY.md + lista de decisões"],
            ["Registro de etapas", "Histórico completo preservado no projeto"],
            ["Reversão segura", "Cópia local mantida por 30 dias"]
          ]
        }
      ]
    },
    en: {
      pauseMotion: "Pause animations",
      resumeMotion: "Resume animations",
      wsStatus: {
        conversa: "Light chat · no background run triggered",
        briefing: "Brief ready for human review",
        execucoes: "Running · waiting for your decision",
        entregas: "Finished · quality gate passed in outputs/"
      },
      simDecisionDone: (choice) =>
        `Decision recorded (${choice}). Verification finished and files are ready in outputs/.`,
      simStep4Done: "Approved",
      simStep5Done: "Delivered",
      simWsDone: "Finished · decision applied and delivered",
      stageLabel: (step) => `Stage ${step} of 05`,
      showReviewLoop: "Inspect automatic review loop",
      hideReviewLoop: "Hide review loop",
      cmdCopied: "Command copied",
      cmdCopyFallback: "Select and copy",
      tgReply: (reply) => `Reply received on desktop: ${reply}.`,
      permMessages: {
        once: "Allowed for this command only. The next action will ask for confirmation again.",
        chat: "Allowed for this conversation. The Nirvana window and system password prompts stay off limits.",
        deny: "Action blocked safely. No files were changed in the project."
      },
      layerData: {
        empresas: {
          path: "~/businesses/",
          title: "Businesses — Organizations with roles and shared memory",
          desc: "Each business carries its org chart, specialized seats, and an independent quality critic that reviews deliverables across projects."
        },
        squads: {
          path: "~/squads/",
          title: "Squads — Portable teams with repeatable workflows",
          desc: "Self-contained groups of agents, tasks, templates, and automated checks that turn recurring requests into predictable delivery."
        },
        clones: {
          path: "~/businesses/_library/dna/",
          title: "Mind-clones — Five-layer reasoning frameworks",
          desc: "Structured methods and decision models inspired by real specialists to keep judgment, craft, and tone consistent."
        }
      },
      bots: [
        {
          name: "PR Reviewer",
          role: "Audits diffs, tests, and accessibility before merge.",
          runtime: "Claude Code · waits for your OK to run"
        },
        {
          name: "Research Lead",
          role: "Synthesizes technical notes and citations from local repos.",
          runtime: "Codex · waits for your OK to run"
        },
        {
          name: "Release Editor",
          role: "Drafts clear release notes in English and Portuguese.",
          runtime: "Antigravity CLI · waits for your OK to run"
        }
      ],
      pipelineStages: [
        {
          step: "01",
          name: "Brief",
          badge: "Explicit approval",
          title: "Your request becomes a short contract before a single token is spent.",
          desc: "Edit the scope, choose who does the work, pick the runtime, and set a spending limit. Nothing starts until you click Start the work.",
          rows: [
            ["Generated artifact", "brief/requirements.md (locked scope)"],
            ["Selected team", "masterpiece-studio · 4 seats"],
            ["Runtime & account", "Claude Code · local desktop session"],
            ["State", "Waiting for your explicit click"]
          ]
        },
        {
          step: "02",
          name: "Work",
          badge: "Background execution",
          title: "Businesses, squads, and mind-clones execute inside your local folder.",
          desc: "While you continue other tasks or chats, the team researches, writes, and builds on your chosen runtime without touching your main conversation.",
          rows: [
            ["Active process", "nrv dispatch in background"],
            ["Local output", "outputs/<project>/deliverables/"],
            ["Human questions", "Delivered in-app and via your Telegram bot"],
            ["Silent model fallback", "Never — strictly honors your selection"]
          ]
        },
        {
          step: "03",
          name: "Check",
          badge: "Objective checks",
          title: "The engine verifies technical integrity before calling quality review.",
          desc: "Automated checks confirm every file opens cleanly, zero credentials or internal markers leaked, and all structural requirements are satisfied.",
          rows: [
            ["File integrity", "HTML, CSS, JSON, and media verified"],
            ["Secret scanning", "0 tokens or keys detected"],
            ["Offline compliance", "0 external requests on page load"],
            ["Check result", "Passed · cleared for Quality"]
          ]
        },
        {
          step: "04",
          name: "Quality",
          badge: "Strict gate + review",
          title: "An independent critic measures every deliverable against the brief.",
          desc: "Responsiveness, contrast, consistency, and brief fidelity are graded. If anything falls short, the work returns for an automatic revision before reaching you.",
          rows: [
            ["Evaluation", "Line-by-line audit against the brief"],
            ["Contrast & UX", "Minimum 4.5:1 ratio and 44 px targets checked"],
            ["On failure", "Returned with exact defect list"],
            ["Verdict", "Approved after re-measurement"]
          ]
        },
        {
          step: "05",
          name: "Delivery",
          badge: "Ready in outputs/",
          title: "Final files land in your project folder with a complete receipt.",
          desc: "Open the finished deliverable directly on your computer alongside the executive summary, recorded spend, and full step history.",
          rows: [
            ["Local path", "outputs/<run>/deliverables/"],
            ["Delivery summary", "_SUMMARY.md + decision log"],
            ["Step audit trail", "Complete history saved in project"],
            ["Safe rollback", "Local backup retained for 30 days"]
          ]
        }
      ]
    },
    es: {
      pauseMotion: "Pausar animaciones",
      resumeMotion: "Reanudar animaciones",
      wsStatus: {
        conversa: "Chat ligero · ninguna ejecución iniciada",
        briefing: "Brief listo para revisión humana",
        execucoes: "En ejecución · esperando tu decisión",
        entregas: "Completado · gate aprobado en outputs/"
      },
      simDecisionDone: (choice) =>
        `Decisión registrada (${choice}). Verificación completada y archivos listos en outputs/.`,
      simStep4Done: "Aprobado",
      simStep5Done: "Entregado",
      simWsDone: "Completado · decisión aplicada y entregada",
      stageLabel: (step) => `Etapa ${step} de 05`,
      showReviewLoop: "Ver ciclo de revisión automática",
      hideReviewLoop: "Ocultar ciclo de revisión",
      cmdCopied: "Comando copiado",
      cmdCopyFallback: "Selecciona y copia",
      tgReply: (reply) => `Respuesta recibida en el escritorio: ${reply}.`,
      permMessages: {
        once: "Permitido solo para este comando. La próxima acción volverá a pedir confirmación.",
        chat: "Permitido en esta conversación. La ventana de Nirvana y los avisos de contraseña siguen fuera de alcance.",
        deny: "Acción bloqueada de forma segura. Ningún archivo del proyecto fue modificado."
      },
      layerData: {
        empresas: {
          path: "~/businesses/",
          title: "Empresas — Organizaciones con cargos y memoria propia",
          desc: "Cada empresa lleva su organigrama, puestos especializados y una crítica de calidad independiente que revisa entregas entre proyectos."
        },
        squads: {
          path: "~/squads/",
          title: "Squads — Equipos portátiles con procesos repetibles",
          desc: "Conjuntos de agentes, tareas, plantillas y verificaciones automatizadas que convierten pedidos recurrentes en entregas predecibles."
        },
        clones: {
          path: "~/businesses/_library/dna/",
          title: "Mind-clones — Formas de pensar en cinco capas",
          desc: "Estructuras de método y toma de decisiones inspiradas en especialistas reales para mantener coherencia de criterio y estilo."
        }
      },
      bots: [
        {
          name: "Revisor de PR",
          role: "Audita diffs, pruebas y accesibilidad antes del merge.",
          runtime: "Claude Code · espera tu OK para ejecutar"
        },
        {
          name: "Líder de Investigación",
          role: "Consolida notas técnicas y citas de repositorios locales.",
          runtime: "Codex · espera tu OK para ejecutar"
        },
        {
          name: "Editor de Release",
          role: "Redacta notas de versión claras en español, inglés y portugués.",
          runtime: "Antigravity CLI · espera tu OK para ejecutar"
        }
      ],
      pipelineStages: [
        {
          step: "01",
          name: "Briefing",
          badge: "Aprobación explícita",
          title: "El pedido se vuelve un contrato corto antes de gastar un solo token.",
          desc: "Editas el alcance, eliges quién ejecuta, defines el runtime y fijas el límite. Nada empieza hasta que haces clic en Empezar el trabajo.",
          rows: [
            ["Artefacto generado", "brief/requisitos.md (alcance cerrado)"],
            ["Equipo seleccionado", "masterpiece-studio · 4 puestos"],
            ["Runtime y cuenta", "Claude Code · sesión local del equipo"],
            ["Estado", "Esperando tu clic explícito"]
          ]
        },
        {
          step: "02",
          name: "Trabajo",
          badge: "Ejecución en segundo plano",
          title: "Empresas, squads y mind-clones trabajan en tu carpeta local.",
          desc: "Mientras sigues en otras tareas o chats, el equipo investiga, redacta y programa en el runtime elegido sin alterar tu conversación principal.",
          rows: [
            ["Proceso activo", "nrv dispatch en segundo plano"],
            ["Escritura local", "outputs/<proyecto>/deliverables/"],
            ["Preguntas humanas", "Enviadas en la app y en tu bot de Telegram"],
            ["Cambio silencioso de modelo", "Nunca — respeta exactamente tu elección"]
          ]
        },
        {
          step: "03",
          name: "Verificación",
          badge: "Controles objetivos",
          title: "El motor revisa la integridad técnica antes de pasar al control de calidad.",
          desc: "Controles automáticos comprueban que cada archivo abre bien, que no se filtraron credenciales y que se cumplieron los requisitos estructurales.",
          rows: [
            ["Integridad de archivos", "HTML, CSS, JSON y medios verificados"],
            ["Fuga de secretos", "0 tokens o claves detectados"],
            ["Cumplimiento offline", "0 peticiones externas al abrir"],
            ["Resultado", "Aprobado · listo para Calidad"]
          ]
        },
        {
          step: "04",
          name: "Calidad",
          badge: "Gate estricto + revisión",
          title: "Una crítica independiente mide cada entrega frente al brief.",
          desc: "Se evalúan responsividad, contraste, consistencia y fidelidad al pedido. Si algo falla, el trabajo vuelve a revisión automática antes de llegar a ti.",
          rows: [
            ["Evaluación", "Auditoría línea por línea frente al brief"],
            ["Contraste y UX", "Mínimo 4,5:1 y objetivos de 44 px medidos"],
            ["Si reprueba", "Regresa con lista exacta de defectos"],
            ["Veredicto", "Aprobado tras nueva medición"]
          ]
        },
        {
          step: "05",
          name: "Entrega",
          badge: "Listo en outputs/",
          title: "Archivos finales en la carpeta del proyecto con recibo completo.",
          desc: "Abres el resultado directamente en tu computadora junto con el resumen ejecutivo, el consumo registrado y el historial completo de etapas.",
          rows: [
            ["Destino local", "outputs/<ejecución>/deliverables/"],
            ["Resumen de entrega", "_SUMMARY.md + registro de decisiones"],
            ["Trazabilidad", "Historial completo guardado en el proyecto"],
            ["Reversión segura", "Copia local conservada por 30 días"]
          ]
        }
      ]
    }
  };

  const t = I18N[locale];
  const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const isMotionPaused = () =>
    reducedMedia.matches || root.getAttribute("data-motion") === "paused";

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("nav-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Pause Animations Control (Footer)
     ------------------------------------------------------------------------ */
  const pauseBtn = document.getElementById("pause-motion-btn");
  if (pauseBtn) {
    const syncPauseLabel = () => {
      const paused = root.getAttribute("data-motion") === "paused";
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? t.resumeMotion : t.pauseMotion;
    };
    if (reducedMedia.matches) {
      root.setAttribute("data-motion", "paused");
    }
    syncPauseLabel();
    pauseBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-motion") === "paused" ? "active" : "paused";
      if (next === "paused") {
        root.setAttribute("data-motion", "paused");
      } else {
        root.removeAttribute("data-motion");
      }
      syncPauseLabel();
    });
  }

  /* ------------------------------------------------------------------------
     3. Reveal Choreography (Non-interactive wrappers only; never blocks reading)
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!isMotionPaused() && "IntersectionObserver" in window) {
    root.classList.add("js-anim");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealNodes.forEach((el, i) => {
      const delay = el.getAttribute("data-reveal-delay");
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
      } else {
        el.style.transitionDelay = `${(i % 4) * 50}ms`;
      }
      observer.observe(el);
    });
    requestAnimationFrame(() => {
      document.querySelectorAll("#hero [data-reveal]").forEach((el) => {
        el.classList.add("is-visible");
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Magnetic Primary CTA & 3D Tile Tilt (fine pointer only)
     ------------------------------------------------------------------------ */
  if (finePointer.matches) {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("pointermove", (ev) => {
        if (isMotionPaused()) return;
        const rect = btn.getBoundingClientRect();
        const x = ((ev.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((ev.clientY - rect.top) / rect.height - 0.5) * 8;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });

    const tiltTile = document.getElementById("arch-visual-tile");
    if (tiltTile) {
      tiltTile.addEventListener("pointermove", (ev) => {
        if (isMotionPaused()) return;
        const rect = tiltTile.getBoundingClientRect();
        const rx = (((ev.clientY - rect.top) / rect.height) - 0.5) * -4;
        const ry = (((ev.clientX - rect.left) / rect.width) - 0.5) * 4;
        tiltTile.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      tiltTile.addEventListener("pointerleave", () => {
        tiltTile.style.transform = "";
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Hero Interactive Workspace Simulator
     ------------------------------------------------------------------------ */
  const wsTabs = Array.from(document.querySelectorAll("[data-ws-tab]"));
  const wsPanels = Array.from(document.querySelectorAll("[data-ws-panel]"));
  const wsStatus = document.getElementById("ws-live-status");

  function activateWsTab(name) {
    wsTabs.forEach((tab) => {
      const selected = tab.getAttribute("data-ws-tab") === name;
      tab.setAttribute("aria-selected", String(selected));
    });
    wsPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-ws-panel") !== name;
    });
    if (wsStatus && t.wsStatus[name]) {
      wsStatus.textContent = t.wsStatus[name];
    }
  }

  wsTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateWsTab(tab.getAttribute("data-ws-tab")));
  });

  document.querySelectorAll("[data-ws-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateWsTab(btn.getAttribute("data-ws-jump"));
    });
  });

  const simDecisionResult = document.getElementById("sim-decision-result");
  const simStep4 = document.getElementById("sim-step-4");
  const simStep5 = document.getElementById("sim-step-5");
  document.querySelectorAll("[data-sim-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-sim-choice");
      document.querySelectorAll("[data-sim-choice]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (simDecisionResult) {
        simDecisionResult.textContent = t.simDecisionDone(choice);
      }
      if (simStep4) {
        simStep4.classList.remove("is-waiting");
        simStep4.classList.add("is-done");
        const s = simStep4.querySelector("span");
        if (s) s.textContent = t.simStep4Done;
      }
      if (simStep5) {
        simStep5.classList.add("is-done");
        const s = simStep5.querySelector("span");
        if (s) s.textContent = t.simStep5Done;
      }
      if (wsStatus) {
        wsStatus.textContent = t.simWsDone;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. SIGNATURE MOTION: Sticky 5-Stage Pipeline Runway (#pipeline)
     ------------------------------------------------------------------------ */
  const pipelineStages = t.pipelineStages;
  const pipeRunway = document.getElementById("pipeline-runway");
  const pipeBtns = Array.from(document.querySelectorAll("[data-pipe-step]"));
  const pipeFill = document.getElementById("pipeline-track-fill");
  const pipeStageNum = document.getElementById("stage-num");
  const pipeStageBadge = document.getElementById("stage-badge");
  const pipeStageTitle = document.getElementById("stage-title");
  const pipeStageDesc = document.getElementById("stage-desc");
  const pipeStageRows = document.getElementById("stage-kv-list");
  let activePipeIndex = 0;

  function renderPipelineStep(idx) {
    const clamped = Math.max(0, Math.min(pipelineStages.length - 1, idx));
    if (clamped === activePipeIndex && pipeStageRows && pipeStageRows.children.length > 0) {
      return;
    }
    activePipeIndex = clamped;
    const item = pipelineStages[clamped];
    pipeBtns.forEach((b, i) => {
      const on = i === clamped;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-current", on ? "step" : "false");
    });
    if (pipeFill) {
      const ratio = (clamped + 1) / pipelineStages.length;
      pipeFill.style.transform = `scaleY(${ratio.toFixed(3)})`;
    }
    if (pipeStageNum) pipeStageNum.textContent = t.stageLabel(item.step);
    if (pipeStageBadge) pipeStageBadge.textContent = item.badge;
    if (pipeStageTitle) pipeStageTitle.textContent = item.title;
    if (pipeStageDesc) pipeStageDesc.textContent = item.desc;
    if (pipeStageRows) {
      pipeStageRows.innerHTML = item.rows
        .map(
          ([k, v]) =>
            `<div class="stage-kv"><span class="stage-kv-key">${k}</span><span class="stage-kv-val mono">${v}</span></div>`
        )
        .join("");
    }
  }

  renderPipelineStep(0);

  pipeBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      renderPipelineStep(index);
    });
  });

  if (pipeRunway) {
    let ticking = false;
    const updateFromScroll = () => {
      ticking = false;
      if (isMotionPaused() || window.innerWidth < 1024) return;
      const rect = pipeRunway.getBoundingClientRect();
      const scrollable = pipeRunway.offsetHeight - window.innerHeight;
      if (scrollable <= 40) return;
      const progress = Math.max(0, Math.min(0.999, -rect.top / scrollable));
      if (rect.top <= 120 && rect.bottom >= window.innerHeight * 0.6) {
        const idx = Math.floor(progress * pipelineStages.length);
        renderPipelineStep(idx);
      }
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateFromScroll);
        }
      },
      { passive: true }
    );
  }

  const reviewToggle = document.getElementById("toggle-review-loop");
  const reviewBox = document.getElementById("review-loop-box");
  if (reviewToggle && reviewBox) {
    reviewToggle.addEventListener("click", () => {
      const showing = reviewBox.hidden;
      reviewBox.hidden = !showing;
      reviewToggle.setAttribute("aria-pressed", String(showing));
      reviewToggle.textContent = showing ? t.hideReviewLoop : t.showReviewLoop;
    });
  }

  /* ------------------------------------------------------------------------
     7. Architecture 3-Layer Library Switcher
     ------------------------------------------------------------------------ */
  const layerBtns = Array.from(document.querySelectorAll("[data-layer-tab]"));
  const layerPath = document.getElementById("layer-path");
  const layerTitle = document.getElementById("layer-title");
  const layerDesc = document.getElementById("layer-desc");

  layerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-layer-tab");
      const info = t.layerData[key];
      if (!info) return;
      layerBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (layerPath) layerPath.textContent = info.path;
      if (layerTitle) layerTitle.textContent = info.title;
      if (layerDesc) layerDesc.textContent = info.desc;
    });
  });

  /* ------------------------------------------------------------------------
     8. Interactive Mini-Widgets inside Features Section
     ------------------------------------------------------------------------ */
  const permFeedback = document.getElementById("perm-feedback");
  document.querySelectorAll("[data-perm-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-perm-action");
      document.querySelectorAll("[data-perm-action]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (permFeedback && t.permMessages[mode]) {
        permFeedback.textContent = t.permMessages[mode];
      }
    });
  });

  const cmdTarget = document.getElementById("cmd-preview-target");
  document.querySelectorAll("[data-cmd-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cmd-choice]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (cmdTarget) {
        cmdTarget.textContent = btn.getAttribute("data-cmd-choice");
      }
    });
  });

  let botIdx = 0;
  const botNextBtn = document.getElementById("bot-next-btn");
  const botNameEl = document.getElementById("bot-name");
  const botRoleEl = document.getElementById("bot-role");
  const botRuntimeEl = document.getElementById("bot-runtime");
  if (botNextBtn) {
    botNextBtn.addEventListener("click", () => {
      botIdx = (botIdx + 1) % t.bots.length;
      const b = t.bots[botIdx];
      if (botNameEl) botNameEl.textContent = b.name;
      if (botRoleEl) botRoleEl.textContent = b.role;
      if (botRuntimeEl) botRuntimeEl.textContent = b.runtime;
    });
  }

  const tgStatus = document.getElementById("tg-status");
  document.querySelectorAll("[data-tg-reply]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tg-reply]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (tgStatus) {
        tgStatus.textContent = t.tgReply(btn.getAttribute("data-tg-reply"));
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Filterable 10-Runtime Matrix
     ------------------------------------------------------------------------ */
  const runtimeFilterBtns = Array.from(document.querySelectorAll("[data-runtime-filter]"));
  const runtimeCards = Array.from(document.querySelectorAll("[data-runtime-tier]"));

  runtimeFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-runtime-filter");
      runtimeFilterBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      runtimeCards.forEach((card) => {
        const tier = card.getAttribute("data-runtime-tier");
        card.hidden = !(filter === "all" || tier === filter);
      });
    });
  });

  /* ------------------------------------------------------------------------
     10. Interactive OS Download Hub + Auto-Detection + CLI Copy
     ------------------------------------------------------------------------ */
  const osTabs = Array.from(document.querySelectorAll("[data-os-tab]"));
  const osPanels = Array.from(document.querySelectorAll("[data-os-panel]"));

  function activateOs(osName) {
    osTabs.forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.getAttribute("data-os-tab") === osName));
    });
    osPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-os-panel") !== osName;
    });
  }

  osTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateOs(tab.getAttribute("data-os-tab")));
  });

  const ua = (navigator.userAgent || "").toLowerCase();
  if (ua.includes("win")) {
    activateOs("windows");
  } else if (ua.includes("linux") && !ua.includes("android")) {
    activateOs("linux");
  } else {
    activateOs("macos");
  }

  document.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const cmd = btn.getAttribute("data-copy-cmd");
      if (!cmd) return;
      const original = btn.textContent;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(cmd);
        }
        btn.textContent = t.cmdCopied;
      } catch {
        btn.textContent = t.cmdCopyFallback;
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });
})();
