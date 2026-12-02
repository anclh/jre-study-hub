/* Four planning notes per stable drill ID. Never reads/writes memo or marks keys. */
(() => {
  'use strict';
  const PREFIX = 'jre-q1-plan-v1:';
  const ACTIVE = 'jre-q1-plan-active-v1';
  const fields = [
    {id: 'sort', title: 'Sort the Data File (0–5 minutes)', cue: 'Role / audience / task; P1/P2 problems and evidence; Opt options, cost, time and benefits; Obj/Con objections and constraints; Rec delivery, pilot and KPIs.'},
    {id: 'problems', title: 'Identify Problems & Implications', cue: 'Two distinct, nonoverlapping problems. For each: Problem → Evidence → Interpretation → Implication. Impact on users, public funds or the system; why government action is needed.'},
    {id: 'options', title: 'Compare Options', cue: 'Use the prompt’s criteria; otherwise choose decisive effectiveness, fiscal cost, feasibility/manpower and acceptance/accessibility criteria. Compare tradeoffs, justify your choice and address objections inline.'},
    {id: 'recommend', title: 'Recommend & Close', cue: 'Preferred option; Who; When / Pilot; Resources; Complementary measures; KPIs / Review（P1 結果＋P2 結果＋執行／質素 → 基線 → 檢討 → 擴展條件｜P1 outcome + P2 outcome + delivery/quality → baseline → review → expansion conditions）. End with a brief memo-appropriate closing.'}
  ];
  const cache = new Map();
  const empty = () => Object.fromEntries(fields.map(f => [f.id, '']));
  const keyFor = id => PREFIX + encodeURIComponent(id);
  function validate(value, id) {
    return value && value.version === 1 && value.drillId === id &&
      value.notes && typeof value.notes === 'object' && !Array.isArray(value.notes) &&
      Object.keys(value.notes).length === fields.length &&
      fields.every(f => Object.hasOwn(value.notes, f.id) && typeof value.notes[f.id] === 'string');
  }
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const entry = {notes: empty(), error: '', writable: true};
    try {
      const raw = localStorage.getItem(keyFor(id));
      if (raw !== null) {
        const value = JSON.parse(raw);
        if (!validate(value, id)) throw new Error('incompatible');
        entry.notes = Object.fromEntries(fields.map(f => [f.id, value.notes[f.id]]));
      }
    } catch (error) {
      entry.error = '未能讀取本題規劃；仍可輸入，請自行複製備份 / Could not load this plan; you can type and copy your notes.';
      // Preserve unreadable or incompatible stored data rather than replacing it.
      entry.writable = false;
    }
    cache.set(id, entry);
    return entry;
  }
  function save(id, field, text) {
    if (!fields.some(f => f.id === field) || typeof text !== 'string') throw new Error('Invalid planning field');
    const entry = load(id);
    entry.notes[field] = text; // In-memory copy survives topic switches even when storage fails.
    if (!entry.writable) return entry.error;
    try {
      localStorage.setItem(keyFor(id), JSON.stringify({version: 1, drillId: id, notes: entry.notes}));
      return '本題規劃已儲存在這個瀏覽器 / Plan saved for this drill in this browser.';
    } catch {
      return '規劃未儲存；仍可輸入，離開前請複製筆記 / Plan not saved; keep typing and copy your notes before leaving.';
    }
  }
  function activeDrill() {
    try { return localStorage.getItem(ACTIVE) || null; } catch { return null; }
  }
  function selectDrill(id) {
    try { localStorage.setItem(ACTIVE, id); } catch {} // Selection failure must never block the drill.
  }
  function buildPlanningCheck(drillId, fieldId, items) {
    if (!Array.isArray(items) || !items.length) return null;
    const details = document.createElement('details');
    details.className = 'planning-quick-check';
    details.dataset.planCheck = fieldId;
    const summary = document.createElement('summary');
    const title = document.createElement('strong');
    title.textContent = '選擇題＋填空題 / Quick check';
    const meta = document.createElement('span');
    meta.textContent = `${items.length} 題 · 先答，再睇解釋 / Answer before viewing feedback`;
    summary.append(title, meta);
    const body = document.createElement('div');
    body.className = 'quick-check-body';
    items.forEach((item, index) => {
      const box = document.createElement('fieldset');
      box.className = 'quick-question';
      const legend = document.createElement('legend');
      legend.textContent = `${index + 1}. ${item.question}`;
      box.append(legend);
      let blankInput = null;
      const radioName = `plan-quick-${drillId}-${fieldId}-${index}`;
      if (item.type === 'choice') {
        const opts = document.createElement('div');
        opts.className = 'quick-options';
        item.options.forEach((option, choice) => {
          const label = document.createElement('label');
          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = radioName;
          radio.value = String(choice);
          const span = document.createElement('span');
          span.textContent = option;
          label.append(radio, ' ', span);
          opts.append(label);
        });
        box.append(opts);
      } else {
        const label = document.createElement('label');
        label.className = 'quick-blank-label';
        label.textContent = 'Fill in the blank / 填空 ';
        blankInput = document.createElement('input');
        blankInput.type = 'text';
        blankInput.autocomplete = 'off';
        blankInput.className = 'quick-blank';
        blankInput.setAttribute('aria-label', item.question);
        label.append(blankInput);
        box.append(label);
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn quick-check-button';
      btn.textContent = '核對答案 / Check';
      const feedback = document.createElement('p');
      feedback.className = 'quick-feedback';
      feedback.setAttribute('role', 'status');
      feedback.setAttribute('aria-live', 'polite');
      feedback.hidden = true;
      btn.addEventListener('click', () => {
        const answer = item.type === 'choice'
          ? box.querySelector('input[type="radio"]:checked')?.value
          : blankInput?.value.trim();
        if (!answer) {
          feedback.textContent = '請先作答 / Choose or type an answer first.';
        } else {
          const correct = item.type === 'choice'
            ? Number(answer) === item.answer
            : item.answers.some(accepted => accepted.toLowerCase() === answer.toLowerCase());
          const model = item.type === 'choice' ? item.options[item.answer] : item.model;
          feedback.textContent = `${correct ? '答對 / Correct.' : `再諗一諗 / Review this. Answer: ${model}.`} ${item.explain}`;
        }
        feedback.hidden = false;
      });
      box.append(btn, feedback);
      body.append(box);
    });
    details.append(summary, body);
    return details;
  }
  function mount(root, id) {
    const entry = load(id);
    root.replaceChildren();
    const drillChecks = globalThis.Q1_PLANNING_CHECKS?.[id];
    const hasChecks = Boolean(drillChecks && fields.some(f => Array.isArray(drillChecks[f.id]) && drillChecks[f.id].length));
    const title = document.createElement('h2'); title.textContent = 'Data File planning'; root.append(title);
    const note = document.createElement('p'); note.className = 'muted';
    note.textContent = hasChecks
      ? '先按四步完成選擇題同填空題，再寫下方完整 memo。 / Complete the four-step Quick checks, then draft the full memo below.'
      : '先填四欄筆記，再寫下方完整 memo。每題分開保存在這個瀏覽器；不會自動同步。 / Plan in four sections, then draft the full memo below. Notes are saved per drill in this browser, without automatic sync.';
    root.append(note);
    const status = document.createElement('p'); status.className = 'planning-status muted';
    status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    status.textContent = entry.error;
    fields.forEach((field, index) => {
      const section = document.createElement('section'); section.className = 'planning-section';
      const heading = document.createElement('h3');
      const checkEl = buildPlanningCheck(id, field.id, drillChecks?.[field.id]);
      const cue = document.createElement('p'); cue.id = `plan-${field.id}-cue`; cue.textContent = field.cue;
      if (checkEl) {
        heading.textContent = `${index + 1}. ${field.title}`;
        section.append(heading, cue, checkEl);
      } else {
        const label = document.createElement('label'); label.htmlFor = `plan-${field.id}`;
        label.textContent = `${index + 1}. ${field.title}`; heading.append(label);
        const input = document.createElement('textarea'); input.id = `plan-${field.id}`;
        input.dataset.planField = field.id; input.rows = 4;
        input.setAttribute('aria-describedby', cue.id); input.placeholder = 'Your planning notes…';
        input.value = entry.notes[field.id];
        input.addEventListener('input', () => { status.textContent = save(id, field.id, input.value); });
        section.append(heading, cue, input);
      }
      root.append(section);
    });
    if (!hasChecks) root.append(status);
  }
  globalThis.Q1Planning = {fields, keyFor, load, save, activeDrill, selectDrill, mount};
})();
