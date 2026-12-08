// SQL Master — Minimal Focused App Controller (50 Drills for Lessons 1 to 8)

import { LESSONS_1_TO_8, DRILLS } from './drills.js';
import { initSqlEngine, evaluateDrill } from './engine.js';

const STORAGE_KEY = 'sql_drills_l1_l8_v2';
const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

const DDL_SHORTCUTS = [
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
  { label: 'TINYINT', insert: 'TINYINT' },
  { label: 'VARCHAR()', insert: 'VARCHAR()', cursorOffset: -1 },
  { label: 'CHAR()', insert: 'CHAR()', cursorOffset: -1 },
  { label: 'TEXT', insert: 'TEXT' },
  { label: 'DECIMAL()', insert: 'DECIMAL()', cursorOffset: -1 },
  { label: 'BOOLEAN', insert: 'BOOLEAN' },
  { label: 'CHARACTER SET', insert: 'CHARACTER SET ' },
  { label: 'COLLATE', insert: 'COLLATE ' },
  { label: 'utf8mb4', insert: 'utf8mb4' },
  { label: 'utf8mb4_unicode_ci', insert: 'utf8mb4_unicode_ci' },
  { label: 'SHOW DATABASES', insert: 'SHOW DATABASES' },
  { label: 'SHOW TABLES', insert: 'SHOW TABLES' },
  { label: 'USE', insert: 'USE ' },
  { label: 'DESCRIBE', insert: 'DESCRIBE ' },
  { label: '()', insert: '()', cursorOffset: -1 },
  { label: ',', insert: ', ' },
  { label: "''", insert: "''", cursorOffset: -1 },
  { label: ';', insert: ';' }
];

// ---------- State ----------
let saved = loadState();
let lessonFilter = 'all'; // 'all' | 1..8
let currentDrillId = findFirstUnsolvedId();
let mode = saved.mode || 'blocks'; // 'blocks' | 'typing'
let blockBank = [];
let placedIds = [];
let typedSql = '';
let selectedQuizIdx = null;
let showHint = false;
let showAnswer = false;
let lastResult = null;
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { solved: {}, theme: 'dark', mode: 'blocks' };
    const parsed = JSON.parse(raw);
    return {
      solved: parsed.solved && typeof parsed.solved === 'object' ? parsed.solved : {},
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      mode: parsed.mode === 'typing' ? 'typing' : 'blocks'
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

function findFirstUnsolvedId() {
  const next = DRILLS.find((d) => !saved.solved[d.id]);
  return next ? next.id : DRILLS[0].id;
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
    else if (k === 'disabled') node.disabled = Boolean(v);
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
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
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
  if (/^[,;()]+$/.test(t)) return 'is-op';
  if (/^(CREATE|DROP|ALTER|SHOW|USE|DESCRIBE|DESC|IF|ADD|RENAME|MODIFY|CHANGE|TO|AFTER|FIRST|PRIMARY|AUTO_INCREMENT|NOT|UNIQUE|DEFAULT|CHARACTER|COLLATE)/i.test(t)) {
    return 'is-kw';
  }
  if (/^(INT|BIGINT|TINYINT|VARCHAR|CHAR|TEXT|DECIMAL|BOOLEAN|FLOAT|utf8mb4|latin1)/i.test(t)) {
    return 'is-type';
  }
  return 'is-id';
}

function showToast(msg, tone = '') {
  const node = document.getElementById('toast');
  if (!node) return;
  node.textContent = msg;
  node.className = `toast is-open ${tone ? `is-${tone}` : ''}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    node.classList.remove('is-open');
  }, 2200);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#090d16');
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = theme === 'light' ? '🌙' : '☀️';
}

function getFilteredDrills() {
  return lessonFilter === 'all' ? DRILLS : DRILLS.filter((d) => d.lessonId === lessonFilter);
}

function loadDrill(drillId) {
  currentDrillId = drillId;
  const d = DRILLS.find((x) => x.id === drillId) || DRILLS[0];
  placedIds = [];
  typedSql = '';
  selectedQuizIdx = null;
  showHint = false;
  showAnswer = false;
  lastResult = null;
  if (d.blocks) {
    const all = [...d.blocks, ...(d.distractors || [])];
    blockBank = shuffle(all.map((text, idx) => ({ id: `${d.id}-${idx}`, text })));
  } else {
    blockBank = [];
  }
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

// ---------- Render ----------
function updateHeaderAndFooter() {
  const solvedCount = Object.keys(saved.solved).filter((id) => DRILLS.some((d) => String(d.id) === String(id))).length;
  const pct = Math.round((solvedCount / DRILLS.length) * 100);
  document.getElementById('progress-label').textContent = `${toFa(solvedCount)} از ${toFa(DRILLS.length)} حل‌شده (${toFa(pct)}٪)`;
  document.getElementById('top-progress-fill').style.width = `${pct}%`;

  const list = getFilteredDrills();
  const idx = list.findIndex((d) => d.id === currentDrillId);
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const ind = document.getElementById('step-indicator');

  prevBtn.disabled = idx <= 0;
  nextBtn.disabled = idx === -1 || idx >= list.length - 1;
  ind.textContent = idx >= 0 ? `تمرین ${toFa(list[idx].id)} از ۵۰` : '—';
}

function render() {
  const app = document.getElementById('app');
  app.textContent = '';

  const list = getFilteredDrills();
  if (!list.some((d) => d.id === currentDrillId)) {
    loadDrill(list[0].id);
  }
  const drill = DRILLS.find((d) => d.id === currentDrillId) || list[0];
  const lesson = LESSONS_1_TO_8.find((l) => l.id === drill.lessonId);
  const listIdx = list.findIndex((d) => d.id === drill.id);
  const isSolved = Boolean(saved.solved[drill.id]);

  updateHeaderAndFooter();

  // 1. Lesson Filter Strip
  const filterStrip = el(
    'div',
    { class: 'strip filter-strip', role: 'tablist', 'aria-label': 'فیلتر بر اساس جلسه' },
    el(
      'button',
      {
        type: 'button',
        class: `pill-tab ${lessonFilter === 'all' ? 'is-active' : ''}`,
        onClick: () => {
          lessonFilter = 'all';
          render();
        }
      },
      'همه (۵۰)'
    ),
    LESSONS_1_TO_8.map((l) => {
      const lDrills = DRILLS.filter((d) => d.lessonId === l.id);
      const lDone = lDrills.every((d) => saved.solved[d.id]);
      return el(
        'button',
        {
          type: 'button',
          class: `pill-tab ${lessonFilter === l.id ? 'is-active' : ''} ${lDone ? 'is-done' : ''}`,
          title: l.title,
          onClick: () => {
            lessonFilter = l.id;
            const firstInLesson = lDrills.find((d) => !saved.solved[d.id]) || lDrills[0];
            loadDrill(firstInLesson.id);
            render();
          }
        },
        `${l.short}${lDone ? ' ✓' : ''}`
      );
    })
  );

  // 2. Drill Number Jump Strip
  const numStrip = el(
    'div',
    { class: 'strip num-strip', 'aria-label': 'شماره تمرین‌ها' },
    list.map((d) => {
      const done = Boolean(saved.solved[d.id]);
      const active = d.id === drill.id;
      return el(
        'button',
        {
          type: 'button',
          class: `num-dot ${active ? 'is-current' : ''} ${done ? 'is-solved' : ''}`,
          'aria-label': `تمرین ${d.id}`,
          onClick: () => {
            loadDrill(d.id);
            render();
          }
        },
        toFa(d.id)
      );
    })
  );

  // 3. Main Drill Card
  const typeLabel =
    drill.type === 'sql-ddl'
      ? 'اجرای واقعی SQL'
      : drill.type === 'mysql-syntax'
      ? 'نوشتن کوئری MySQL'
      : 'تست مفهومی';

  const card = el(
    'article',
    { class: 'drill-card' },
    el(
      'div',
      { class: 'drill-meta' },
      el('span', { class: 'badge is-lesson' }, `جلسه ${toFa(lesson.id)}: ${lesson.title}`),
      el('span', { class: `badge is-${drill.type}` }, typeLabel),
      isSolved ? el('span', { class: 'badge is-solved' }, '✓ حل‌شده') : null
    ),
    el('h1', { class: 'drill-title' }, `${toFa(drill.id)}. ${drill.title}`),
    el('p', { class: 'drill-prompt' }, richText(drill.prompt)),
    drill.currentSchema
      ? el('div', { class: 'schema-note' }, el('strong', {}, 'وضعیت فعلی: '), drill.currentSchema)
      : null
  );

  app.append(filterStrip, numStrip, card);

  // Scroll active filter pill & number into view gently
  requestAnimationFrame(() => {
    filterStrip.querySelector('.is-active')?.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
    numStrip.querySelector('.is-current')?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });

  if (drill.type === 'quiz') {
    renderQuizSection(app, drill, list, listIdx);
  } else {
    renderSqlSection(app, drill, list, listIdx);
  }
}

function renderQuizSection(app, drill, list, listIdx) {
  const answered = selectedQuizIdx !== null;
  const isRight = selectedQuizIdx === drill.correctIndex;

  const opts = el(
    'div',
    { class: 'quiz-list' },
    drill.options.map((opt, idx) => {
      let cls = '';
      if (answered) {
        if (idx === drill.correctIndex) cls = 'is-correct';
        else if (idx === selectedQuizIdx) cls = 'is-wrong';
      }
      return el(
        'button',
        {
          type: 'button',
          class: `quiz-btn ${cls}`,
          disabled: answered && isRight,
          onClick: () => {
            selectedQuizIdx = idx;
            if (idx === drill.correctIndex) {
              saved.solved[drill.id] = true;
              saveState();
              showToast('آفرین! دقیقاً درسته ✓', 'ok');
            }
            render();
          }
        },
        el('span', { class: 'quiz-idx' }, toFa(idx + 1)),
        el('span', { class: 'quiz-text' }, richText(opt))
      );
    })
  );

  app.appendChild(opts);

  if (answered) {
    const fb = el(
      'section',
      { class: `feedback ${isRight ? 'is-ok' : 'is-err'}`, 'aria-live': 'polite' },
      el('strong', {}, isRight ? '✓ درسته!' : '✕ اشتباه بود، دوباره بزن!'),
      el('p', {}, isRight ? richText(drill.explanation) : 'گزینه دیگر را امتحان کن.'),
      isRight && listIdx < list.length - 1
        ? el(
            'button',
            {
              type: 'button',
              class: 'btn btn-primary',
              onClick: () => {
                loadDrill(list[listIdx + 1].id);
                render();
              }
            },
            'تمرین بعدی ←'
          )
        : null
    );
    app.appendChild(fb);
  }
}

function renderSqlSection(app, drill, list, listIdx) {
  // Dual Mode Switch
  const modeBar = el(
    'div',
    { class: 'mode-switch', role: 'tablist' },
    el(
      'button',
      {
        type: 'button',
        class: `mode-btn ${mode === 'blocks' ? 'is-active' : ''}`,
        onClick: () => {
          mode = 'blocks';
          saved.mode = 'blocks';
          saveState();
          render();
        }
      },
      '🧩 حالت بلوکی'
    ),
    el(
      'button',
      {
        type: 'button',
        class: `mode-btn ${mode === 'typing' ? 'is-active' : ''}`,
        onClick: () => {
          if (!typedSql.trim() && placedIds.length > 0) {
            const toks = placedIds.map((id) => blockBank.find((b) => b.id === id)?.text).filter(Boolean);
            typedSql = assembleBlocks(toks);
          }
          mode = 'typing';
          saved.mode = 'typing';
          saveState();
          render();
        }
      },
      '⌨️ حالت تایپ'
    )
  );
  app.appendChild(modeBar);

  const checkAnswer = () => {
    const sql =
      mode === 'blocks'
        ? assembleBlocks(placedIds.map((id) => blockBank.find((b) => b.id === id)?.text).filter(Boolean))
        : typedSql;
    const res = evaluateDrill(drill, sql);
    lastResult = res;
    if (res.passed) {
      saved.solved[drill.id] = true;
      saveState();
      showToast('درسته! عالی زدی ✓', 'ok');
    }
    render();
  };

  if (mode === 'blocks') {
    const placed = placedIds.map((id) => blockBank.find((b) => b.id === id)).filter(Boolean);
    const dropzone = el(
      'div',
      { class: 'dropzone', dir: 'ltr' },
      placed.length === 0
        ? el('span', { class: 'dropzone-empty', dir: 'rtl' }, 'روی بلوک‌های پایین بزن تا کوئری چیده بشه...')
        : placed.map((item) =>
            el(
              'button',
              {
                type: 'button',
                class: `tok-btn ${tokenTone(item.text)}`,
                onClick: () => {
                  placedIds = placedIds.filter((x) => x !== item.id);
                  render();
                }
              },
              item.text
            )
          )
    );

    const blkTools = el(
      'div',
      { class: 'blk-tools' },
      el('span', { class: 'muted-sm' }, 'ضربه روی بلوک چیده‌شده = حذف'),
      el(
        'div',
        { class: 'row-gap' },
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-ghost btn-xs',
            disabled: placedIds.length === 0,
            onClick: () => {
              placedIds.pop();
              render();
            }
          },
          '↩️ برگشت'
        ),
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-ghost btn-xs',
            disabled: placedIds.length === 0,
            onClick: () => {
              placedIds = [];
              render();
            }
          },
          'پاک کردن'
        )
      )
    );

    const bank = el(
      'div',
      { class: 'tok-bank', dir: 'ltr' },
      blockBank.map((item) => {
        const used = placedIds.includes(item.id);
        return el(
          'button',
          {
            type: 'button',
            class: `tok-btn ${tokenTone(item.text)} ${used ? 'is-used' : ''}`,
            disabled: used,
            onClick: () => {
              placedIds.push(item.id);
              render();
            }
          },
          item.text
        );
      })
    );

    app.appendChild(el('section', { class: 'builder-box' }, dropzone, blkTools, bank));
  } else {
    const textarea = el('textarea', {
      class: 'sql-input',
      dir: 'ltr',
      rows: '3',
      placeholder: 'کوئری SQL رو اینجا بنویس...',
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
        checkAnswer();
      }
    });

    const kwStrip = el(
      'div',
      { class: 'strip kw-strip', dir: 'ltr' },
      DDL_SHORTCUTS.map((item) =>
        el(
          'button',
          {
            type: 'button',
            class: 'kw-btn',
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => insertAtCursor(textarea, item.insert, item.cursorOffset || 0)
          },
          item.label
        )
      )
    );

    app.appendChild(
      el(
        'section',
        { class: 'editor-box' },
        el(
          'div',
          { class: 'editor-head' },
          el('span', { class: 'muted-sm' }, 'ادیتور SQL'),
          el(
            'button',
            {
              type: 'button',
              class: 'btn btn-ghost btn-xs',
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
        kwStrip
      )
    );
  }

  // Action Buttons
  app.appendChild(
    el(
      'div',
      { class: 'actions' },
      el('button', { type: 'button', class: 'btn btn-primary btn-full', onClick: checkAnswer }, '▶️ بررسی و اجرا'),
      el(
        'div',
        { class: 'actions-sub' },
        el(
          'button',
          {
            type: 'button',
            class: `btn btn-ghost ${showHint ? 'is-on' : ''}`,
            onClick: () => {
              showHint = !showHint;
              render();
            }
          },
          '💡 راهنمایی'
        ),
        el(
          'button',
          {
            type: 'button',
            class: `btn btn-ghost ${showAnswer ? 'is-on' : ''}`,
            onClick: () => {
              showAnswer = !showAnswer;
              render();
            }
          },
          '👁️ جواب نمونه'
        )
      )
    )
  );

  if (showHint && drill.hint) {
    app.appendChild(el('div', { class: 'drawer is-hint' }, el('strong', {}, '💡 راهنمایی: '), richText(drill.hint)));
  }

  if (showAnswer) {
    app.appendChild(
      el(
        'div',
        { class: 'drawer is-ans' },
        el(
          'div',
          { class: 'ans-head' },
          el('strong', {}, '👁️ جواب نمونه:'),
          el(
            'button',
            {
              type: 'button',
              class: 'btn btn-ghost btn-xs',
              onClick: () => {
                mode = 'typing';
                typedSql = drill.solution;
                render();
              }
            },
            'بذار تو ادیتور'
          )
        ),
        el('pre', { class: 'code-block', dir: 'ltr' }, el('code', {}, drill.solution))
      )
    );
  }

  // Result Feedback + Schema Preview Table
  if (lastResult) {
    const tone = lastResult.passed ? 'is-ok' : lastResult.nearMiss ? 'is-warn' : 'is-err';
    const fb = el(
      'section',
      { class: `feedback ${tone}`, 'aria-live': 'polite' },
      el('strong', {}, lastResult.passed ? '✓ عالی! درسته' : lastResult.nearMiss ? '⚠️ یه قدم تا جواب کامل' : '✕ هنوز درست نیست'),
      el('p', {}, lastResult.message),
      lastResult.rawError ? el('pre', { class: 'raw-err', dir: 'ltr' }, lastResult.rawError) : null,
      lastResult.passed && lastResult.explanation ? el('p', { class: 'explain-line' }, richText(lastResult.explanation)) : null
    );

    if (lastResult.passed) {
      const row = el('div', { class: 'row-gap' });
      if (mode === 'blocks') {
        row.appendChild(
          el(
            'button',
            {
              type: 'button',
              class: 'btn btn-ghost btn-sm',
              onClick: () => {
                mode = 'typing';
                typedSql = '';
                lastResult = null;
                render();
              }
            },
            '⌨️ حالا خودت تایپش کن'
          )
        );
      }
      if (listIdx < list.length - 1) {
        row.appendChild(
          el(
            'button',
            {
              type: 'button',
              class: 'btn btn-primary btn-sm',
              onClick: () => {
                loadDrill(list[listIdx + 1].id);
                render();
              }
            },
            'تمرین بعدی ←'
          )
        );
      }
      fb.appendChild(row);
    }

    app.appendChild(fb);

    if (lastResult.schemaTable) {
      app.appendChild(renderSchemaTable(lastResult.schemaTable));
    }
  }
}

function renderSchemaTable(tbl) {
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
    { class: 'schema-out' },
    el('div', { class: 'schema-out-head' }, tbl.title),
    el('div', { class: 'tbl-scroll', dir: 'ltr' }, table)
  );
}

// ---------- Bootstrap ----------
function bindGlobalControls() {
  document.getElementById('theme-btn').addEventListener('click', () => {
    saved.theme = saved.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme(saved.theme);
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (window.confirm('پیشرفت همه ۵۰ تمرین پاک بشه و از اول شروع کنی؟')) {
      saved.solved = {};
      saveState();
      lessonFilter = 'all';
      loadDrill(1);
      render();
      showToast('پیشرفت ریست شد');
    }
  });

  document.getElementById('prev-btn').addEventListener('click', () => {
    const list = getFilteredDrills();
    const idx = list.findIndex((d) => d.id === currentDrillId);
    if (idx > 0) {
      loadDrill(list[idx - 1].id);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });

  document.getElementById('next-btn').addEventListener('click', () => {
    const list = getFilteredDrills();
    const idx = list.findIndex((d) => d.id === currentDrillId);
    if (idx >= 0 && idx < list.length - 1) {
      loadDrill(list[idx + 1].id);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });
}

async function boot() {
  applyTheme(saved.theme);
  bindGlobalControls();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  try {
    await initSqlEngine();
    loadDrill(currentDrillId);
    render();
  } catch (err) {
    document.getElementById('app').textContent = `خطا در راه‌اندازی موتور SQL: ${err.message || err}`;
  }
}

boot();
