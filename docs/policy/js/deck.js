/* Policy revision deck. The shared stylesheet supplies the flip and deck layout. */
(() => {
  "use strict";

  function create({ getCards, renderFront, renderBack }) {
    const dialog = document.createElement("dialog");
    dialog.className = "jre-pf jre-pf-overlay policy-deck";
    dialog.setAttribute("aria-label", "政策閃卡 · Policy flashcards");
    dialog.innerHTML = `
      <div class="jre-pf-shell">
        <header class="jre-pf-top">
          <button type="button" class="jre-pf-icon-btn" data-pf="close" aria-label="關閉閃卡 · Close flashcards">✕</button>
          <div class="jre-pf-progress-wrap">
            <div class="jre-pf-progress-label" data-pf="progress" aria-live="polite"></div>
            <div class="jre-pf-progress-track" aria-hidden="true">
              <div class="jre-pf-progress-bar" data-pf="bar"></div>
            </div>
          </div>
          <div class="jre-pf-known-pill" data-pf="known"></div>
        </header>
        <div class="jre-pf-stage" data-pf="stage">
          <div class="jre-pf-flip-scene">
            <div class="jre-pf-flip-card" data-pf="card">
              <div class="jre-pf-flip-inner">
                <div class="jre-pf-face jre-pf-front" data-pf="front" tabindex="0"></div>
                <div class="jre-pf-face jre-pf-back" data-pf="back" tabindex="0"></div>
              </div>
            </div>
          </div>
          <div class="jre-pf-nav">
            <button type="button" class="jre-pf-btn" data-pf="prev">上一張</button>
            <button type="button" class="jre-pf-btn" data-pf="flip" autofocus>翻面 · Flip</button>
            <button type="button" class="jre-pf-btn" data-pf="next">下一張</button>
          </div>
          <div class="jre-pf-actions">
            <button type="button" class="jre-pf-btn jre-pf-btn-learn" data-pf="learn">還未懂</button>
            <button type="button" class="jre-pf-btn jre-pf-btn-know" data-pf="know">識</button>
          </div>
          <p class="jre-pf-swipe-hint">點卡翻面 · 左滑＝未懂 · 右滑＝識 · ←/→ 換卡</p>
        </div>
        <div class="jre-pf-summary" data-pf="summary" hidden>
          <h2 tabindex="-1" data-pf="complete">本輪完成</h2>
          <p class="jre-pf-summary-stats" data-pf="stats"></p>
          <div class="jre-pf-summary-actions">
            <button type="button" class="jre-pf-btn jre-pf-btn-know" data-pf="retry">再練未懂的</button>
            <button type="button" class="jre-pf-btn" data-pf="restart">全部重來</button>
            <button type="button" class="jre-pf-btn" data-pf="exit">返回列表</button>
          </div>
        </div>
      </div>`;
    document.body.append(dialog);
    const $ = (name) => dialog.querySelector(`[data-pf="${name}"]`);
    const surface = $("card");
    const front = $("front");
    const back = $("back");
    let cards = [];
    let index = 0;
    let flipped = false;
    let touch = null;
    let returnFocus = null;
    const known = new Set();
    const learning = new Set();

    function showSide(showBack) {
      flipped = showBack;
      surface.classList.toggle("is-flipped", showBack);
      front.inert = showBack;
      back.inert = !showBack;
      $("flip").setAttribute("aria-pressed", String(showBack));
      (showBack ? back : front).scrollTop = 0;
    }

    function render() {
      const card = cards[index];
      const done = cards.every(({ id }) => known.has(id) || learning.has(id));
      $("progress").textContent = `${index + 1} / ${cards.length}`;
      $("known").textContent = `識 ${known.size}`;
      $("bar").style.width = `${Math.round(known.size / cards.length * 100)}%`;
      $("stage").hidden = done;
      $("summary").hidden = !done;
      if (done) {
        $("stats").textContent = `本輪識 ${known.size} 張 · 未懂 ${learning.size} 張`;
        $("retry").hidden = !learning.size;
        $("complete").focus();
        return;
      }
      surface.dataset.id = card.id;
      front.innerHTML = renderFront(card);
      back.innerHTML = renderBack(card);
      showSide(false);
      $("prev").disabled = index === 0;
      $("next").disabled = index === cards.length - 1;
    }

    function open({ startId, deck = getCards() } = {}) {
      if (!deck.length) return false;
      cards = deck.slice();
      index = Math.max(0, cards.findIndex(({ id }) => id === startId));
      known.clear();
      learning.clear();
      if (!dialog.open) {
        returnFocus = document.activeElement;
        document.body.classList.add("jre-pf-active");
        dialog.showModal();
      }
      render();
      $("flip").focus({ preventScroll: true });
      return true;
    }

    function go(delta) {
      if (index + delta < 0 || index + delta >= cards.length) return;
      index += delta;
      render();
      if (document.activeElement.disabled) $("flip").focus();
    }

    function mark(isKnown) {
      const { id } = cards[index];
      (isKnown ? learning : known).delete(id);
      (isKnown ? known : learning).add(id);
      const next = cards.findIndex((card, i) => i > index && !known.has(card.id) && !learning.has(card.id));
      const first = cards.findIndex((card) => !known.has(card.id) && !learning.has(card.id));
      index = next >= 0 ? next : first >= 0 ? first : index;
      render();
    }

    $("close").addEventListener("click", () => dialog.close());
    $("exit").addEventListener("click", () => dialog.close());
    $("flip").addEventListener("click", () => showSide(!flipped));
    $("prev").addEventListener("click", () => go(-1));
    $("next").addEventListener("click", () => go(1));
    $("learn").addEventListener("click", () => mark(false));
    $("know").addEventListener("click", () => mark(true));
    $("restart").addEventListener("click", () => open());
    $("retry").addEventListener("click", () => open({ deck: cards.filter(({ id }) => learning.has(id)) }));

    dialog.addEventListener("close", () => {
      document.body.classList.remove("jre-pf-active");
      returnFocus?.focus({ preventScroll: true });
    });

    dialog.addEventListener("keydown", (event) => {
      if ($("stage").hidden || event.target.closest("a, details")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        go(event.key === "ArrowLeft" ? -1 : 1);
      } else if (event.code === "Space" && event.target.matches(".jre-pf-face")) {
        event.preventDefault();
        showSide(!flipped);
        (flipped ? back : front).focus({ preventScroll: true });
      }
    });

    surface.addEventListener("click", (event) => {
      if (!event.target.closest("a, details")) showSide(!flipped);
    });
    surface.addEventListener("touchstart", (event) => {
      touch = event.touches.length === 1 && !event.target.closest("a, details") ? event.touches[0] : null;
    }, { passive: true });
    surface.addEventListener("touchcancel", () => { touch = null; });
    surface.addEventListener("touchend", (event) => {
      if (!touch) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - touch.clientX;
      const dy = end.clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy)) {
        event.preventDefault();
        mark(dx > 0);
      }
    }, { passive: false });

    return { open, isActive: () => dialog.open };
  }

  window.JrePolicyDeck = { create };
})();
