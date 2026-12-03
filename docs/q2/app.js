(() => {
  const STORAGE_ANSWER = "jre-q2-answer-v1";
  const STORAGE_DRILL = "jre-q2-drill-id-v1";

  const THEME_ZH = {
    "culture-tourism": "文化旅遊",
    education: "教育",
    "elderly-care": "安老與照顧",
    "environment-climate": "環境與氣候",
    finance: "金融與金融科技",
    governance: "公共管治",
    healthcare: "醫療衞生",
    "housing-land": "房屋與土地",
    innovation: "創科與產業",
    labour: "勞工保障",
    "national-development": "國家發展與大灣區",
    "northern-metropolis": "北部都會區",
    "poverty-welfare": "扶貧與福利",
    "transport-logistics": "運輸與物流",
    youth: "青年發展",
  };

  const DAI_PAI_DONG = {
    id: "sample-daipaidong",
    title_zh: "官方 sample · 大牌檔",
    prompt:
      "近年有意見認為，政府應加強規管街頭大牌檔／流動小販，以改善衛生、消防及市容；亦有人認為大牌檔是香港飲食文化一部分，應予保留甚至推廣，以鞏固「美食天堂」形象。\n\n請分析有關建議的利與弊，表明你是否支持加強規管，並提出具體措施或替代方法，以達致相關政策目標。",
    pros: [
      "加強衛生、消防及通道管理，減低公眾安全風險。",
      "劃一規管有助公平競爭，減少滋擾居民與商戶的投訴。",
      "市容改善或有利旅遊形象的「質感」。",
    ],
    cons: [
      "一刀切取締削弱街头飲食特色與基層生計。",
      "過度規管可能推高價格、減少平民美食選擇。",
      "執法成本高；若無配套安置，問題只會轉移。",
    ],
    measures: [
      "持牌＋指定區／時段經營；消防、排污、垃圾最低標準。",
      "試點「美食車／夜市專區」，用 KPI（投訴、衛生抽查、旅客評價）檢討。",
      "輔導轉型或安置檔位，保留代表性菜式作文化推廣。",
    ],
  };

  const $ = (sel) => document.querySelector(sel);
  const toast = (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1600);
  };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, "&#39;");
  }
  function listHtml(items, ordered) {
    if (!items || !items.length) return "";
    const tag = ordered ? "ol" : "ul";
    return `<${tag}>${items.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</${tag}>`;
  }
  function themeLabel(id) {
    return THEME_ZH[id] || id;
  }

  const STRUCTURE_SCROLL = {
    phrases: "q2-stages",
    "q2-stages": "q2-stages",
    "pair-kits": "pair-kits",
    "stage-position": "stage-position",
    "stage-arguments": "stage-arguments",
    "stage-rebuttal": "stage-rebuttal",
    "stage-recommend": "stage-recommend",
    "stage-balance": "stage-balance",
    "stage-close": "stage-close",
  };

  function showPanel(name) {
    if (name === "frame" || name === "phrases") name = "structure"; // legacy #frame / #phrases
    document.querySelectorAll("#subnav button").forEach((b) => {
      b.classList.toggle("active", b.dataset.panel === name);
    });
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    const panel = $(`#panel-${name}`);
    if (panel) panel.classList.add("active");
    if (name !== "bank") closeFlash();
  }

  function scrollIdFor(token) {
    if (!token || !Object.prototype.hasOwnProperty.call(STRUCTURE_SCROLL, token)) return null;
    return STRUCTURE_SCROLL[token];
  }

  function scrollToId(id) {
    if (!id) return;
    const target = document.getElementById(id);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  document.querySelectorAll("#subnav button").forEach((btn) => {
    btn.addEventListener("click", () => showPanel(btn.dataset.panel));
  });
  function hashPanel(h) {
    if (h === "frame" || scrollIdFor(h)) return "structure";
    return h;
  }

  function applyHash() {
    const h = (location.hash || "").replace(/^#/, "");
    if (h === "memory-guide") {
      showPanel("bank");
      scrollToId(h);
      return;
    }
    const known = new Set([
      "structure",
      "tips",
      "bank",
      "drill",
      "phrasebank",
      "frame",
      ...Object.keys(STRUCTURE_SCROLL),
    ]);
    if (!known.has(h)) return;
    showPanel(hashPanel(h));
    scrollToId(scrollIdFor(h));
  }

  applyHash();
  window.addEventListener("hashchange", applyHash);
  $("#tipsMemoryGuide")?.addEventListener("click", () => {
    if (location.hash === "#memory-guide") applyHash();
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-goto]");
    if (!a) return;
    e.preventDefault();
    const dest = a.dataset.goto;
    showPanel(dest);
    const hrefId = (a.getAttribute("href") || "").replace(/^#/, "");
    scrollToId(scrollIdFor(hrefId) || scrollIdFor(dest));
  });
  const linkToBank = $("#linkToBank");
  if (linkToBank) {
    linkToBank.addEventListener("click", (e) => {
      e.preventDefault();
      showPanel("bank");
    });
  }

  let briefsData = null;
  let openBriefs = new Set();
  let bankQuery = "";
  let drills = [DAI_PAI_DONG];
  let current = DAI_PAI_DONG;

  function briefMatches(brief) {
    const q = bankQuery.trim().toLowerCase();
    if (!q) return true;
    const factText = (brief.facts || []).flatMap((fact) => [fact.text, fact.text_en]).join(" ");
    const hay = [
      brief.title_zh,
      brief.title_en,
      brief.heading || "",
      brief.prompt,
      brief.stance,
      ...(brief.pros || []),
      ...(brief.cons || []),
      ...(brief.stance_points || []),
      ...(brief.measures || []),
      factText,
      brief.key_measure?.text_en || "",
      brief.fact_status || "",
      ...(brief.theme_ids || []).map(themeLabel),
      brief.sample_answer || "",
      brief.sample_note || "",
      ...(brief.vocab_phrases?.terms || []).flatMap((t) => [t.zh || "", t.en || ""]),
      ...(brief.vocab_phrases?.phrases || []).flatMap((p) => [p.zh || "", p.en || ""]),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  }

  function filteredBriefs() {
    if (!briefsData) return [];
    return briefsData.briefs.filter(briefMatches);
  }

  function trimScan(s, max) {
    const t = String(s || "").replace(/\s+/g, " ").trim();
    if (t.length <= max) return t;
    return t.slice(0, max - 1).trimEnd() + "…";
  }

  function scanFacts(facts) {
    const texts = (facts || [])
      .map((f) => (f && f.text) || "")
      .map((t) => t.trim())
      .filter(Boolean);
    const hard = texts.filter((t) => /\d/.test(t));
    const rest = texts.filter((t) => !/\d/.test(t));
    return [...hard, ...rest].slice(0, 3).map((t) => trimScan(t, 96));
  }

  function scanMeasures(measures) {
    return (measures || []).filter(Boolean).slice(0, 3).map((t) => trimScan(t, 88));
  }

  function themeHitsTitle(theme, title) {
    const parts = String(theme || "")
      .split(/[／/、]/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);
    return parts.some((p) => title.includes(p));
  }

  function buildQuickRefRows(briefs, quickRef) {
    const pool = (quickRef || []).map((r) => ({ ...r, used: false }));
    const assigned = new Array(briefs.length);
    briefs.forEach((b, i) => {
      const title = b.title_zh || b.title || "";
      const hit = pool.find((r) => !r.used && themeHitsTitle(r.theme, title));
      if (!hit) return;
      hit.used = true;
      assigned[i] = { n: b.n, theme: hit.theme, stance_one_liner: hit.stance_one_liner || "" };
    });
    briefs.forEach((b, i) => {
      if (assigned[i]) return;
      const title = b.title_zh || b.title || "";
      const hit = pool.find((r) => !r.used && r.n === b.n);
      const reserved = hit && briefs.some((other, j) =>
        !assigned[j] && j !== i && themeHitsTitle(hit.theme, other.title_zh || other.title || "")
      );
      if (hit && !reserved) {
        hit.used = true;
        assigned[i] = { n: b.n, theme: hit.theme, stance_one_liner: hit.stance_one_liner || "" };
      } else {
        assigned[i] = {
          n: b.n,
          theme: title,
          stance_one_liner: String(b.stance || "").replace(/\s+/g, " ").trim(),
        };
      }
    });
    return assigned;
  }

  function nestBlock(summary, innerHtml) {
    if (!innerHtml) return "";
    return `<details class="brief-nest"><summary>${summary}</summary><div class="brief-nest-body">${innerHtml}</div></details>`;
  }

  function factItemsHtml(facts, english = false) {
    return (facts || [])
      .map((fact) => {
        const text = String((english ? fact?.text_en : fact?.text) || "").trim();
        if (!text) return "";
        const url = String(fact?.url || "").trim();
        const linkLabel = english ? "Source" : "來源";
        const link = url
          ? `<br><a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${linkLabel} ↗</a>`
          : "";
        return `<li>${escapeHtml(text)}${link}</li>`;
      })
      .join("");
  }

  function englishFactsHtml(brief) {
    const facts = factItemsHtml(brief.facts, true);
    const measure = brief.key_measure?.text_en;
    if (!facts && !measure) return "";
    return `<details class="english-sample english-facts">
      <summary>重要資料 · <span lang="en-HK">Key facts in English</span></summary>
      <div class="english-sample-text" lang="en-HK">
        ${facts ? `<ul class="facts-list">${facts}</ul>` : ""}
        ${measure ? `<p><strong>Key measure</strong><br>${escapeHtml(measure)}</p>` : ""}
      </div>
    </details>`;
  }

  function factStatusHtml(brief) {
    const text = String((brief && brief.fact_status) || "").trim();
    if (!text) return "";
    return `<p class="fact-status"><span>狀態</span> ${escapeHtml(text)}</p>`;
  }

  function stageSection(className, title, body) {
    if (!String(body || "").trim()) return "";
    return `<div class="brief-section ${className}"><h4>${escapeHtml(title)}</h4>${body}</div>`;
  }

  function briefStagesHtml(brief) {
    const outline = brief.sampleOutline && typeof brief.sampleOutline === "object" ? brief.sampleOutline : {};
    const stanceBody = [
      brief.stance ? `<p class="brief-stance-label">${escapeHtml(brief.stance)}</p>` : "",
      listHtml(brief.stance_points, true),
      nestBlock("開首句", outline.stance ? `<p>${escapeHtml(outline.stance)}</p>` : ""),
    ].join("");
    const support = listHtml(brief.pros, false);
    const facts = factItemsHtml(brief.facts);
    const argumentBody = [
      support ? `<p class="brief-sub">支持論點</p>${support}` : "",
      facts ? `<p class="brief-sub">例子／硬數</p>${factStatusHtml(brief)}${englishFactsHtml(brief)}<ul class="facts-list">${facts}</ul>` : "",
      nestBlock("大綱理據", outline.arguments?.length ? listHtml(outline.arguments, true) : ""),
    ].join("");
    const cons = listHtml(brief.cons, false);
    const rebuttalBody = [
      cons ? `<p class="brief-sub">反方</p>${cons}` : "",
      outline.rebuttal
        ? `<p class="brief-sub">回應</p><p class="brief-rebuttal">${escapeHtml(outline.rebuttal)}</p>`
        : "",
    ].join("");
    const recommendBody = [
      listHtml(brief.measures, true),
      nestBlock(
        "大綱建議",
        outline.recommendations?.length ? listHtml(outline.recommendations, true) : ""
      ),
    ].join("");
    const closingBody = outline.closing
      ? `<p class="brief-closing">${escapeHtml(outline.closing)}</p>`
      : "";
    return [
      stageSection("stance", "立場", stanceBody),
      stageSection("arguments", "理據／例子", argumentBody),
      stageSection("rebuttal", "反駁", rebuttalBody),
      stageSection("recommend", "建議", recommendBody),
      stageSection("close", "短結", closingBody),
    ].join("");
  }

  function vocabPhrasesHtml(brief) {
    const vp = brief.vocab_phrases;
    if (!vp) return "";
    const terms = Array.isArray(vp.terms) ? vp.terms.filter((t) => t && (t.zh || t.en)) : [];
    const phrases = Array.isArray(vp.phrases) ? vp.phrases.filter((p) => p && (p.zh || p.en)) : [];
    if (!terms.length && !phrases.length) return "";
    const termsHtml = terms.length
      ? `<p class="brief-sub">核心詞彙 · Key Terms</p><ul class="vocab-terms-list">${terms
          .map(
            (t) =>
              `<li><span class="vocab-zh">${escapeHtml(t.zh || "")}</span><span class="vocab-en">${escapeHtml(t.en || "")}</span></li>`
          )
          .join("")}</ul>`
      : "";
    const phrasesHtml = phrases.length
      ? `<p class="brief-sub">高分句式 · Exam Phrases</p><ul class="vocab-phrases-list">${phrases
          .map(
            (p) =>
              `<li><p class="vocab-phrase-zh">${escapeHtml(p.zh || "")}</p><p class="vocab-phrase-en">${escapeHtml(p.en || "")}</p></li>`
          )
          .join("")}</ul>`
      : "";
    return `<details class="brief-nest brief-vocab">
      <summary>必識詞彙與句式（中英對照）</summary>
      <div class="brief-nest-body">
        ${termsHtml}
        ${phrasesHtml}
      </div>
    </details>`;
  }

  function englishSampleHtml(essay) {
    if (!essay) return "";
    const paragraphs = essay.split("\n\n").map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
    return `<details class="english-sample">
      <summary>英文版 / <span lang="en-HK">English version</span></summary>
      <div class="english-sample-text" lang="en-HK">${paragraphs}</div>
    </details>`;
  }

  function sampleHtml(brief) {
    if (!brief.sample_answer) return "";
    return `<details class="brief-nest">
      <summary>範文</summary>
      <div class="brief-nest-body">
        ${brief.sample_note ? `<p class="muted brief-sample-note">${escapeHtml(brief.sample_note)}</p>` : ""}
        <pre class="brief-sample">${escapeHtml(brief.sample_answer)}</pre>
        ${englishSampleHtml(brief.sample_answer_en)}
        <button type="button" class="btn btn-copy-sample" data-id="${escapeAttr(brief.id)}">複製範文</button>
      </div>
    </details>`;
  }

  function renderBriefs() {
    const list = $("#briefsList");
    const countEl = $("#bankCount");
    const sourcesEl = $("#briefsSources");
    if (!list) return;

    const briefs = filteredBriefs();
    renderMemoryGuide(briefs);
    if (!briefsData) {
      countEl.textContent = "題庫: —";
      list.innerHTML = `<div class="empty">無法載入 data/briefs.json</div>`;
      sourcesEl.hidden = true;
      return;
    }

    countEl.textContent = `題庫: ${briefs.length}`;
    list.innerHTML = "";
    if (!briefs.length) {
      list.innerHTML = `<div class="empty">沒有符合條件的項目。試試清空搜尋。</div>`;
      sourcesEl.hidden = true;
      return;
    }

    const frag = document.createDocumentFragment();
    briefs.forEach((brief) => {
      const open = openBriefs.has(brief.id);
      const card = document.createElement("article");
      card.className = "brief-card" + (open ? " open" : "");
      card.dataset.id = brief.id;

      const tags = (brief.theme_ids || [])
        .map((th) => `<span class="chip">${escapeHtml(themeLabel(th))}</span>`)
        .join("") + (brief.sample_answer
          ? `<span class="chip chip-sample">有範文</span>`
          : "");

      const factPreview = scanFacts(brief.facts);
      const statusLine = factStatusHtml(brief);
      const measurePreview = scanMeasures(brief.measures);
      const scanCols = [
        factPreview.length || statusLine
          ? `<div><h4>例子</h4>${statusLine}${
              factPreview.length
                ? `<ul>${factPreview.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
                : ""
            }</div>`
          : "",
        measurePreview.length
          ? `<div><h4>建議</h4><ul>${measurePreview.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul></div>`
          : "",
      ].join("");

      card.innerHTML = `
        <button type="button" class="brief-summary" aria-expanded="${open ? "true" : "false"}">
          <span class="brief-num">${brief.n}</span>
          <span class="brief-summary-text">
            <h3>${escapeHtml(brief.title_zh)}</h3>
            <div class="brief-en">${escapeHtml(brief.title_en || "")}</div>
          </span>
          <span class="brief-chev" aria-hidden="true">${open ? "收起" : "全文"} ▾</span>
        </button>
        <div class="brief-scan-wrap">
          <p class="scan-kicker">考試式題目</p>
          <p class="brief-prompt-preview">${escapeHtml(brief.prompt || "")}</p>
          <p class="scan-kicker">立場</p>
          <p class="brief-stance-one">${escapeHtml(brief.stance || "")}</p>
          ${scanCols ? `<div class="brief-scan">${scanCols}</div>` : ""}
          <div class="brief-tags">${tags}</div>
        </div>
        <div class="brief-body">
          ${briefStagesHtml(brief)}
          ${vocabPhrasesHtml(brief)}
          ${sampleHtml(brief)}
          <div class="brief-actions">
            <button type="button" class="btn primary btn-use-drill" data-id="${escapeAttr(brief.id)}">用呢題計時</button>
          </div>
        </div>`;

      card.querySelector(".brief-summary").addEventListener("click", () => {
        if (openBriefs.has(brief.id)) openBriefs.delete(brief.id);
        else openBriefs.add(brief.id);
        renderBriefs();
      });
      const copyBtn = card.querySelector(".btn-copy-sample");
      if (copyBtn) {
        copyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          copyText(brief.sample_answer || "", "已複製範文");
        });
      }
      card.querySelector(".btn-use-drill").addEventListener("click", (e) => {
        e.stopPropagation();
        const d = drills.find((x) => x.id === brief.id);
        if (d) {
          renderDrill(d);
          showPanel("drill");
          toast("已載入呢題 — 可以開始計時");
        }
      });
      frag.appendChild(card);
    });
    list.appendChild(frag);

    const sources = briefsData.sources || [];
    if (sources.length && !bankQuery.trim()) {
      sourcesEl.hidden = false;
      sourcesEl.innerHTML = `
        <h3>主要來源</h3>
        <ul class="link-list">
          ${sources
            .map(
              (s) =>
                `<li><a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`
            )
            .join("")}
        </ul>`;
    } else {
      sourcesEl.hidden = true;
      sourcesEl.innerHTML = "";
    }
  }

  function renderDrill(d) {
    current = d;
    try { localStorage.setItem(STORAGE_DRILL, d.id); } catch {}
    $("#drillSelect").value = d.id;
    const chips = [`<span class="chip">${escapeHtml(d.title_zh)}</span>`];
    if (d.sample_answer) chips.push('<span class="chip chip-sample">有範文</span>');
    $("#drillMeta").innerHTML = chips.join("");
    $("#drillPrompt").textContent = d.prompt;
    const lines = [];
    if (d.pros?.length) lines.push("利：\n- " + d.pros.join("\n- "));
    if (d.cons?.length) lines.push("弊：\n- " + d.cons.join("\n- "));
    if (d.measures?.length) lines.push("措施提示：\n- " + d.measures.join("\n- "));
    $("#drillHints").textContent = lines.join("\n\n") || "（呢題未有提示卡）";

    const sampleCard = $("#drillSampleCard");
    const sampleWrap = $("#drillSampleWrap");
    const sampleText = $("#drillSampleText");
    const sampleNote = $("#drillSampleNote");
    const sampleEnglish = $("#drillSampleEnglish");
    if (sampleEnglish) sampleEnglish.innerHTML = englishSampleHtml(d.sample_answer_en);
    const btnToggle = $("#btnToggleSample");
    if (sampleCard && sampleText) {
      if (d.sample_answer) {
        sampleCard.hidden = false;
        sampleText.textContent = d.sample_answer;
        if (sampleNote) {
          sampleNote.textContent = d.sample_note
            ? d.sample_note
            : "寫完先開。範文只係參考結構同語氣，唔好背。";
        }
        if (sampleWrap) sampleWrap.hidden = true;
        if (btnToggle) btnToggle.textContent = "顯示範文";
      } else {
        sampleCard.hidden = true;
        sampleText.textContent = "";
        if (sampleWrap) sampleWrap.hidden = true;
      }
    }
  }

  function fillSelect() {
    const sel = $("#drillSelect");
    sel.innerHTML = drills
      .map((d) => `<option value="${escapeAttr(d.id)}">${escapeHtml(d.title_zh)}</option>`)
      .join("");
    sel.onchange = () => {
      const d = drills.find((x) => x.id === sel.value) || drills[0];
      renderDrill(d);
    };
  }

  async function loadBriefs() {
    try {
      const res = await fetch("./data/briefs.json?v=20261203e", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (!Array.isArray(data?.briefs)) throw new Error("Missing briefs");
      briefsData = data;
      const extras = briefsData.briefs.map((b) => ({
        id: b.id,
        title_zh: b.title_zh || b.heading || b.id,
        prompt: b.prompt || "",
        pros: b.pros || [],
        cons: b.cons || [],
        measures: b.measures || [],
        sample_answer: b.sample_answer || "",
        sample_answer_en: b.sample_answer_en || "",
        sample_note: b.sample_note || "",
      }));
      drills = [DAI_PAI_DONG, ...extras.filter((b) => b.prompt)];
    } catch (e) {
      briefsData = null;
      drills = [DAI_PAI_DONG];
      toast("題庫未載入 — 用大牌檔 sample");
    }
    fillSelect();
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_DRILL); } catch {}
    const pick = drills.find((d) => d.id === saved) || drills[0];
    renderDrill(pick);
    renderBriefs();
    renderPairKits();
  }

  function memoryFactsTableHtml(brief) {
    const facts = (brief.facts || []).filter((f) => f && f.text).slice(0, 3);
    if (!facts.length) return "";
    const rows = facts
      .map((f) => {
        const src = f.url
          ? ` <a class="fact-link" href="${escapeAttr(f.url)}" target="_blank" rel="noopener">來源</a>`
          : "";
        return `<tr>
          <td data-label="必記 Fact">${escapeHtml(f.text)}${src}</td>
          <td data-label="可用分析／用途">${escapeHtml(f.use || "對應題目理據／建議")}</td>
        </tr>`;
      })
      .join("");
    return `<div class="memory-section">
      <p class="memory-block-label">2. 必記 Facts ＋ 可用分析／用途</p>
      <table class="memory-facts-table">
        <thead><tr><th scope="col">必記 Fact</th><th scope="col">可用分析／用途</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  }

  function memoryTermsHtml(brief) {
    const terms = (brief.vocab_phrases?.terms || [])
      .filter((t) => t && (t.zh || t.en))
      .slice(0, 5);
    if (!terms.length) return "";
    const items = terms
      .map(
        (t) =>
          `<li class="memory-term-chip"><span>${escapeHtml(t.zh || "")}</span> <span lang="en-HK">${escapeHtml(t.en || "")}</span></li>`
      )
      .join("");
    return `<div class="memory-section">
      <p class="memory-block-label">4. 實用 English Terms</p>
      <ul class="memory-terms">${items}</ul>
    </div>`;
  }

  function memoryRows(brief) {
    const { stance, arguments: reasons, rebuttal, recommendation, closing } = brief.memory || {};
    if (!Array.isArray(reasons) || reasons.length !== 2) return "";
    if (![stance, ...reasons, rebuttal, recommendation, closing].every((text) => typeof text === "string" && text.trim())) return "";
    return `<div class="memory-structured">
      <div class="memory-core">
        <span class="memory-block-label">1. 核心論點（最值得記）</span>
        <p>${escapeHtml(stance)}</p>
      </div>
      ${memoryFactsTableHtml(brief)}
      <div class="memory-section">
        <p class="memory-block-label">3. 完整五步答題線</p>
        <dl class="memory-rows">
          <div><dt>立場</dt><dd>見上「核心論點」（支持／反對＋必要條件）</dd></div>
          <div><dt>理據 1</dt><dd>${escapeHtml(reasons[0])}</dd></div>
          <div><dt>理據 2</dt><dd>${escapeHtml(reasons[1])}</dd></div>
          <div><dt>反駁</dt><dd>${escapeHtml(rebuttal)}</dd></div>
          <div><dt>建議</dt><dd>${escapeHtml(recommendation)}</dd></div>
          <div><dt>短結</dt><dd>${escapeHtml(closing)}</dd></div>
        </dl>
      </div>
      ${memoryTermsHtml(brief)}
    </div>`;
  }

  function renderMemoryGuide(briefs) {
    const list = $("#memory-guide-list");
    if (!list) return;
    const cards = new Map();
    for (const brief of briefs) {
      if (!brief.id || cards.has(brief.id)) continue;
      const rows = memoryRows(brief);
      if (!rows) continue;
      const label = `${brief.n}. ${brief.title_zh || brief.title || ""}`;
      cards.set(brief.id, `<details class="memory-card" data-id="${escapeAttr(brief.id)}"><summary>${escapeHtml(label)}</summary>${rows}</details>`);
    }

    list.innerHTML = cards.size
      ? Array.from(cards.values()).join("")
      : "<p>沒有符合條件的記憶卡。</p>";
    const heading = $("#memory-guide-title");
    if (heading) {
      heading.textContent = briefsData
        ? `五步答題｜${cards.size} 題記憶卡`
        : "五步答題｜記憶卡";
    }
  }

  function renderPairKits() {
    const el = document.getElementById("pair-kits-list");
    if (!el) return;
    const kits = briefsData && Array.isArray(briefsData.pair_kits) ? briefsData.pair_kits : [];
    if (!kits.length) {
      el.innerHTML = `<p class="muted">未能載入萬用例子↔措施。</p>`;
      return;
    }
    el.innerHTML = kits
      .map(
        (k) => `<article class="pair-kit">
          <span class="chip">${escapeHtml(k.theme || "")}</span>
          <p><strong>例</strong> ${escapeHtml(k.example || "")}</p>
          <p><strong>措施</strong> ${escapeHtml(k.measure || "")}</p>
          <p><strong>扣</strong> ${escapeHtml(k.tie || "")}</p>
        </article>`
      )
      .join("");
  }

  $("#bankSearch").addEventListener("input", () => {
    bankQuery = $("#bankSearch").value;
    renderBriefs();
  });
  $("#bankClear").addEventListener("click", () => {
    $("#bankSearch").value = "";
    bankQuery = "";
    renderBriefs();
  });

  /* 題庫閃卡 */
  const STORAGE_FLASH = "jre-q2-flash-v1";
  let flashIndex = 0;
  let flashFlipped = false;
  let flashMarks = {};
  try {
    flashMarks = JSON.parse(localStorage.getItem(STORAGE_FLASH) || "{}") || {};
  } catch {
    flashMarks = {};
  }

  function englishGloss(brief) {
    const titleEn = String(brief.title_en || "").trim();
    const headEn = String(brief.heading || "").split("·")[0].trim();
    const headIsEn = headEn && !/[\u4e00-\u9fff]/.test(headEn);
    if (titleEn && headIsEn && headEn !== titleEn && !headEn.includes(titleEn) && !titleEn.includes(headEn)) {
      return `${titleEn} · ${headEn}`;
    }
    return titleEn || (headIsEn ? headEn : "");
  }

  function flashDeck() {
    return (briefsData?.briefs || []).slice().sort((a, b) => (a.n || 0) - (b.n || 0));
  }

  function flashFullItems(items) {
    return (items || []).map((t) => String(t || "").trim()).filter(Boolean);
  }

  function flashBlock(zh, en, items) {
    if (!items.length) return "";
    return `<section class="flash-block"><h3>${zh} <span>${en}</span></h3><ul>${items
      .map((t) => `<li>${escapeHtml(t)}</li>`)
      .join("")}</ul></section>`;
  }

  function flashStanceBlock(brief, fallback) {
    const stance = String(brief.stance || fallback || "").trim();
    const points = flashFullItems(brief.stance_points);
    if (!stance && !points.length) return "";
    const pointsHtml = points.length
      ? `<ul>${points.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
      : "";
    return `<section class="flash-block"><h3>立場 <span>Stance</span></h3>${
      stance ? `<p class="flash-stance">${escapeHtml(stance)}</p>` : ""
    }${pointsHtml}</section>`;
  }

  function flashFactsBlock(brief) {
    const items = factItemsHtml(brief.facts);
    const status = factStatusHtml(brief);
    if (!items.length && !status) return "";
    return `<section class="flash-block"><h3>必記 <span>Facts</span></h3>${status}${
      items.length ? `<ul>${items}</ul>` : ""
    }</section>`;
  }

  function saveFlashMarks() {
    try { localStorage.setItem(STORAGE_FLASH, JSON.stringify(flashMarks)); } catch {}
  }

  function renderFlash() {
    const deck = flashDeck();
    const front = $("#flashFront");
    const back = $("#flashBack");
    const card = $("#flashCard");
    if (!front || !back || !card) return;
    if (!deck.length) {
      front.innerHTML = `<p>題庫未載入。</p>`;
      back.innerHTML = "";
      card.classList.remove("is-flipped");
      return;
    }
    if (flashIndex < 0) flashIndex = 0;
    if (flashIndex >= deck.length) flashIndex = deck.length - 1;
    const brief = deck[flashIndex];
    const rows = buildQuickRefRows(briefsData.briefs || [], briefsData.quick_ref || []);
    const row = rows.find((r) => r.n === brief.n);
    const stanceShort = (row && row.stance_one_liner) || brief.stance || "";
    const frontStance = stanceShort || brief.memory?.stance || "";
    const gloss = englishGloss(brief);
    const titleEn = String(brief.title_en || "").trim();
    const extraEn = gloss && gloss !== titleEn ? gloss : "";
    const mark = flashMarks[brief.id];
    const markChip =
      mark === "known"
        ? `<span class="chip">識</span>`
        : mark === "unknown"
          ? `<span class="chip chip-sample">未識</span>`
          : "";
    front.innerHTML = `
      <div class="flash-kicker">${brief.n} / ${deck.length} · 正面 ${markChip}</div>
      <h2>${escapeHtml(brief.title_zh || brief.title || "")}</h2>
      <p class="flash-en">${escapeHtml(titleEn || gloss || "")}</p>
      <p class="flash-kicker">中文題目</p>
      <p class="flash-prompt">${escapeHtml(brief.prompt || "")}</p>
      ${extraEn ? `<p class="flash-kicker">English</p><p class="flash-en">${escapeHtml(extraEn)}</p>` : ""}
      <p class="flash-tap">重點資料英文版喺背面。</p>
      <p class="flash-kicker">立場 · Stance</p>
      <p class="flash-stance">${escapeHtml(frontStance)}</p>
      <p class="flash-tap">點一下翻面</p>`;
    const memory = memoryRows(brief);
    back.innerHTML = `
      <div class="flash-kicker">${brief.n} / ${deck.length} · 背面 ${markChip}</div>
      <h2>${escapeHtml(brief.title_zh || "")}</h2>
      ${memory ? `<section class="flash-block"><h3>五步答題 · 記憶卡</h3>${memory}</section>` : flashFactsBlock(brief)}
      ${brief.sample_answer ? `<details class="flash-sample"><summary>閱讀範文</summary>${brief.sample_note ? `<p class="muted">${escapeHtml(brief.sample_note)}</p>` : ""}<div class="flash-sample-text">${escapeHtml(brief.sample_answer)}</div>${englishSampleHtml(brief.sample_answer_en)}</details>` : ""}
      ${englishFactsHtml(brief)}`;
    card.classList.toggle("is-flipped", flashFlipped);
    card.scrollTop = 0;
    card.setAttribute("aria-pressed", String(flashFlipped));
    $("#flashFlip")?.setAttribute("aria-pressed", String(flashFlipped));
    const progress = $("#flashProgress");
    if (progress) progress.textContent = `${flashIndex + 1} / ${deck.length}`;
    const deckMarks = deck.map((entry) => flashMarks[entry.id]);
    const knownN = deckMarks.filter((v) => v === "known").length;
    const unknownN = deckMarks.filter((v) => v === "unknown").length;
    const score = $("#flashScore");
    if (score) score.textContent = `識 ${knownN} · 未識 ${unknownN}`;
    const hint = $("#flashHint");
    if (hint) hint.textContent = flashFlipped ? "背面 · 再點返正面" : "正面 · 點卡片翻面";
    const prev = $("#flashPrev");
    const next = $("#flashNext");
    if (prev) prev.disabled = flashIndex === 0;
    if (next) next.disabled = flashIndex === deck.length - 1;
    $("#flashKnown")?.classList.toggle("is-on", mark === "known");
    $("#flashUnknown")?.classList.toggle("is-off", mark === "unknown");
  }

  function openFlash() {
    if (!flashDeck().length) {
      toast("題庫未載入");
      return;
    }
    flashFlipped = false;
    const overlay = $("#flashOverlay");
    if (overlay) overlay.hidden = false;
    renderFlash();
  }

  function closeFlash() {
    const overlay = $("#flashOverlay");
    if (overlay) overlay.hidden = true;
  }

  function stepFlash(delta) {
    const deck = flashDeck();
    const next = flashIndex + delta;
    if (next < 0 || next >= deck.length) return;
    flashIndex = next;
    flashFlipped = false;
    renderFlash();
  }

  function markFlash(kind) {
    const deck = flashDeck();
    const brief = deck[flashIndex];
    if (!brief) return;
    flashMarks[brief.id] = kind;
    saveFlashMarks();
    if (flashIndex < deck.length - 1) {
      flashIndex += 1;
      flashFlipped = false;
    }
    renderFlash();
  }

  function flipFlash() {
    flashFlipped = !flashFlipped;
    renderFlash();
  }

  const btnFlashcards = $("#btnFlashcards");
  if (btnFlashcards) btnFlashcards.addEventListener("click", openFlash);
  $("#flashClose")?.addEventListener("click", closeFlash);
  $("#flashFlip")?.addEventListener("click", flipFlash);
  $("#flashCard")?.addEventListener("click", (e) => {
    if (e.target.closest("a, details")) return;
    flipFlash();
  });
  $("#flashCard")?.addEventListener("keydown", (e) => {
    if (e.key !== " " && e.key !== "Enter") return;
    if (e.target.closest("a, details")) return;
    e.preventDefault();
    flipFlash();
  });
  $("#flashPrev")?.addEventListener("click", () => stepFlash(-1));
  $("#flashNext")?.addEventListener("click", () => stepFlash(1));
  $("#flashKnown")?.addEventListener("click", () => markFlash("known"));
  $("#flashUnknown")?.addEventListener("click", () => markFlash("unknown"));
  document.addEventListener("keydown", (e) => {
    if (window.JreReferenceLookup?.isOpen()) return;
    const overlay = $("#flashOverlay");
    if (!overlay || overlay.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeFlash();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepFlash(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepFlash(-1);
    }
  });


  // Sample below answer (Q1-style)
  const btnToggleSample = $("#btnToggleSample");
  if (btnToggleSample) {
    btnToggleSample.addEventListener("click", () => {
      const wrap = $("#drillSampleWrap");
      if (!wrap || !current.sample_answer) return;
      wrap.hidden = !wrap.hidden;
      btnToggleSample.textContent = wrap.hidden ? "顯示範文" : "隱藏範文";
    });
  }
  const btnCopySampleDrill = $("#btnCopySampleDrill");
  if (btnCopySampleDrill) {
    btnCopySampleDrill.addEventListener("click", () => {
      if (!current.sample_answer) return toast("呢題未有範文");
      copyText(current.sample_answer, "已複製範文");
    });
  }

  $("#btnShuffle").addEventListener("click", () => {
    if (drills.length < 2) return renderDrill(drills[0]);
    let next;
    do {
      next = drills[Math.floor(Math.random() * drills.length)];
    } while (next.id === current.id && drills.length > 1);
    renderDrill(next);
  });

  // Timer
  let remain = 70 * 60;
  let ticking = null;
  const display = $("#timerDisplay");
  function paintTimer() {
    const m = Math.floor(Math.max(0, remain) / 60);
    const s = Math.max(0, remain) % 60;
    display.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    display.classList.toggle("warn", remain <= 10 * 60 && remain > 5 * 60);
    display.classList.toggle("danger", remain <= 5 * 60);
  }
  function stopTick() {
    if (ticking) clearInterval(ticking);
    ticking = null;
  }
  function startTimer(mins) {
    stopTick();
    remain = mins * 60;
    paintTimer();
    ticking = setInterval(() => {
      remain -= 1;
      paintTimer();
      if (remain <= 0) {
        stopTick();
        toast("時間到");
      }
    }, 1000);
  }
  $("#btnStart").onclick = () => startTimer(70);
  $("#btnStart80").onclick = () => startTimer(80);
  $("#btnPause").onclick = () => {
    if (ticking) {
      stopTick();
      toast("已暫停");
    } else if (remain > 0) {
      ticking = setInterval(() => {
        remain -= 1;
        paintTimer();
        if (remain <= 0) {
          stopTick();
          toast("時間到");
        }
      }, 1000);
      toast("繼續");
    }
  };
  $("#btnReset").onclick = () => {
    stopTick();
    remain = 70 * 60;
    paintTimer();
  };
  paintTimer();

  const answer = $("#answer");
  try {
    answer.value = localStorage.getItem(STORAGE_ANSWER) || "";
  } catch {
    toast("未能讀取草稿 / Draft storage unavailable");
  }
  const countEl = $("#wordCount");
  function countChars(t) {
    return (t || "").replace(/\s/g, "").length;
  }
  function syncCount() {
    countEl.textContent = `${countChars(answer.value)} 字`;
  }
  answer.addEventListener("input", () => {
    try {
      localStorage.setItem(STORAGE_ANSWER, answer.value);
    } catch {
      toast("草稿未儲存；請複製答卷 / Draft not saved; copy your answer");
    }
    syncCount();
  });
  syncCount();

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
    } catch {
      toast("複製失敗");
    }
  }
  $("#btnCopyPrompt").onclick = () => copyText(current.prompt, "已複製題目");
  $("#btnCopyAnswer").onclick = () => copyText(answer.value, "已複製答卷");

  if (window.JreReferenceLookup) {
    JreReferenceLookup.mount({ base: "../" });
  }


  loadBriefs();
})();
