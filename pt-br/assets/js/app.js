/* ==========================================================================
   Nirvana Desktop — Interactive Controllers & Deterministic Motion Engine
   100% offline, zero external network requests, reduced-motion compliant
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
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
      pauseBtn.textContent = paused ? "Retomar animações" : "Pausar animações";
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
    // Guarantee above-the-fold hero reveals immediately on load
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
     5. Hero Interactive Workspace Simulator (Conversa / Briefing / Execuções / Entregas)
     ------------------------------------------------------------------------ */
  const wsTabs = Array.from(document.querySelectorAll("[data-ws-tab]"));
  const wsPanels = Array.from(document.querySelectorAll("[data-ws-panel]"));
  const wsStatus = document.getElementById("ws-live-status");

  const statusByTab = {
    conversa: "Conversa leve · nenhuma execução disparada",
    briefing: "Briefing pronto para revisão humana",
    execucoes: "Em execução · aguardando sua decisão",
    entregas: "Concluído · gate aprovado em outputs/"
  };

  function activateWsTab(name) {
    wsTabs.forEach((tab) => {
      const selected = tab.getAttribute("data-ws-tab") === name;
      tab.setAttribute("aria-selected", String(selected));
    });
    wsPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-ws-panel") !== name;
    });
    if (wsStatus && statusByTab[name]) {
      wsStatus.textContent = statusByTab[name];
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

  // Decision buttons inside Execuções simulator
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
        simDecisionResult.textContent = `Decisão registrada (${choice}). Verificação concluída e arquivos prontos em outputs/.`;
      }
      if (simStep4) {
        simStep4.classList.remove("is-waiting");
        simStep4.classList.add("is-done");
        const s = simStep4.querySelector("span");
        if (s) s.textContent = "Aprovado";
      }
      if (simStep5) {
        simStep5.classList.add("is-done");
        const s = simStep5.querySelector("span");
        if (s) s.textContent = "Entregue";
      }
      if (wsStatus) {
        wsStatus.textContent = "Concluído · decisão aplicada e entregue";
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. SIGNATURE MOTION: Sticky 5-Stage Pipeline Runway (#pipeline)
     ------------------------------------------------------------------------ */
  const pipelineStages = [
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
  ];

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
    if (pipeStageNum) pipeStageNum.textContent = `Etapa ${item.step} de 05`;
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

  // Scroll-driven synchronization on desktop when motion is active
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

  // Review loop simulator toggle inside Pipeline stage
  const reviewToggle = document.getElementById("toggle-review-loop");
  const reviewBox = document.getElementById("review-loop-box");
  if (reviewToggle && reviewBox) {
    reviewToggle.addEventListener("click", () => {
      const showing = reviewBox.hidden;
      reviewBox.hidden = !showing;
      reviewToggle.setAttribute("aria-pressed", String(showing));
      reviewToggle.textContent = showing
        ? "Ocultar ciclo de revisão"
        : "Ver ciclo de revisão automática";
    });
  }

  /* ------------------------------------------------------------------------
     7. Architecture 3-Layer Library Switcher (#arquitetura)
     ------------------------------------------------------------------------ */
  const layerData = {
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
  };

  const layerBtns = Array.from(document.querySelectorAll("[data-layer-tab]"));
  const layerPath = document.getElementById("layer-path");
  const layerTitle = document.getElementById("layer-title");
  const layerDesc = document.getElementById("layer-desc");

  layerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-layer-tab");
      const info = layerData[key];
      if (!info) return;
      layerBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (layerPath) layerPath.textContent = info.path;
      if (layerTitle) layerTitle.textContent = info.title;
      if (layerDesc) layerDesc.textContent = info.desc;
    });
  });

  /* ------------------------------------------------------------------------
     8. Interactive Mini-Widgets inside Section 4 (#recursos)
     ------------------------------------------------------------------------ */
  // 8a. Computer control approval gate
  const permFeedback = document.getElementById("perm-feedback");
  const permMessages = {
    once: "Permitido apenas para este comando. A próxima ação volta a pedir confirmação.",
    chat: "Permitido nesta conversa. Janela do Nirvana e avisos de senha continuam fora do alcance.",
    deny: "Ação bloqueada com segurança. Nenhum arquivo foi alterado no projeto."
  };
  document.querySelectorAll("[data-perm-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-perm-action");
      document.querySelectorAll("[data-perm-action]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (permFeedback && permMessages[mode]) {
        permFeedback.textContent = permMessages[mode];
      }
    });
  });

  // 8b. Command palette ⌘K interactive preview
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

  // 8c. Custom bots switcher
  const bots = [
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
  ];
  let botIdx = 0;
  const botNextBtn = document.getElementById("bot-next-btn");
  const botNameEl = document.getElementById("bot-name");
  const botRoleEl = document.getElementById("bot-role");
  const botRuntimeEl = document.getElementById("bot-runtime");
  if (botNextBtn) {
    botNextBtn.addEventListener("click", () => {
      botIdx = (botIdx + 1) % bots.length;
      const b = bots[botIdx];
      if (botNameEl) botNameEl.textContent = b.name;
      if (botRoleEl) botRoleEl.textContent = b.role;
      if (botRuntimeEl) botRuntimeEl.textContent = b.runtime;
    });
  }

  // 8d. Telegram mobile reply simulator
  const tgStatus = document.getElementById("tg-status");
  document.querySelectorAll("[data-tg-reply]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tg-reply]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (tgStatus) {
        tgStatus.textContent = `Resposta recebida no desktop: ${btn.getAttribute("data-tg-reply")}.`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Filterable 10-Runtime Matrix (#runtimes)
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
     10. Interactive OS Download Hub + Auto-Detection + CLI Copy (#baixar)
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

  // Gentle platform detection to pre-select the visitor's OS
  const ua = (navigator.userAgent || "").toLowerCase();
  if (ua.includes("win")) {
    activateOs("windows");
  } else if (ua.includes("linux") && !ua.includes("android")) {
    activateOs("linux");
  } else {
    activateOs("macos");
  }

  // Copy CLI installer command
  document.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const cmd = btn.getAttribute("data-copy-cmd");
      if (!cmd) return;
      const original = btn.textContent;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(cmd);
        }
        btn.textContent = "Comando copiado";
      } catch {
        btn.textContent = "Selecione e copie";
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });
})();
