(function () {
  "use strict";

  const STORAGE_MARKS = "jre-q1-marks-v1";
  const STORAGE_ANSWER = "jre-q1-answer-v1";

  const CAT_LABELS = {
    all: "全部",
    opening: "開場",
    implications: "影響／後果",
    assessment: "評估／分析",
    comparison: "方案比較",
    recommend: "建議措施",
    monitor: "監察／檢討",
    specificity: "負責方／時限／資源",
    discourse: "論述銜接",
    balance: "平衡／條件",
  };

  // Phrase categories → Answer-frame stages (unmapped → other under Closing)
  const STAGE_CATS = {
    opening: ["opening"],
    problem: ["implications", "assessment"],
    options: ["comparison", "balance"],
    recommendation: ["recommend", "specificity", "monitor"],
    closing: ["discourse"],
  };
  const STAGE_ORDER = ["opening", "problem", "options", "recommendation", "closing", "other"];
  const CAT_TO_STAGE = {};
  Object.keys(STAGE_CATS).forEach((st) => {
    STAGE_CATS[st].forEach((c) => {
      CAT_TO_STAGE[c] = st;
    });
  });

  const state = {
    q1: { disclaimer: "", categories: [], items: [] },
    // Stage filter for phrase dropdown (not fine-grained category)
    stage: "all",
    // hub = q1 + common + untagged; pure q2 only under「全部」
    paper: "hub",
    modelOpen: false,
    caseId: Q1Planning.activeDrill(),
    memoDraft: null,
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1600);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const STAGE_OPTS = [
    { id: "all", label: "全部（五段）" },
    { id: "opening", label: "Opening" },
    { id: "problem", label: "Problem analysis" },
    { id: "options", label: "Option comparison" },
    { id: "recommendation", label: "Recommendation" },
    { id: "closing", label: "Closing + other" },
  ];

  const PAPER_OPTS = [
    { id: "hub", label: "預設（Q1＋常用）" },
    { id: "all", label: "全部（含 Q2）" },
    { id: "q1", label: "Q1" },
    { id: "common", label: "常用" },
  ];

  function fillSelect(sel, opts, value) {
    if (!sel) return;
    sel.innerHTML = opts
      .map(
        (o) =>
          `<option value="${o.id}"${o.id === value ? " selected" : ""}>${o.label}</option>`
      )
      .join("");
  }

  function renderFilters() {
    const sel = $("#q1StageSelect");
    if (!sel) return;
    fillSelect(sel, STAGE_OPTS, state.stage);
    if (!sel.dataset.bound) {
      sel.dataset.bound = "1";
      sel.addEventListener("change", () => {
        state.stage = sel.value || "all";
        renderPhrases();
      });
    }
  }

  function matchesPaper(item, filter) {
    const p = item.paper || "";
    if (filter === "all") return true;
    if (filter === "q1") return p === "q1" || p === "";
    if (filter === "common") return p === "common";
    return p === "q1" || p === "common" || p === "";
  }

  function paperLabel(p) {
    if (p === "q1") return "Q1";
    if (p === "common") return "常用";
    if (p === "q2") return "Q2";
    return "";
  }

  function renderPaperFilters() {
    const sel = $("#q1PaperSelect");
    if (!sel) return;
    fillSelect(sel, PAPER_OPTS, state.paper);
    if (!sel.dataset.bound) {
      sel.dataset.bound = "1";
      sel.addEventListener("change", () => {
        state.paper = sel.value || "hub";
        renderPhrases();
      });
    }
  }

  function phraseHTML(item) {
    const paper = paperLabel(item.paper);
    return `<article class="phrase-card">
      <div class="meta"><span class="cat-pill">${escapeHtml(CAT_LABELS[item.category] || item.category)}</span>${paper ? ` <span class="cat-pill">${escapeHtml(paper)}</span>` : ""}</div>
      <p class="en">${escapeHtml(item.en)}</p>
      <p class="zh">${escapeHtml(item.zh || "")}</p>
      ${item.note ? `<div class="meta">${escapeHtml(item.note)}</div>` : ""}
      ${item.example ? `<p class="ex">${escapeHtml(item.example)}</p>` : ""}
      <button type="button" class="btn btn-copy" data-en="${escapeHtml(item.en)}" data-zh="${escapeHtml(item.zh || "")}">複製句式</button>
    </article>`;
  }

  function stageOfPhrase(item) {
    return CAT_TO_STAGE[item.category] || "other";
  }

  function bindPhraseCopy(root) {
    $$(".btn-copy", root).forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = `${btn.dataset.en}\n${btn.dataset.zh || ""}`.trim();
        try {
          await navigator.clipboard.writeText(text);
          toast("已複製句式");
        } catch {
          toast("複製失敗 — 請手動選取");
        }
      });
    });
  }

  function renderPhrases() {
    const q = ($("#q1Search")?.value || "").trim().toLowerCase();
    let list = (state.q1.items || []).filter((i) => matchesPaper(i, state.paper));
    if (state.stage !== "all") {
      list = list.filter((i) => {
        const st = stageOfPhrase(i);
        if (state.stage === "closing") return st === "closing" || st === "other";
        return st === state.stage;
      });
    }
    if (q) {
      list = list.filter((i) =>
        `${i.en} ${i.zh} ${i.category} ${i.note || ""} ${i.example || ""}`.toLowerCase().includes(q)
      );
    }
    const count = $("#q1Count");
    if (count) count.textContent = `${list.length} 句`;
    const disc = $("#q1Disclaimer");
    if (disc) disc.textContent = state.q1.disclaimer || "";

    const byStage = {};
    STAGE_ORDER.forEach((st) => {
      byStage[st] = [];
    });
    list.forEach((item) => {
      const st = stageOfPhrase(item);
      if (!byStage[st]) byStage[st] = [];
      byStage[st].push(item);
    });

    // Show only the selected stage card when a stage filter is active
    $$(".stage-block").forEach((block) => {
      const st = block.getAttribute("data-stage") || "";
      if (state.stage === "all") {
        block.hidden = false;
      } else {
        block.hidden = st !== state.stage;
      }
    });

    const grids = $$(".stage-phrases");
    if (!grids.length) {
      // fallback single grid if present
      const grid = $("#q1Grid");
      if (!grid) return;
      grid.innerHTML = list.length
        ? list.map(phraseHTML).join("")
        : `<div class="empty">沒有符合的句式。</div>`;
      bindPhraseCopy(grid);
      return;
    }

    grids.forEach((grid) => {
      const st = grid.getAttribute("data-stage") || "other";
      const items = byStage[st] || [];
      if (st === "other") {
        grid.hidden = items.length === 0;
        if (!items.length) {
          grid.innerHTML = "";
          return;
        }
        grid.innerHTML =
          `<p class="muted" style="margin:0 0 8px;font-size:12px">其他（未對應 stage 嘅句式）</p>` +
          items.map(phraseHTML).join("");
      } else if (!items.length) {
        grid.innerHTML = `<div class="empty">呢段暫時無符合篩選嘅句式。</div>`;
      } else {
        grid.innerHTML = items.map(phraseHTML).join("");
      }
      bindPhraseCopy(grid);
    });
  }


  function renderDoc(doc) {
    let body = "";
    if (doc.paras) {
      body += doc.paras.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    if (doc.table) {
      const hi = doc.table.highlightCol;
      const head = doc.table.headers
        .map((h) => `<th>${escapeHtml(h)}</th>`)
        .join("");
      const rows = doc.table.rows
        .map(
          (r) =>
            `<tr>${r
              .map(
                (c, i) =>
                  `<td class="${i === hi ? "hi" : ""}">${escapeHtml(c)}</td>`
              )
              .join("")}</tr>`
        )
        .join("");
      body += `<div class="table-wrap"><table class="doc-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    if (doc.quote) {
      body += `<blockquote class="doc-quote">${doc.quote
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("")}</blockquote>`;
    }
    if (doc.bullets) {
      body += `<ul class="doc-bullets">${doc.bullets
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("")}</ul>`;
    }
    if (doc.options) {
      body += doc.options
        .map(
          (o) =>
            `<div class="option-block"><p class="opt-name">${escapeHtml(o.name)}</p><p class="opt-text">${escapeHtml(o.text)}</p></div>`
        )
        .join("");
    }
    if (doc.closing) {
      body += `<p class="doc-closing">${escapeHtml(doc.closing)}</p>`;
    }
    return `<article class="card doc-card">
      <span class="doc-label">Doc ${escapeHtml(doc.id)}</span>
      <h3>${escapeHtml(doc.title)}</h3>
      ${body}
    </article>`;
  }

  const CASE_STUDY_PRIORITY = new Map([
    "housing-land-2026-11-09",
    "elderly-care-2026-10-28",
    "sme-digital-2026-10-26",
    "hospital-fee-waivers-2026-11-18",
    "mental-health-2026-10-26",
    "health-data-incident-recovery-2026-12-01",
    "fare-concession-review-2026-11-16",
    "basic-housing-registration-2026-11-18",
    "youth-employment-2026-11-09",
    "waste-recovery-2026-11-02",
    "family-support-2026-11-09",
    "ai-public-services-2026-11-09",
    "border-resilience-2026-10-29",
    "loop-link-resumption-2026-10-30",
    "new-industrial-2026-10-29",
    "heat-island-2026-10-25",
    "gba-services-2026-11-09",
    "minimum-wage-compliance-2026-11-25",
    "cssa-work-incentive-2026-11-18",
    "private-healthcare-fee-transparency-2026-11-18",
    "maintenance-tender-support-2026-11-16",
    "retirement-contributions-2026-11-16",
    "platform-work-2026-11-09",
    "multilingual-app-access-2026-11-16",
    "hospital-lift-oversight-2026-11-16",
    "smartview-surveillance-2026-11-17",
    "talent-scheme-evidence-2026-11-17",
    "tourism-culture-2026-11-09",
    "mega-event-economic-value-2026-11-25",
    "foreign-domestic-helper-pay-2026-11-18",
    "university-residence-rule-2026-11-18",
    "public-space-2026-11-09",
    "advance-directive-record-linkage-2026-11-18",
    "prepaid-cooling-off-2026-11-18",
    "tobacco-plain-pack-transition-2026-11-18",
    "digital-finance-2026-11-09",
    "family-care-leave-2026-11-17",
    "owners-proxy-pilot-2026-11-16",
    "paper-recovery-pricing-2026-11-17",
    "sugar-levy-options-2026-11-25",
    "personalised-ticketing-2026-11-25",
    "fanling-eia-procedure-2026-11-18",
    "public-museum-venue-hire-2026-11-25",
    "stray-dog-management-2026-11-25",
  ].map((id, index) => [id, index]));

  function getCasePacks() {
    const packs = Array.isArray(window.Q1_CASE_PACKS) ? window.Q1_CASE_PACKS : [];
    return packs.slice().sort((a, b) =>
      (CASE_STUDY_PRIORITY.get(a.id) ?? Infinity) - (CASE_STUDY_PRIORITY.get(b.id) ?? Infinity)
    );
  }

  function getActivePack() {
    const packs = getCasePacks();
    if (!packs.length) return null;
    if (!state.caseId || !packs.some((p) => p.id === state.caseId)) {
      state.caseId = packs[0].id;
    }
    return packs.find((p) => p.id === state.caseId) || packs[0];
  }

  function quickCheckHtml(pack) {
    const items = window.Q1_QUICK_CHECKS?.[pack.id];
    if (!items?.length) return "";
    return `<details class="card quick-check" id="quickCheck">
      <summary><strong>選擇題＋填空題 / Quick check</strong><span>3 題 · 先答，再睇解釋 / Answer before viewing feedback</span></summary>
      <div class="quick-check-body">
        <p class="muted">用 Data File 練判讀同英文表達。完成後繼續四步規劃及限時寫作。<br /><span lang="en">Use the Data File to check your reasoning, then continue to the four-step plan and timed memo.</span></p>
        ${items.map((item, index) => `<fieldset class="quick-question" data-question="${index}">
          <legend>${index + 1}. ${escapeHtml(item.question)}</legend>
          ${item.type === "choice"
            ? `<div class="quick-options">${item.options.map((option, choice) => `<label><input type="radio" name="quick-${index}" value="${choice}" /> <span>${escapeHtml(option)}</span></label>`).join("")}</div>`
            : `<label class="quick-blank-label">Fill in the blank / 填空 <input type="text" autocomplete="off" class="quick-blank" aria-label="${escapeHtml(item.question)}" /></label>`}
          <button type="button" class="btn quick-check-button">核對答案 / Check</button>
          <p class="quick-feedback" role="status" aria-live="polite" hidden></p>
        </fieldset>`).join("")}
      </div>
    </details>`;
  }

  function bindQuickChecks(pack) {
    const items = window.Q1_QUICK_CHECKS?.[pack.id] || [];
    $$(".quick-question").forEach((box) => {
      const item = items[Number(box.dataset.question)];
      box.querySelector(".quick-check-button")?.addEventListener("click", () => {
        const answer = item.type === "choice"
          ? box.querySelector('input[type="radio"]:checked')?.value
          : box.querySelector(".quick-blank")?.value.trim();
        const feedback = box.querySelector(".quick-feedback");
        if (!answer) {
          feedback.textContent = "請先作答 / Choose or type an answer first.";
        } else {
          const correct = item.type === "choice"
            ? Number(answer) === item.answer
            : item.answers.some((accepted) => accepted.toLowerCase() === answer.toLowerCase());
          const model = item.type === "choice" ? item.options[item.answer] : item.model;
          feedback.textContent = `${correct ? "答對 / Correct." : `再諗一諗 / Review this. Answer: ${model}.`} ${item.explain}`;
        }
        feedback.hidden = false;
      });
    });
  }

  function renderCase() {
    const root = $("#caseRoot");
    const packs = getCasePacks();
    const pack = getActivePack();
    if (!root) return;
    if (!pack) {
      const summaryZh = window.Q1_CASE_SUMMARIES_ZH?.[pack.id];
    const summaryZhHtml = summaryZh ? `
      <details class="card case-summary-zh" id="caseSummaryZh">
        <summary><strong>中文案情拆解 / Chinese case summary</strong><span>背景與任務 · 兩大問題 · 方案比較 · 建議與落實</span></summary>
        <div class="case-summary-body">
          <h3>一、背景與任務</h3>
          <p>${escapeHtml(summaryZh.roleTask)}</p>
          <h3>二、兩大核心問題</h3>
          <ul>${summaryZh.problems.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          <h3>三、方案比較</h3>
          <ul>${summaryZh.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
          <h3>四、建議與落實</h3>
          <p>${escapeHtml(summaryZh.recommend)}</p>
        </div>
      </details>` : "";

    root.innerHTML = `<div class="empty">未能載入 Data File 練習（data/*.js）。</div>`;
      return;
    }

    const task = pack.task || {};
    const model = pack.model || {};
    const learn = pack.learnPoints || [];

    const taskHtml = `<div class="card">
      <h2>TASK</h2>
      <p>${escapeHtml(task.role || "")}</p>
      <p class="muted" style="margin-bottom:6px">Using only the Data File below, you should:</p>
      <ol class="task-bullets">
        ${(task.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ol>
      <p class="doc-closing">${escapeHtml(task.note || "")}</p>
    </div>`;

    const docsHtml = (pack.docs || []).map(renderDoc).join("");

    const learnHtml = `<div class="card">
      <h2>學習重點（睇範例時注意）</h2>
      <ul class="learn-list">
        ${learn
          .map((b) => {
            const m = String(b).match(/^\*\*(.+?)\*\*(.*)$/);
            if (m) return `<li><strong>${escapeHtml(m[1])}</strong>${escapeHtml(m[2])}</li>`;
            return `<li>${escapeHtml(b)}</li>`;
          })
          .join("")}
      </ul>
    </div>`;

    const modelSections = (model.sections || [])
      .map(
        (s) =>
          `<div class="model-section"><h4>${escapeHtml(s.h)}</h4>${s.html}</div>`
      )
      .join("");

    const modelHtml = `<div class="card">
      <h2>範例 memo</h2>
      <p class="lede">完成作答後再開範例，對照分析、方案取捨與落實安排。</p>
      <div class="toolbar">
        <button type="button" class="btn primary" id="btnToggleModel">顯示範例</button>
      </div>
      <div class="model-wrap" id="modelWrap" hidden>
        ${pack.sortedNotes?.length ? `<section class="model-section"><h3>Step 1 — Sorted notes (0–5 min reference)</h3><ul>${pack.sortedNotes.map(note => `<li>${escapeHtml(note)}</li>`).join("")}</ul></section>` : ""}
        <div class="model-meta">
          <div><strong>To:</strong> ${escapeHtml(model.to || "")}</div>
          <div><strong>From:</strong> ${escapeHtml(model.from || "")}</div>
          <div><strong>Subject:</strong> ${escapeHtml(model.subject || "")}</div>
          <div><strong>Date:</strong> ${escapeHtml(model.date || "")}</div>
        </div>
        ${modelSections}
      </div>
    </div>`;

    const summaryZh = window.Q1_CASE_SUMMARIES_ZH?.[pack.id];
    const summaryZhHtml = summaryZh ? `
      <details class="card case-summary-zh" id="caseSummaryZh">
        <summary><strong>中文案情拆解 / Chinese case summary</strong><span>背景與任務 · 兩大問題 · 方案比較 · 建議與落實</span></summary>
        <div class="case-summary-body">
          <h3>一、背景與任務</h3>
          <p>${escapeHtml(summaryZh.roleTask)}</p>
          <h3>二、兩大核心問題</h3>
          <ul>${summaryZh.problems.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          <h3>三、方案比較</h3>
          <ul>${summaryZh.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
          <h3>四、建議與落實</h3>
          <p>${escapeHtml(summaryZh.recommend)}</p>
        </div>
      </details>` : "";

    const keyTerms = window.Q1_IMPORTANT_TERMS?.[pack.id];
    const keyTermsHtml = Array.isArray(keyTerms) && keyTerms.length ? `
      <details class="card key-terms-card" id="keyTermsCard" open>
        <summary><strong>核心政策詞彙（${keyTerms.length} 個）/ Key Policy Terms (${keyTerms.length})</strong><span>從本題 Data File 抽取・中英對照</span></summary>
        <ol class="key-terms-grid">
          ${keyTerms.map((t) => `<li><span class="key-term-en">${escapeHtml(t.en)}</span><span class="key-term-zh">${escapeHtml(t.zh)}</span></li>`).join("")}
        </ol>
      </details>` : "";

    root.innerHTML = `
      <div class="card case-hero">
        <div class="toolbar" style="margin-bottom:8px">
          <label class="select-wrap">題目（按溫習優先次序）
            <select id="caseSelect">${packs.map((p) => `<option value="${escapeHtml(p.id)}" ${p.id === pack.id ? "selected" : ""}>${escapeHtml(p.titleZh || p.title)}</option>`).join("")}</select>
          </label>
        </div>
        <h2>${escapeHtml(pack.title)}</h2>
        <p class="sub">${escapeHtml(pack.titleZh || "")}</p>
        <p class="lede" style="margin:0">${escapeHtml(pack.tip || "")}</p>
        <div class="chip-row" style="margin-top:10px">
          <span class="chip">500–800 words</span>
          <span class="chip">${(pack.docs || []).length} docs</span>
          <span class="chip">左 DF · 右作答</span>
        </div>
      </div>
      ${keyTermsHtml}
      ${taskHtml}
      <div class="practice-split">
        <div class="practice-pane practice-pane-df">
          <div class="card practice-pane-head" style="padding-bottom:8px">
            <h2>DATA FILE</h2>
            <p class="muted" style="margin:0">Sort → highlight → outline。唔好抄長段 background。</p>
          </div>
          <div class="practice-pane-scroll">
            ${docsHtml}
          </div>
        </div>
        <div class="practice-pane practice-pane-write">
          <div class="card practice-planning" id="planningRoot"></div>
          <div class="card practice-write-card">
            <h2>作答</h2>
            <p class="lede">空白格寫 memo。答卷存呢部裝置；寫完先睇下面範例。</p>
            <details class="practice-guide">
              <summary>
                <span><strong>Step-by-step timed session</strong><small>Task → sort → analyse → compare → recommend → draft → check</small></span>
              </summary>
              <div class="practice-guide-content">
                <p class="practice-guide-intro"><strong>Planning: 15 minutes maximum.</strong> Keep the Data File scan focused; use the remaining time to write and check.</p>
                <ol class="practice-steps">
                  <li><span class="practice-step-time">1 min</span><span><strong>Read the task</strong><small>Note your role, recipient, required outcome and delivery details.</small></span></li>
                  <li><span class="practice-step-time">5 min</span><span><strong>Sort the Data File</strong><small>Mark P1/P2 evidence, options, costs, constraints and objections. Drop irrelevant noise.</small></span></li>
                  <li><span class="practice-step-time">3 min</span><span><strong>Set out two problems</strong><small>For each: Problem → Evidence → Implication. Choose distinct problems.</small></span></li>
                  <li><span class="practice-step-time">4 min</span><span><strong>Compare the options</strong><small>Use common criteria: effectiveness, fiscal cost, feasibility/manpower and accessibility. Address objections inline.</small></span></li>
                  <li><span class="practice-step-time">2 min</span><span><strong>Choose and plan delivery</strong><small>Fix the lead, pilot and timing, resources, access measures, KPIs and review point.</small></span></li>
                  <li><span class="practice-step-time">53 / 73 min</span><span><strong>Draft the five-section memo</strong><small>Opening → two problem paragraphs → option comparison → recommendation bullets → closing.</small></span></li>
                  <li><span class="practice-step-time">2 min</span><span><strong>Final check</strong><small>Check logic first. Does the choice follow from the evidence and trade-offs? If it retains a drawback flagged earlier, address it or justify accepting it. Then check both problems are covered, the budget fits and delivery and review are clear.</small></span></li>
                </ol>
                <p class="practice-guide-foot">Use 53 minutes to draft in a 70-minute session, or 73 minutes in a 90-minute session. The planning and final-check slots stay the same.</p>
              </div>
            </details>
            <div class="timer-row">
              <div class="timer" id="timerDisplay" role="timer" aria-label="剩餘時間 / Time remaining">70:00</div>
              <button type="button" class="jre-ref-launch" data-jre-lookup data-jre-lookup-tab="bureaux" aria-haspopup="dialog" aria-controls="jre-ref-dialog">查局／詞彙</button>
              <div class="toolbar timer-controls" role="group" aria-label="計時控制 / Timer controls">
                <button type="button" class="btn primary" id="btnStart70">70 分</button>
                <button type="button" class="btn" id="btnStart90">90 分</button>
                <button type="button" class="btn" id="btnPause">暫停</button>
                <button type="button" class="btn" id="btnReset">重設</button>
              </div>
            </div>
            <label class="sr-only" for="answer">答卷</label>
            <textarea id="answer" placeholder="Opening → P1／P2 + implications → Options + objections → Recommend (who／when／KPI)"></textarea>
            <div class="toolbar">
              <button type="button" class="btn" id="btnCopyAnswer">複製答卷</button>
              <button type="button" class="btn" id="btnGoMark">去自評</button>
              <span class="count" id="wordCount">0 words</span>
            </div>
          </div>
        </div>
      </div>
      ${summaryZhHtml}
      ${modelHtml}
    `;

    const btn = $("#btnToggleModel");
    const wrap = $("#modelWrap");
    if (btn && wrap) {
      state.modelOpen = false;
      btn.addEventListener("click", () => {
        state.modelOpen = !state.modelOpen;
        wrap.hidden = !state.modelOpen;
        btn.textContent = state.modelOpen ? "隱藏範例" : "顯示範例";
      });
    }
    const sel = $("#caseSelect");
    if (sel) {
      sel.onchange = () => {
        state.caseId = sel.value;
        Q1Planning.selectDrill(state.caseId);
        stopPracticeTick();
        practiceRemain = 70 * 60;
        renderCase();
        toast("已換題");
      };
    }
    Q1Planning.mount($("#planningRoot"), pack.id);
    initPractice();
  }

  async function loadPhrases() {
    try {
      const res = await fetch("../vocab/data/q1_phrases.json?v=20261105c", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      state.q1 = {
        disclaimer: data.disclaimer || "",
        categories: data.categories || [],
        items: data.items || [],
      };
      renderPaperFilters();
      renderFilters();
      renderPhrases();
    } catch (e) {
      console.warn(e);
      $$(".stage-phrases").forEach((grid) => {
        grid.innerHTML = `<div class="empty">未能載入 Q1 句式庫（../vocab/data/q1_phrases.json）。</div>`;
        if (grid.getAttribute("data-stage") === "other") grid.hidden = false;
      });
      const grid = $("#q1Grid");
      if (grid) grid.innerHTML = `<div class="empty">未能載入 Q1 句式庫（../vocab/data/q1_phrases.json）。</div>`;
    }
  }



  let practiceRemain = 70 * 60;
  let practiceTick = null;

  function paintPracticeTimer() {
    const display = $("#timerDisplay");
    if (!display) return;
    const m = Math.floor(Math.max(0, practiceRemain) / 60);
    const s = Math.max(0, practiceRemain) % 60;
    display.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    display.classList.toggle("warn", practiceRemain <= 10 * 60 && practiceRemain > 5 * 60);
    display.classList.toggle("danger", practiceRemain <= 5 * 60);
  }

  function stopPracticeTick() {
    if (practiceTick) clearInterval(practiceTick);
    practiceTick = null;
  }

  function startPracticeTimer(mins) {
    stopPracticeTick();
    practiceRemain = mins * 60;
    paintPracticeTimer();
    practiceTick = setInterval(() => {
      practiceRemain -= 1;
      paintPracticeTimer();
      if (practiceRemain <= 0) {
        stopPracticeTick();
        toast("時間到 — 去自評清單打勾");
      }
    }, 1000);
  }

  function countWords(t) {
    const s = (t || "").trim();
    if (!s) return 0;
    return s.split(/\s+/).filter(Boolean).length;
  }

  function initPractice() {
    const answer = $("#answer");
    const countEl = $("#wordCount");
    if (!answer || !countEl) return;

    if (state.memoDraft === null) {
      try { state.memoDraft = localStorage.getItem(STORAGE_ANSWER) || ""; }
      catch { state.memoDraft = ""; toast("未能讀取草稿 / Draft storage unavailable"); }
    }
    answer.value = state.memoDraft;
    function syncCount() {
      countEl.textContent = `${countWords(answer.value)} words`;
    }
    answer.oninput = () => {
      state.memoDraft = answer.value;
      try { localStorage.setItem(STORAGE_ANSWER, answer.value); }
      catch { toast("草稿未儲存；請複製答卷 / Draft not saved; copy your answer"); }
      syncCount();
    };
    syncCount();

    JreReferenceLookup.mount({base: "../"});
    paintPracticeTimer();
    $("#btnStart70")?.addEventListener("click", () => startPracticeTimer(70));
    $("#btnStart90")?.addEventListener("click", () => startPracticeTimer(90));
    $("#btnPause")?.addEventListener("click", () => {
      if (practiceTick) {
        stopPracticeTick();
        toast("已暫停");
      } else if (practiceRemain > 0) {
        practiceTick = setInterval(() => {
          practiceRemain -= 1;
          paintPracticeTimer();
          if (practiceRemain <= 0) {
            stopPracticeTick();
            toast("時間到");
          }
        }, 1000);
        toast("繼續");
      }
    });
    $("#btnReset")?.addEventListener("click", () => {
      stopPracticeTick();
      practiceRemain = 70 * 60;
      paintPracticeTimer();
    });
    $("#btnCopyAnswer")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(answer.value);
        toast("已複製答卷");
      } catch {
        toast("複製失敗");
      }
    });
    $("#btnGoMark")?.addEventListener("click", () => {
      const markBtn = $$("#subnav button").find((b) => b.dataset.panel === "mark");
      markBtn?.click();
    });
  }

  function initMarks() {
    const checks = [...document.querySelectorAll("#checklist input")];
    const scoreEl = $("#markScore");
    if (!checks.length || !scoreEl) return;
    function loadMarks() {
      let saved = {};
      try {
        saved = JSON.parse(localStorage.getItem(STORAGE_MARKS) || "{}");
      } catch {}
      checks.forEach((c) => {
        c.checked = !!saved[c.dataset.k];
      });
      scoreEl.textContent = `${checks.filter((c) => c.checked).length} / ${checks.length}`;
    }
    function saveMarks() {
      const o = {};
      checks.forEach((c) => {
        o[c.dataset.k] = c.checked;
      });
      try { localStorage.setItem(STORAGE_MARKS, JSON.stringify(o)); }
      catch { toast("自評未儲存；請匯出備份 / Checklist not saved; export a backup"); }
      scoreEl.textContent = `${checks.filter((c) => c.checked).length} / ${checks.length}`;
    }
    checks.forEach((c) => c.addEventListener("change", saveMarks));
    $("#btnClearMarks")?.addEventListener("click", () => {
      checks.forEach((c) => {
        c.checked = false;
      });
      saveMarks();
    });
    loadMarks();
    JreBackup.mount({root: "#q1-backup", kind: "q1-checklist", key: STORAGE_MARKS,
      get: () => JreBackup.merge("q1-checklist", JSON.parse(localStorage.getItem(STORAGE_MARKS) || "{}"),
        Object.fromEntries(checks.map(c => [c.dataset.k, c.checked]))),
      refresh: loadMarks});
  }


  async function loadSharedFrames() {
    const root = document.getElementById("shared-frames");
    if (!root) return;
    const lists = root.querySelectorAll(".stage-frames");
    if (!lists.length) return;
    const src = root.getAttribute("data-shared-frames-source") || "../shared/shared-frames.json";
    try {
      const res = await fetch(src + "?v=20261105c", { cache: "no-store" });
      if (!res.ok) throw new Error("shared-frames HTTP " + res.status);
      const data = await res.json();
      const items = Array.isArray(data.items) ? data.items : [];
      const ledeEl = root.querySelector(".stage-shared-lede");
      if (ledeEl && data.lede && data.lede.zh) {
        ledeEl.textContent =
          String(data.lede.zh).trim() + " 每段：結構提示 → Shared frames → 對應句式。";
      }
      const stageOf = (it) => String((it && (it.q1_stage || it.stage)) || "").trim() || "other";
      const byStage = {};
      items.forEach((it) => {
        const st = stageOf(it);
        if (!byStage[st]) byStage[st] = [];
        byStage[st].push(it);
      });
      lists.forEach((list) => {
        const st = list.getAttribute("data-stage") || "";
        const group = byStage[st] || [];
        if (!group.length) {
          list.innerHTML = '<li class="muted">（暫無此段 Shared frames）</li>';
          return;
        }
        const localFrames = new Map(
          Array.from(list.querySelectorAll("[data-frame-id]"), (item) => [item.dataset.frameId, item.outerHTML])
        );
        list.innerHTML = group
          .map(
            (it) => localFrames.get(it.id) ??
              `<li>${escapeHtml(String(it.zh || "").trim())} / ${escapeHtml(String(it.en || "").trim())}</li>`
          )
          .join("");
      });
    } catch (err) {
      console.warn("shared-frames load failed; keeping empty stage lists", err);
    }
  }

  function initNav() {
    $$("#subnav button").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#subnav button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        $$(".panel").forEach((p) => p.classList.remove("active"));
        const panel = $(`#panel-${btn.dataset.panel}`);
        if (panel) panel.classList.add("active");
      });
    });
  }

  function init() {
    initNav();
    initMarks();
    renderCase();
    const search = $("#q1Search");
    if (search) search.addEventListener("input", renderPhrases);
    loadPhrases();
    loadSharedFrames();
  function applyHash(h) {
    const map = {
      frame: "structure",
      structure: "structure",
      "answer-frame": "structure",
      "timed-df": "structure",
      "shared-frames": "phrases",
      shared: "phrases",
      sharedframes: "phrases",
      phrases: "phrases",
      "phrase-tools": "phrases",
      starters: "phrases",
      "stage-opening": "phrases",
      "stage-problem": "phrases",
      "stage-options": "phrases",
      "stage-recommendation": "phrases",
      "stage-closing": "phrases",
      "example-measure-pairs": "tips",
      tips: "tips",
      case: "case",
      mark: "mark",
    };
    let name = map[h] || null;
    if (!name) {
      const el = document.getElementById(h);
      if (el) {
        const host = el.closest(".panel");
        name = host && host.id ? host.id.replace(/^panel-/, "") : "structure";
      }
    }
    if (!name) return;
    document.querySelectorAll("#subnav button").forEach((b) =>
      b.classList.toggle("active", b.dataset.panel === name)
    );
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    const panel = document.querySelector("#panel-" + name);
    if (panel) panel.classList.add("active");
    let targetId = h;
    if (h === "shared" || h === "sharedframes") targetId = "shared-frames";
    if (h === "phrases" || h === "starters") targetId = "phrases";
    const target = document.getElementById(targetId);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }
  (function bootHash() {
    const h = (location.hash || "").replace(/^#/, "");
    if (h) applyHash(h);
  })();
  window.addEventListener("hashchange", () => {
    const h = (location.hash || "").replace(/^#/, "");
    if (!h) return;
    applyHash(h);
  });

  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
