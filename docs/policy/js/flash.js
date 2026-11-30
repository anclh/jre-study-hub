/**
 * Policy-tab 政策溫習卡. The Chinese Q2 bank supplies the card list and content.
 * Deep links: #flash, #bank-study, #flashcards.
 */
(() => {
  "use strict";

  const Q2_URL = "../q2/data/briefs.json";
  const ENGLISH_URL = "data/q2-english.json?v=20261127q2sync";
  const OPEN_HASHES = ["flash", "bank-study", "flashcards"];

  const $ = (s, el = document) => el.querySelector(s);

  let policyCardsData = undefined;
  let loadSettled = false;
  let loading = false;
  const openPolicyCards = new Set();
  let bankQuery = "";
  let bankFlash = null;

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, "&#39;");
  }

  function factBlob(facts) {
    return facts.flatMap(({ text, text_en }) => [text, text_en]).join("\n");
  }

  function cardMatches(card) {
    const q = bankQuery.trim().toLowerCase();
    if (!q) return true;
    const blob = [
      card.id,
      card.title_zh,
      card.title_en,
      card.prompt_zh,
      card.prompt_en,
      card.stance_zh,
      card.stance_en,
      ...(card.pros_zh || []),
      ...(card.pros_en || []),
      ...(card.cons_zh || []),
      ...(card.cons_en || []),
      ...(card.measures_zh || []),
      ...(card.measures_en || []),
      factBlob(card.facts),
      ...(card.theme_ids || []),
    ]
      .join("\n")
      .toLowerCase();
    return blob.includes(q);
  }

  function filteredPolicyCards() {
    if (!policyCardsData) return [];
    return (policyCardsData.cards || []).filter(cardMatches);
  }

  function bilingualBlock(zh, en, asList) {
    const z = Array.isArray(zh) ? zh : zh ? [zh] : [];
    const e = Array.isArray(en) ? en : en ? [en] : [];
    const n = Math.max(z.length, e.length);
    if (!n) return `<p class="muted">—</p>`;
    if (!asList) {
      const zhT = z[0] || "";
      const enT = e[0] || "";
      return `<div class="bilingual-pair"><p class="zh">${escapeHtml(zhT || enT)}</p>${
        zhT && enT ? `<p class="en" lang="en">${escapeHtml(enT)}</p>` : ""
      }</div>`;
    }
    let html = '<ul class="bilingual-list">';
    for (let i = 0; i < n; i++) {
      const zhT = z[i] || "";
      const enT = e[i] || "";
      html += `<li><span class="zh">${escapeHtml(zhT || enT)}</span>${
        zhT && enT ? `<span class="en" lang="en">${escapeHtml(enT)}</span>` : ""
      }</li>`;
    }
    html += "</ul>";
    return html;
  }

  function pairHtml(zh, en) {
    return `<span class="zh">${escapeHtml(zh)}</span>${
      en ? `<span class="en" lang="en">${escapeHtml(en)}</span>` : ""
    }`;
  }

  function sourceLabel(url) {
    const host = new URL(url).hostname;
    if (host === "hk01.com" || host.endsWith(".hk01.com")) return "香港01 · HK01";
    if (host.endsWith(".gov.hk")) return "政府來源 · Government source";
    return host.replace(/^www\./, "");
  }

  function httpsUrl(value) {
    if (typeof value !== "string") return null;
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function factsBilingual(facts) {
    if (!facts.length) return '<p class="muted">—</p>';
    return `<ul class="facts-list">${facts.map((fact) => {
      const sources = new Map();
      for (const source of Array.isArray(fact.urls) ? fact.urls : []) {
        const url = httpsUrl(source?.url);
        if (url) sources.set(url, source.label || sourceLabel(url));
      }
      const url = httpsUrl(fact.url);
      if (url && !sources.has(url)) sources.set(url, sourceLabel(url));
      const links = [...sources].map(([href, label]) =>
        `<a href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`
      ).join("");
      return `<li>${pairHtml(fact.text, fact.text_en)}${links ? `<div class="fact-links">${links}</div>` : ""}</li>`;
    }).join("")}</ul>`;
  }

  function measuresBilingual(card, omitKey = false) {
    const rows = card.measures_zh.map((zh, index) => {
      if (omitKey && index === card.keyMeasureIndex) return "";
      return `<li value="${index + 1}">${pairHtml(zh, card.measures_en[index])}</li>`;
    }).join("");
    return rows ? `<ol class="bilingual-list">${rows}</ol>` : "";
  }

  function keyMeasureHtml(card) {
    const index = card.keyMeasureIndex;
    if (index === -1) return "";
    return `<section class="policy-key-measure">
      <h4>重點措施 · Key measure</h4>
      <p>${pairHtml(card.measures_zh[index], card.measures_en[index])}</p>
    </section>`;
  }

  function setStatus(msg) {
    const el = $("#flashStatus");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = msg;
  }

  function renderPolicyCards() {
    const list = $("#briefsList");
    const countEl = $("#bankCount");
    const quickRef = $("#quickRef");
    const sourcesEl = $("#briefsSources");
    if (!list || !countEl) return;

    if (!policyCardsData) {
      countEl.textContent = "溫習卡: —";
      list.innerHTML = `<div class="empty">${
        loadSettled ? '暫時無法載入 Q2 題庫。<button type="button" class="btn" data-bank-retry>重試 · Retry</button>' : "載入政策溫習卡…"
      }</div>`;
      $("[data-bank-retry]", list)?.addEventListener("click", retryLoad);
      if (quickRef) quickRef.hidden = true;
      if (sourcesEl) sourcesEl.hidden = true;
      return;
    }

    const cards = filteredPolicyCards();
    countEl.textContent = `溫習卡: ${cards.length}`;
    list.innerHTML = "";
    if (!cards.length) {
      list.innerHTML = `<div class="empty">沒有符合條件的項目。試試清空搜尋。</div>`;
      if (quickRef) quickRef.hidden = true;
      if (sourcesEl) sourcesEl.hidden = true;
      return;
    }

    const entries = cards.map((card) => {
      const open = openPolicyCards.has(card.id);
      const el = document.createElement("article");
      el.className = "brief-card" + (open ? " open" : "");
      el.dataset.id = card.id;
      el.id = `q2-${card.id}`;

      const tags = (card.theme_ids || [])
        .map((th) => `<span class="chip">${escapeHtml(th)}</span>`)
        .join("");

      const stanceZh = card.stance_zh || "";
      const stanceEn = card.stance_en || "";

      el.innerHTML = `
        <div class="brief-summary-row">
          <button type="button" class="brief-summary" aria-expanded="${open ? "true" : "false"}">
            <span class="brief-num">${escapeHtml(card.n)}</span>
            <span class="brief-summary-text">
              <h3>${escapeHtml(card.title_zh || card.title_en || card.id)}</h3>
              <div class="brief-en">${escapeHtml(card.title_en || "")}</div>
              <p class="brief-stance-one"><span class="zh">${escapeHtml(stanceZh)}</span>${
                stanceZh && stanceEn && stanceZh !== stanceEn
                  ? `<span class="en">${escapeHtml(stanceEn)}</span>`
                  : ""
              }</p>
              <div class="brief-tags">${tags}</div>
            </span>
            <span class="brief-chev" aria-hidden="true">▾</span>
          </button>
          <button type="button" class="brief-flash-btn" data-flash-id="${escapeAttr(card.id)}" title="由此題開閃卡" aria-label="閃卡">閃</button>
        </div>
        <div class="brief-body">
          <div class="brief-section">
            <h4>考試式題目</h4>
            ${bilingualBlock(card.prompt_zh, card.prompt_en)}
          </div>
          ${keyMeasureHtml(card)}
          <div class="brief-section">
            <h4>必記事實 · Key facts</h4>
            ${factsBilingual(card.facts)}
          </div>
          <div class="brief-section pros">
            <h4>利 · Pros</h4>
            ${bilingualBlock(card.pros_zh, card.pros_en, true)}
          </div>
          <div class="brief-section cons">
            <h4>弊 · Cons</h4>
            ${bilingualBlock(card.cons_zh, card.cons_en, true)}
          </div>
          <div class="brief-section stance">
            <h4>建議立場 · Stance</h4>
            ${bilingualBlock(stanceZh, stanceEn)}
          </div>
          <div class="brief-section">
            <h4>${card.keyMeasureIndex === -1 ? "措施 · Measures" : "其他措施 · Other measures"}</h4>
            ${measuresBilingual(card, true) || '<p class="muted">—</p>'}
          </div>
          <div class="brief-actions">
            <button type="button" class="btn primary brief-open-flash" data-flash-id="${escapeAttr(card.id)}">閃卡溫習此題</button>
          </div>
        </div>`;

      const summary = el.querySelector(".brief-summary");
      summary.addEventListener("click", () => {
        const isOpen = el.classList.toggle("open");
        if (isOpen) openPolicyCards.add(card.id);
        else openPolicyCards.delete(card.id);
        summary.setAttribute("aria-expanded", String(isOpen));
      });
      el.querySelectorAll("[data-flash-id]").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          openBankFlash(btn.getAttribute("data-flash-id"));
        });
      });
      return { theme: card.theme_ids?.[0], card: el };
    });
    window.JrePolicyGroups.render(list, entries, { lang: "zh", expandMatches: Boolean(bankQuery.trim()) });

    const qr = policyCardsData.quick_ref || [];
    if (quickRef) {
      if (qr.length && !bankQuery.trim()) {
        quickRef.hidden = false;
        quickRef.innerHTML = `
          <h3>速查表（練筆前 30 秒）</h3>
          <table>
            <thead><tr><th>#</th><th>主題</th><th>一句立場</th></tr></thead>
            <tbody>
              ${qr
                .map((r) => {
                  const theme = r.theme_zh
                    ? `<span class="zh">${escapeHtml(r.theme_zh)}</span><span class="en">${escapeHtml(r.theme || "")}</span>`
                    : escapeHtml(r.theme || "");
                  const stance = r.stance_one_liner_zh
                    ? `<span class="zh">${escapeHtml(r.stance_one_liner_zh)}</span><span class="en">${escapeHtml(r.stance_one_liner || "")}</span>`
                    : escapeHtml(r.stance_one_liner || "");
                  return `<tr><td>${escapeHtml(r.n)}</td><td>${theme}</td><td>${stance}</td></tr>`;
                })
                .join("")}
            </tbody>
          </table>`;
      } else {
        quickRef.hidden = true;
        quickRef.innerHTML = "";
      }
    }

    const sources = policyCardsData.sources || [];
    if (sourcesEl) {
      if (sources.length && !bankQuery.trim()) {
        sourcesEl.hidden = false;
        sourcesEl.innerHTML = `
          <h3>主要來源</h3>
          <ul>${sources
            .map(
              (s) =>
                `<li><a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`
            )
            .join("")}</ul>`;
      } else {
        sourcesEl.hidden = true;
        sourcesEl.innerHTML = "";
      }
    }
  }

  function openBankFlash(startId) {
    if (!policyCardsData) {
      setStatus(loadSettled ? "暫時無法載入 Q2 題庫 · Q2 bank unavailable" : "載入溫習卡…");
      return;
    }
    if (!bankFlash) {
      bankFlash = window.JrePolicyDeck.create({
        getCards: filteredPolicyCards,
        renderFront: flashFront,
        renderBack: flashBack,
      });
    }
    setStatus("");
    const ok = bankFlash.open(startId ? { startId } : {});
    if (!ok) setStatus("沒有可溫習的卡");
  }

  function flashFront(card) {
    return `<div class="jre-pf-theme">
      <div class="jre-pf-theme-zh">${escapeHtml(card.title_zh || card.title_en || card.id)}</div>
      <div class="jre-pf-theme-en" lang="en">${escapeHtml(card.title_en)}</div>
    </div>
    <div class="jre-pf-prompt-block">
      <h4>考試式題目 · Exam prompt</h4>
      ${bilingualBlock(card.prompt_zh, card.prompt_en)}
    </div>
    <div class="jre-pf-stance-front">
      <div class="label">建議立場 · Stance</div>
      ${bilingualBlock(card.stance_zh, card.stance_en)}
    </div>`;
  }

  function flashBack(card) {
    const measures = measuresBilingual(card, true);
    return `${keyMeasureHtml(card)}
      <section class="jre-pf-sec">
        <h4>必記事實 · Key facts</h4>
        ${factsBilingual(card.facts)}
      </section>
      <section class="jre-pf-sec pros">
        <h4>利 · Pros</h4>
        ${bilingualBlock(card.pros_zh, card.pros_en, true)}
      </section>
      <section class="jre-pf-sec cons">
        <h4>弊 · Cons</h4>
        ${bilingualBlock(card.cons_zh, card.cons_en, true)}
      </section>
      <section class="jre-pf-sec stance">
        <h4>建議立場 · Stance</h4>
        ${bilingualBlock(card.stance_zh, card.stance_en)}
      </section>
      ${measures ? `<section class="jre-pf-sec">
        <h4>${card.keyMeasureIndex === -1 ? "措施 · Measures" : "其他措施 · Other measures"}</h4>
        ${measures}
      </section>` : ""}`;
  }

  async function loadJson(url) {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }

  async function loadPolicyCards() {
    if (loading) return;
    loading = true;
    try {
      const [q2, english] = await Promise.all([
        loadJson(Q2_URL),
        loadJson(ENGLISH_URL).catch(() => ({})),
      ]);
      if (!Array.isArray(q2?.briefs) || !q2.briefs.length) throw new Error("Missing Q2 briefs");
      const cards = q2.briefs.map((brief) => {
        const notes = english?.[brief.id] || {};
        const measures = brief.measures || notes.measures_zh || [];
        const key = brief.key_measure;
        const keyMeasureIndex = Number.isInteger(key?.index) && measures[key.index] &&
          typeof key.text_en === "string" && key.text_en.trim() ? key.index : -1;
        const facts = (brief.facts || [])
          .map((fact) => typeof fact === "string" ? { text: fact } : fact)
          .filter((fact) => fact?.text);
        return {
          id: brief.id,
          n: brief.n,
          title_zh: brief.title_zh || brief.title,
          title_en: brief.title_en,
          theme_ids: brief.theme_ids,
          prompt_zh: brief.prompt,
          prompt_en: notes.prompt,
          stance_zh: brief.stance || notes.stance_zh,
          stance_en: notes.stance,
          pros_zh: brief.pros || notes.pros_zh,
          cons_zh: brief.cons || notes.cons_zh,
          measures_zh: measures,
          measures_en: measures.map((_, index) => index === keyMeasureIndex ? key.text_en : ""),
          keyMeasureIndex,
          facts,
        };
      });
      const quick_ref = cards.map((card) => ({
        n: card.n,
        theme_zh: card.title_zh,
        theme: card.title_en,
        stance_one_liner_zh: card.stance_zh,
        stance_one_liner: card.stance_en,
      }));
      const sources = (q2.sources || []).filter((source) => /^https:\/\//i.test(source.url));
      policyCardsData = { cards, quick_ref, sources };
      setStatus("");
    } catch (err) {
      console.warn("policy-cards load failed", err);
      policyCardsData = null;
    } finally {
      loading = false;
      loadSettled = true;
      renderPolicyCards();
    }
  }

  function retryLoad() {
    loadSettled = false;
    setStatus("");
    renderPolicyCards();
    loadPolicyCards().then(applyHash);
  }

  function hashName() {
    return (location.hash || "").replace(/^#/, "");
  }

  function applyHash() {
    const h = hashName();
    if (h.startsWith("q2-")) {
      const card = document.getElementById(h);
      if (!card) return;
      card.closest(".policy-group")?.setAttribute("open", "");
      const summary = card.querySelector(".brief-summary");
      if (summary?.getAttribute("aria-expanded") === "false") summary.click();
      requestAnimationFrame(() => card.scrollIntoView({ block: "center" }));
      return;
    }
    if (OPEN_HASHES.indexOf(h) === -1) return;
    const target = document.getElementById("flash");
    if (target) target.scrollIntoView({ block: "start" });
    if (policyCardsData && !bankFlash?.isActive()) openBankFlash();
  }

  function init() {
    const bankSearch = $("#bankSearch");
    if (bankSearch) {
      bankSearch.addEventListener("input", () => {
        bankQuery = bankSearch.value || "";
        renderPolicyCards();
      });
    }
    const bankClear = $("#bankClear");
    if (bankClear) {
      bankClear.addEventListener("click", () => {
        if (bankSearch) bankSearch.value = "";
        bankQuery = "";
        renderPolicyCards();
        if (bankSearch) bankSearch.focus();
      });
    }
    $("#btnBankFlash")?.addEventListener("click", () => openBankFlash());
    window.addEventListener("hashchange", applyHash);
    loadPolicyCards().then(applyHash);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
