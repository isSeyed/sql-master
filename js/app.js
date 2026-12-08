// SQL Master — Zero-Jump Animated Pure SQL Drill App (50 Queries, Lessons 1–8)

import { TOPICS, DRILLS } from './drills.js';
import { initSqlEngine, evaluateDrill } from './engine.js';

const STORAGE_KEY = 'sql_queries_l1_l8_v3';
const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const REDUCED_MOTION = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const SHORTCUTS = [
  { label: 'CREATE DATABASE', insert: 'CREATE DATABASE ' },
  { label: 'CREATE TABLE', insert: 'CREATE TABLE ' },
  { label: 'DROP DATABASE', insert: 'DROP DATABASE ' },
  { label: 'DROP TABLE', insert: 'DROP TABLE ' },
  { label: 'ALTER TABLE', insert: 'ALTER TABLE ' },
  { label: 'ALTER DATABASE', insert: 'ALTER DATABASE ' },
  { label: 'IF NOT EXISTS', insert: 'IF NOT EXISTS ' },
  { label: 'IF EXISTS', insert: 'IF EXISTS ' },
  { label: 'ADD COLUMN', insert: 'ADD COLUMN ' },
  { label: 'DROP COLUMN', insert: 'DROP COLUMN ' },
  { label: 'RENAME COLUMN', insert: 'RENAME COLUMN ' },
  { label: 'RENAME TO', insert: 'RENAME TO ' },
  { label: 'MODIFY COLUMN', insert: 'MODIFY COLUMN ' },
  { label: 'CHANGE COLUMN', insert: 'CHANGE COLUMN ' },
  { label: 'TO', insert: 'TO ' },
  { label: 'AFTER', insert: 'AFTER ' },
  { label: 'PRIMARY KEY', insert: 'PRIMARY KEY' },
  { label: 'AUTO_INCREMENT', insert: 'AUTO_INCREMENT' },
  { label: 'NOT NULL', insert: 'NOT NULL' },
  { label: 'UNIQUE', insert: 'UNIQUE' },
  { label: 'DEFAULT', insert: 'DEFAULT ' },
  { label: 'INT', insert: 'INT' },
  { label: 'BIGINT', insert: 'BIGINT' },
  { label: 'SMALLINT', insert: 'SMALLINT' },
  { label: 'TINYINT', insert: 'TINYINT' },
  { label: 'UNSIGNED', insert: 'UNSIGNED' },
  { label: 'VARCHAR()', insert: 'VARCHAR()', offset: -1 },
  { label: 'CHAR()', insert: 'CHAR()', offset: -1 },
  { label: 'TEXT', insert: 'TEXT' },
  { label: 'DECIMAL()', insert: 'DECIMAL()', offset: -1 },
  { label: 'BOOLEAN', insert: 'BOOLEAN' },
  { label: 'DATE', insert: 'DATE' },
  { label: 'DATETIME', insert: 'DATETIME' },
  { label: 'ENUM()', insert: 'ENUM()', offset: -1 },
  { label: 'CHARACTER SET', insert: 'CHARACTER SET ' },
  { label: 'COLLATE', insert: 'COLLATE ' },
  { label: 'utf8mb4', insert: 'utf8mb4' },
  { label: 'utf8mb4_unicode_ci', insert: 'utf8mb4_unicode_ci' },
  { label: 'SHOW DATABASES', insert: 'SHOW DATABASES' },
  { label: 'SHOW TABLES', insert: 'SHOW TABLES' },
  { label: 'USE', insert: 'USE ' },
  { label: 'DESCRIBE', insert: 'DESCRIBE ' },
  { label: '()', insert: '()', offset: -1 },
  { label: ',', insert: ', ' },
  { label: "''", insert: "''", offset: -1 },
  { label: ';', insert: ';' }
];

// ---------- State ----------
let saved = loadState();
let topicFilter = 'all'; // 'all' | 3..8
let currentDrillId = findFirstUnsolved();
let mode = saved.mode || 'blocks'; // 'blocks' | 'typing'

// Active drill mutable UI state (updated in-place without re-mounting!)
let bankItems = [];          // [{ id, text, bankBtn }]
let placedIds = [];          // ordered item.id array
let typedSql = '';
let activeEls = {};          // direct refs to live DOM nodes for zero-jump updates
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { solved: {}, theme: 'dark', mode: 'blocks' };
    const p = JSON.parse(raw);
    return {
      solved: p.solved && typeof p.solved === 'object' ? p.solved : {},
      theme: p.theme === 'light' ? 'light' : 'dark',
      mode: p.mode === 'typing' ? 'typing' : 'blocks'
    };
  } catch {
    return { solved: {}, theme: 'dark', mode: 'blocks' };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // ignore
  }
}

function findFirstUnsolved() {
  return DRILLS.find((d) => !saved.solved[d.id])?.id || DRILLS[0].id;
}

function toFa(n) {
  return String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'disabled' || k === 'hidden') node[k] = Boolean(v);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const child of children.flat()) {
    if (child === undefined || child === null || child === false) continue;
    node.appendChild(typeof child === 'string' || typeof child === 'number' ? document.createTextNode(String(child)) : child);
  }
  return node;
}

function richText(text) {
  const frag = document.createDocumentFragment();
  const str = String(text || '');
  const re = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let idx = 0;
  let m;
  while ((m = re.exec(str)) !== null) {
    if (m.index > idx) frag.appendChild(document.createTextNode(str.slice(idx, m.index)));
    const tok = m[0];
    if (tok.startsWith('`')) frag.appendChild(el('code', { class: 'inline-code', dir: 'ltr' }, tok.slice(1, -1)));
    else frag.appendChild(el('strong', {}, tok.slice(2, -2)));
    idx = re.lastIndex;
  }
  if (idx < str.length) frag.appendChild(document.createTextNode(str.slice(idx)));
  return frag;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function assembleBlocks(tokens) {
  return tokens
    .join(' ')
    .replace(/\s+,/g, ',')
    .replace(/\s+;/g, ';')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')');
}

function tokenTone(tok) {
  const t = tok.trim();
  if (/^[,;()]+$/.test(t)) return 'tok-op';
  if (/^'.*'$/.test(t) || /^\d+$/.test(t)) return 'tok-val';
  if (
    /^(CREATE|DROP|ALTER|SHOW|USE|DESCRIBE|DESC|IF|ADD|RENAME|MODIFY|CHANGE|TO|AFTER|FIRST|PRIMARY|AUTO_INCREMENT|NOT|UNIQUE|DEFAULT|CHARACTER|COLLATE|UNSIGNED)/i.test(
      t
    )
  ) {
    return 'tok-kw';
  }
  if (/^(INT|BIGINT|SMALLINT|TINYINT|VARCHAR|CHAR|TEXT|DECIMAL|BOOLEAN|DATE|DATETIME|ENUM|FLOAT|DOUBLE|utf8mb4|latin1)/i.test(t)) {
    return 'tok-type';
  }
  return 'tok-id';
}

function showToast(msg, tone = '') {
  const node = document.getElementById('toast');
  if (!node) return;
  node.textContent = msg;
  node.className = `toast is-open ${tone ? `is-${tone}` : ''}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('is-open'), 2200);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#070b14');
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = theme === 'light' ? '🌙' : '☀️';
}

function getFilteredDrills() {
  return topicFilter === 'all' ? DRILLS : DRILLS.filter((d) => d.lessonId === topicFilter);
}

function getCurrentDrill() {
  return DRILLS.find((d) => d.id === currentDrillId) || DRILLS[0];
}

// ---------- Header, Footer & Topic Bar (Lightweight In-Place Updates) ----------
function updateChrome() {
  const solvedCount = DRILLS.filter((d) => saved.solved[d.id]).length;
  const pct = Math.round((solvedCount / DRILLS.length) * 100);

  document.getElementById('progress-label').textContent = `${toFa(solvedCount)} از ۵۰ حل‌شده (${toFa(pct)}٪) ▾`;

  const ring = document.getElementById('ring-fill');
  if (ring) {
    const circ = 94.25;
    ring.style.strokeDashoffset = String(circ - (circ * pct) / 100);
  }

  const list = getFilteredDrills();
  const idx = list.findIndex((d) => d.id === currentDrillId);
  document.getElementById('prev-btn').disabled = idx <= 0;
  document.getElementById('next-btn').disabled = idx === -1 || idx >= list.length - 1;
  document.getElementById('step-indicator').textContent = `کوئری ${toFa(currentDrillId)} از ۵۰`;

  // Update solved badge inside active drill card without remounting
  if (activeEls.solvedBadge) {
    activeEls.solvedBadge.hidden = !saved.solved[currentDrillId];
  }

  // Refresh topic completion markers in-place
  document.querySelectorAll('.topic-pill').forEach((pill) => {
    const tid = pill.dataset.topic;
    const isActive = String(topicFilter) === tid;
    pill.classList.toggle('is-active', isActive);
    pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
    if (tid !== 'all') {
      const tDrills = DRILLS.filter((d) => d.lessonId === Number(tid));
      const allDone = tDrills.every((d) => saved.solved[d.id]);
      pill.classList.toggle('is-done', allDone);
    }
  });
}

function mountTopicBar() {
  const bar = document.getElementById('topic-bar');
  bar.textContent = '';

  const allBtn = el(
    'button',
    {
      type: 'button',
      role: 'tab',
      class: 'topic-pill',
      'data-topic': 'all',
      onClick: () => {
        topicFilter = 'all';
        updateChrome();
      }
    },
    'همه (۵۰)'
  );
  bar.appendChild(allBtn);

  for (const t of TOPICS) {
    const btn = el(
      'button',
      {
        type: 'button',
        role: 'tab',
        class: 'topic-pill',
        'data-topic': String(t.id),
        title: t.title,
        onClick: () => {
          topicFilter = t.id;
          const tDrills = DRILLS.filter((d) => d.lessonId === t.id);
          if (!tDrills.some((d) => d.id === currentDrillId)) {
            const target = tDrills.find((d) => !saved.solved[d.id]) || tDrills[0];
            selectDrill(target.id);
          } else {
            updateChrome();
          }
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      },
      t.short
    );
    bar.appendChild(btn);
  }
}

// ---------- Zero-Jump Drill Stage Mounting ----------
function selectDrill(drillId, animateCard = true) {
  currentDrillId = drillId;
  const drill = getCurrentDrill();
  placedIds = [];
  typedSql = '';
  const allTokens = [...drill.blocks, ...(drill.distractors || [])];
  bankItems = shuffle(allTokens.map((text, idx) => ({ id: `${drill.id}-${idx}`, text, bankBtn: null })));

  mountStage(drill, animateCard);
  updateChrome();
}

function mountStage(drill, animateCard) {
  const stage = document.getElementById('stage');
  stage.textContent = '';
  activeEls = {};

  const topic = TOPICS.find((t) => t.id === drill.lessonId);
  const solvedBadge = el('span', { class: 'badge is-solved', hidden: !saved.solved[drill.id] }, '✓ حل‌شده');
  activeEls.solvedBadge = solvedBadge;

  const engineLabel = drill.type === 'sql-ddl' ? 'اجرای زنده SQL' : 'کوئری MySQL';

  // 1. Prompt Card
  const promptCard = el(
    'article',
    { class: `prompt-card ${animateCard ? 'anim-enter' : ''}` },
    el(
      'div',
      { class: 'prompt-badges' },
      el('span', { class: 'badge is-topic' }, topic ? topic.title : ''),
      el('span', { class: `badge is-${drill.type}` }, engineLabel),
      solvedBadge
    ),
    el('h1', { class: 'prompt-title' }, `${toFa(drill.id)}. ${drill.title}`),
    el('p', { class: 'prompt-text' }, richText(drill.prompt)),
    drill.currentSchema
      ? el('div', { class: 'schema-chip-box' }, el('span', { class: 'schema-dot' }), drill.currentSchema)
      : null
  );

  // 2. Smooth Sliding Mode Switcher
  const switchThumb = el('span', { class: 'switch-thumb', 'aria-hidden': 'true' });
  const btnBlocks = el(
    'button',
    {
      type: 'button',
      role: 'tab',
      class: 'switch-btn',
      onClick: () => switchMode('blocks')
    },
    '🧩 حالت بلوکی'
  );
  const btnTyping = el(
    'button',
    {
      type: 'button',
      role: 'tab',
      class: 'switch-btn',
      onClick: () => switchMode('typing')
    },
    '⌨️ حالت تایپ'
  );
  const modeSwitch = el('div', { class: 'mode-switch', role: 'tablist' }, switchThumb, btnBlocks, btnTyping);
  activeEls.modeSwitch = modeSwitch;
  activeEls.btnBlocks = btnBlocks;
  activeEls.btnTyping = btnTyping;

  // 3. Workspace Slot (swaps cleanly between Block Builder and Typing Editor)
  const workspaceSlot = el('div', { class: 'workspace-slot' });
  activeEls.workspaceSlot = workspaceSlot;

  // 4. Primary Action Row + Collapsible Hint/Solution Drawers
  const runBtn = el(
    'button',
    {
      type: 'button',
      class: 'btn-run',
      onClick: () => runAndEvaluate()
    },
    el('span', { class: 'run-icon', 'aria-hidden': 'true' }, '▶'),
    'بررسی و اجرا'
  );

  const hintDrawer = el('div', { class: 'info-drawer is-hint', hidden: true }, el('strong', {}, '💡 راهنمایی: '), richText(drill.hint || ''));
  const solDrawer = el(
    'div',
    { class: 'info-drawer is-sol', hidden: true },
    el(
      'div',
      { class: 'sol-head' },
      el('strong', {}, '👁️ جواب نمونه'),
      el(
        'button',
        {
          type: 'button',
          class: 'mini-btn',
          onClick: () => {
            typedSql = drill.solution;
            switchMode('typing');
            showToast('جواب در ادیتور قرار گرفت');
          }
        },
        'کپی در ادیتور'
      )
    ),
    el('pre', { class: 'sol-code', dir: 'ltr' }, el('code', {}, drill.solution))
  );

  const hintBtn = el(
    'button',
    {
      type: 'button',
      class: 'btn-sub',
      onClick: () => {
        hintDrawer.hidden = !hintDrawer.hidden;
        hintBtn.classList.toggle('is-open', !hintDrawer.hidden);
      }
    },
    '💡 راهنمایی'
  );
  const solBtn = el(
    'button',
    {
      type: 'button',
      class: 'btn-sub',
      onClick: () => {
        solDrawer.hidden = !solDrawer.hidden;
        solBtn.classList.toggle('is-open', !solDrawer.hidden);
      }
    },
    '👁️ جواب نمونه'
  );

  const actionsWrap = el(
    'div',
    { class: 'actions-wrap' },
    runBtn,
    el('div', { class: 'sub-actions' }, hintBtn, solBtn)
  );

  // 5. Dedicated Feedback & Schema Output Slot (updates in-place — zero page jump!)
  const feedbackSlot = el('div', { class: 'feedback-slot', 'aria-live': 'polite' });
  activeEls.feedbackSlot = feedbackSlot;

  stage.append(promptCard, modeSwitch, workspaceSlot, actionsWrap, hintDrawer, solDrawer, feedbackSlot);

  syncModeSwitchUI();
  mountWorkspace();
}

function syncModeSwitchUI() {
  const isTyping = mode === 'typing';
  activeEls.modeSwitch.classList.toggle('is-typing', isTyping);
  activeEls.btnBlocks.classList.toggle('is-active', !isTyping);
  activeEls.btnTyping.classList.toggle('is-active', isTyping);
  activeEls.btnBlocks.setAttribute('aria-selected', !isTyping ? 'true' : 'false');
  activeEls.btnTyping.setAttribute('aria-selected', isTyping ? 'true' : 'false');
}

function switchMode(newMode) {
  if (mode === newMode) return;
  if (newMode === 'typing' && !typedSql.trim() && placedIds.length > 0) {
    typedSql = getAssembledSql();
  }
  mode = newMode;
  saved.mode = newMode;
  saveState();
  syncModeSwitchUI();
  mountWorkspace();
}

function getAssembledSql() {
  const tokens = placedIds.map((id) => bankItems.find((b) => b.id === id)?.text).filter(Boolean);
  return assembleBlocks(tokens);
}

// ---------- Workspace Mount: Animated Block Builder OR Typing Editor ----------
function mountWorkspace() {
  const slot = activeEls.workspaceSlot;
  slot.textContent = '';

  if (mode === 'blocks') {
    mountBlockBuilder(slot);
  } else {
    mountTypingEditor(slot);
  }
}

function mountBlockBuilder(slot) {
  const placeholder = el('span', { class: 'drop-placeholder', dir: 'rtl' }, 'روی بلوک‌های پایین بزن تا با انیمیشن اینجا چیده بشن...');
  const chipsContainer = el('div', { class: 'drop-chips', dir: 'ltr' });
  const previewLine = el('div', { class: 'live-preview', dir: 'ltr', hidden: true });

  const dropzone = el('div', { class: 'dropzone' }, placeholder, chipsContainer, previewLine);

  const undoBtn = el(
    'button',
    {
      type: 'button',
      class: 'mini-btn',
      disabled: true,
      onClick: () => {
        const lastId = placedIds[placedIds.length - 1];
        if (!lastId) return;
        const placedEl = chipsContainer.querySelector(`[data-item-id="${lastId}"]`);
        if (placedEl) removeBlockWithFlip(lastId, placedEl);
      }
    },
    '↩️ برگشت'
  );

  const clearBtn = el(
    'button',
    {
      type: 'button',
      class: 'mini-btn',
      disabled: true,
      onClick: () => clearAllBlocks()
    },
    'پاک کردن'
  );

  const toolsBar = el(
    'div',
    { class: 'builder-tools' },
    el('span', { class: 'tools-hint' }, 'ضربه روی بلوک بالا = برگشت به پایین'),
    el('div', { class: 'tools-btns' }, undoBtn, clearBtn)
  );

  const bankGrid = el('div', { class: 'bank-grid', dir: 'ltr' });

  for (const item of bankItems) {
    const bankBtn = el(
      'button',
      {
        type: 'button',
        class: `tok-chip ${tokenTone(item.text)}`,
        'data-bank-id': item.id,
        onClick: () => addBlockWithFlip(item)
      },
      item.text
    );
    item.bankBtn = bankBtn;
    // Fixed ghost wrapper keeps exact slot dimensions so NOTHING in the bank shifts!
    const slotWrap = el('span', { class: 'tok-slot' }, bankBtn);
    bankGrid.appendChild(slotWrap);
  }

  activeEls.dropzone = dropzone;
  activeEls.placeholder = placeholder;
  activeEls.chipsContainer = chipsContainer;
  activeEls.previewLine = previewLine;
  activeEls.undoBtn = undoBtn;
  activeEls.clearBtn = clearBtn;

  // Restore any already-placed blocks (e.g., if user switched to typing and back)
  for (const id of placedIds) {
    const item = bankItems.find((b) => b.id === id);
    if (!item) continue;
    item.bankBtn?.classList.add('is-hidden');
    chipsContainer.appendChild(createPlacedChip(item));
  }
  syncDropzoneMeta();

  slot.appendChild(el('div', { class: 'builder-wrap anim-fade' }, dropzone, toolsBar, bankGrid));
}

function createPlacedChip(item) {
  const btn = el(
    'button',
    {
      type: 'button',
      class: `tok-chip is-placed ${tokenTone(item.text)}`,
      'data-item-id': item.id,
      onClick: () => removeBlockWithFlip(item.id, btn)
    },
    item.text
  );
  return btn;
}

function syncDropzoneMeta() {
  const hasItems = placedIds.length > 0;
  activeEls.placeholder.hidden = hasItems;
  activeEls.undoBtn.disabled = !hasItems;
  activeEls.clearBtn.disabled = !hasItems;
  activeEls.dropzone.classList.toggle('has-items', hasItems);

  if (hasItems) {
    activeEls.previewLine.hidden = false;
    activeEls.previewLine.textContent = getAssembledSql();
  } else {
    activeEls.previewLine.hidden = true;
    activeEls.previewLine.textContent = '';
  }
}

// Physical FLIP flight: Bank -> Dropzone (ZERO page jump!)
function addBlockWithFlip(item) {
  if (placedIds.includes(item.id)) return;
  const bankBtn = item.bankBtn;
  if (!bankBtn) return;

  const startRect = bankBtn.getBoundingClientRect();

  placedIds.push(item.id);
  bankBtn.classList.add('is-hidden');
  bankBtn.disabled = true;

  const placedBtn = createPlacedChip(item);
  activeEls.chipsContainer.appendChild(placedBtn);
  syncDropzoneMeta();

  if (!REDUCED_MOTION() && placedBtn.animate) {
    const endRect = placedBtn.getBoundingClientRect();
    const dx = startRect.left - endRect.left;
    const dy = startRect.top - endRect.top;
    placedBtn.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(0.92)`, opacity: 0.75 },
        { transform: 'translate(0, 0) scale(1.03)', opacity: 1, offset: 0.78 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1 }
      ],
      { duration: 250, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }
}

// Physical FLIP flight: Dropzone -> Bank + smooth sibling reflow!
function removeBlockWithFlip(itemId, placedBtn) {
  const item = bankItems.find((b) => b.id === itemId);
  if (!item || !item.bankBtn) return;

  const startRect = placedBtn.getBoundingClientRect();

  // Record sibling positions before removal so they glide smoothly
  const siblings = Array.from(activeEls.chipsContainer.children).filter((c) => c !== placedBtn);
  const beforeMap = new Map(siblings.map((c) => [c, c.getBoundingClientRect()]));

  placedIds = placedIds.filter((x) => x !== itemId);
  placedBtn.remove();

  // Animate remaining chips sliding smoothly into place
  if (!REDUCED_MOTION()) {
    for (const sib of siblings) {
      const before = beforeMap.get(sib);
      const after = sib.getBoundingClientRect();
      const sdx = before.left - after.left;
      const sdy = before.top - after.top;
      if ((Math.abs(sdx) > 0.5 || Math.abs(sdy) > 0.5) && sib.animate) {
        sib.animate(
          [{ transform: `translate(${sdx}px, ${sdy}px)` }, { transform: 'translate(0, 0)' }],
          { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    }
  }

  // Fly chip back into its bank slot
  const bankBtn = item.bankBtn;
  bankBtn.disabled = false;
  bankBtn.classList.remove('is-hidden');

  if (!REDUCED_MOTION() && bankBtn.animate) {
    const endRect = bankBtn.getBoundingClientRect();
    const dx = startRect.left - endRect.left;
    const dy = startRect.top - endRect.top;
    bankBtn.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(0.94)`, opacity: 0.85 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1 }
      ],
      { duration: 230, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }

  syncDropzoneMeta();
}

function clearAllBlocks() {
  if (placedIds.length === 0) return;
  const idsToClear = [...placedIds];
  placedIds = [];
  activeEls.chipsContainer.textContent = '';

  for (const id of idsToClear) {
    const item = bankItems.find((b) => b.id === id);
    if (item?.bankBtn) {
      item.bankBtn.disabled = false;
      item.bankBtn.classList.remove('is-hidden');
      if (!REDUCED_MOTION() && item.bankBtn.animate) {
        item.bankBtn.animate(
          [{ transform: 'scale(0.86)', opacity: 0.4 }, { transform: 'scale(1)', opacity: 1 }],
          { duration: 190, easing: 'ease-out' }
        );
      }
    }
  }
  syncDropzoneMeta();
}

function mountTypingEditor(slot) {
  const textarea = el('textarea', {
    class: 'sql-input',
    dir: 'ltr',
    rows: '4',
    placeholder: 'کوئری SQL خودت رو اینجا بنویس...',
    autocapitalize: 'off',
    autocorrect: 'off',
    autocomplete: 'off',
    spellcheck: 'false'
  });
  textarea.value = typedSql;
  textarea.addEventListener('input', (e) => {
    typedSql = e.target.value;
  });
  textarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runAndEvaluate();
    }
  });
  activeEls.textarea = textarea;

  const kwBar = el(
    'div',
    { class: 'kw-bar', dir: 'ltr', role: 'toolbar', 'aria-label': 'نوار میانبر SQL' },
    SHORTCUTS.map((item) =>
      el(
        'button',
        {
          type: 'button',
          class: 'kw-chip',
          onMouseDown: (e) => e.preventDefault(),
          onClick: () => insertAtCursor(textarea, item.insert, item.offset || 0)
        },
        item.label
      )
    )
  );

  const card = el(
    'div',
    { class: 'editor-card anim-fade' },
    el(
      'div',
      { class: 'editor-top' },
      el('span', { class: 'tools-hint' }, 'ادیتور کوئری (Ctrl+Enter = اجرا)'),
      el(
        'button',
        {
          type: 'button',
          class: 'mini-btn',
          onClick: () => {
            typedSql = '';
            textarea.value = '';
            textarea.focus();
          }
        },
        'پاک کردن'
      )
    ),
    textarea,
    kwBar
  );

  slot.appendChild(card);
}

function insertAtCursor(textarea, rawText, offset = 0) {
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);
  const noSpace = /^[,;.)]/.test(rawText);
  const needsSpace = !noSpace && before.length > 0 && !/[\s(.'"]$/.test(before);
  const ins = (needsSpace ? ' ' : '') + rawText;
  textarea.value = before + ins + after;
  const pos = start + ins.length + offset;
  textarea.focus();
  textarea.setSelectionRange(pos, pos);
  typedSql = textarea.value;
}

// ---------- Run & Evaluate (In-Place Feedback Update — Zero Page Jump!) ----------
function runAndEvaluate() {
  const drill = getCurrentDrill();
  const sql = mode === 'blocks' ? getAssembledSql() : typedSql;
  const res = evaluateDrill(drill, sql);

  if (res.passed) {
    saved.solved[drill.id] = true;
    saveState();
    updateChrome();
    showToast('آفرین! کوئری دقیقاً درسته ✓', 'ok');
  } else if (activeEls.dropzone && mode === 'blocks' && !REDUCED_MOTION()) {
    // Gentle tactile shake on dropzone if wrong
    activeEls.dropzone.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(-4px)' },
        { transform: 'translateX(0)' }
      ],
      { duration: 280, easing: 'ease-in-out' }
    );
  }

  renderFeedback(drill, res);
}

function renderFeedback(drill, res) {
  const slot = activeEls.feedbackSlot;
  slot.textContent = '';

  const list = getFilteredDrills();
  const listIdx = list.findIndex((d) => d.id === drill.id);
  const tone = res.passed ? 'is-ok' : res.nearMiss ? 'is-warn' : 'is-err';

  const card = el(
    'section',
    { class: `feedback-card ${tone} anim-pop` },
    el(
      'div',
      { class: 'fb-head' },
      el('span', { class: 'fb-icon' }, res.passed ? '✓' : res.nearMiss ? '!' : '✕'),
      el('strong', {}, res.passed ? 'عالی! کوئری تایید شد' : res.nearMiss ? 'خیلی نزدیک بود!' : 'هنوز دقیق نیست')
    ),
    el('p', { class: 'fb-msg' }, res.message),
    res.rawError ? el('pre', { class: 'raw-err', dir: 'ltr' }, res.rawError) : null,
    res.passed && res.explanation ? el('p', { class: 'fb-explain' }, richText(res.explanation)) : null
  );

  if (res.passed) {
    const btnRow = el('div', { class: 'fb-actions' });
    if (mode === 'blocks') {
      btnRow.appendChild(
        el(
          'button',
          {
            type: 'button',
            class: 'mini-btn is-outline',
            onClick: () => {
              typedSql = '';
              switchMode('typing');
              slot.textContent = '';
            }
          },
          '⌨️ حالا خودت تایپش کن'
        )
      );
    }
    if (listIdx >= 0 && listIdx < list.length - 1) {
      btnRow.appendChild(
        el(
          'button',
          {
            type: 'button',
            class: 'btn-next-inline',
            onClick: () => {
              selectDrill(list[listIdx + 1].id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          },
          'کوئری بعدی ←'
        )
      );
    }
    card.appendChild(btnRow);
  }

  slot.appendChild(card);

  if (res.schemaTable) {
    slot.appendChild(buildSchemaOutput(res.schemaTable));
  }

  requestAnimationFrame(() => {
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function buildSchemaOutput(tbl) {
  const table = el(
    'table',
    { class: 'schema-tbl', dir: 'ltr' },
    el('thead', {}, el('tr', {}, tbl.columns.map((c) => el('th', {}, c)))),
    el(
      'tbody',
      {},
      tbl.values.length === 0
        ? el('tr', {}, el('td', { colspan: tbl.columns.length, class: 'empty-td' }, 'جدولی باقی نمانده'))
        : tbl.values.map((r) => el('tr', {}, r.map((v) => el('td', {}, String(v)))))
    )
  );
  return el(
    'section',
    { class: 'schema-out anim-pop' },
    el('div', { class: 'schema-out-head' }, tbl.title),
    el('div', { class: 'tbl-scroll', dir: 'ltr' }, table)
  );
}

// ---------- 50-Drill Quick Picker Sheet ----------
function openGridSheet() {
  const dialog = document.getElementById('grid-dialog');
  const body = document.getElementById('grid-body');
  body.textContent = '';

  for (const topic of TOPICS) {
    const tDrills = DRILLS.filter((d) => d.lessonId === topic.id);
    const done = tDrills.filter((d) => saved.solved[d.id]).length;

    const section = el(
      'div',
      { class: 'sheet-group' },
      el(
        'div',
        { class: 'sheet-group-head' },
        el('strong', {}, `${topic.short} — ${topic.title}`),
        el('span', { class: 'sheet-count' }, `${toFa(done)} / ${toFa(tDrills.length)}`)
      ),
      el(
        'div',
        { class: 'sheet-grid' },
        tDrills.map((d) =>
          el(
            'button',
            {
              type: 'button',
              class: `grid-cell ${d.id === currentDrillId ? 'is-current' : ''} ${saved.solved[d.id] ? 'is-solved' : ''}`,
              title: d.title,
              onClick: () => {
                topicFilter = 'all';
                selectDrill(d.id);
                dialog.close();
                window.scrollTo({ top: 0, behavior: 'instant' });
              }
            },
            toFa(d.id)
          )
        )
      )
    );
    body.appendChild(section);
  }

  if (!dialog.open) dialog.showModal();
}

// ---------- Global Controls & Bootstrap ----------
function bindGlobalControls() {
  const gridDialog = document.getElementById('grid-dialog');
  gridDialog.addEventListener('click', (e) => {
    if (e.target === gridDialog) gridDialog.close();
  });
  document.getElementById('close-grid-btn').addEventListener('click', () => gridDialog.close());
  document.getElementById('grid-btn').addEventListener('click', openGridSheet);
  document.getElementById('step-indicator').addEventListener('click', openGridSheet);

  document.getElementById('theme-btn').addEventListener('click', () => {
    saved.theme = saved.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme(saved.theme);
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (window.confirm('پیشرفت همه ۵۰ کوئری ریست بشه؟')) {
      saved.solved = {};
      saveState();
      topicFilter = 'all';
      selectDrill(1);
      showToast('پیشرفت ریست شد');
    }
  });

  document.getElementById('prev-btn').addEventListener('click', () => {
    const list = getFilteredDrills();
    const idx = list.findIndex((d) => d.id === currentDrillId);
    if (idx > 0) {
      selectDrill(list[idx - 1].id);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });

  document.getElementById('next-btn').addEventListener('click', () => {
    const list = getFilteredDrills();
    const idx = list.findIndex((d) => d.id === currentDrillId);
    if (idx >= 0 && idx < list.length - 1) {
      selectDrill(list[idx + 1].id);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });
}

async function boot() {
  applyTheme(saved.theme);
  bindGlobalControls();
  mountTopicBar();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  try {
    await initSqlEngine();
    selectDrill(currentDrillId, false);
  } catch (err) {
    document.getElementById('stage').textContent = `خطا در راه‌اندازی موتور SQL: ${err.message || err}`;
  }
}

boot();
