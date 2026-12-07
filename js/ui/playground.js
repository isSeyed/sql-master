// SQL Master — Free Interactive SQL Playground (آزمایشگاه آزاد)

import { createFreshDb, runQuery } from '../db.js';
import { el, renderResultTable, showToast, toFaNum } from './helpers.js';
import { createSqlToolbar, insertAtCursor } from './sqlToolbar.js';
import { setSchemaInsertHandler } from './schemaModal.js';

const SAMPLE_QUERIES = [
  {
    label: 'همه کاربران',
    sql: 'SELECT id, full_name, city, role, phone FROM users;'
  },
  {
    label: 'محصولات گران',
    sql: 'SELECT name, brand, price, stock FROM products ORDER BY price DESC LIMIT 5;'
  },
  {
    label: 'سفارش + مشتری',
    sql: "SELECT o.id, u.full_name, o.status, o.total_amount\nFROM orders o\nJOIN users u ON o.user_id = u.id\nORDER BY o.total_amount DESC;"
  },
  {
    label: 'درآمد هر شهر',
    sql: "SELECT u.city, COUNT(o.id) AS orders_count, SUM(o.total_amount) AS revenue\nFROM users u\nJOIN orders o ON u.id = o.user_id\nWHERE o.status != 'cancelled'\nGROUP BY u.city\nORDER BY revenue DESC;"
  },
  {
    label: 'کاربران بدون سفارش',
    sql: 'SELECT u.full_name, u.city, u.email\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nWHERE o.id IS NULL;'
  }
];

let sandboxDb = null;
let currentSql = SAMPLE_QUERIES[0].sql;
let lastOutput = null;
let playgroundTextarea = null;

function ensureSandboxDb() {
  if (!sandboxDb) {
    sandboxDb = createFreshDb();
  }
  return sandboxDb;
}

export function resetSandboxDb() {
  if (sandboxDb) {
    try {
      sandboxDb.close();
    } catch {
      // ignore
    }
  }
  sandboxDb = createFreshDb();
}

export function renderPlaygroundView(container, actions) {
  container.textContent = '';

  setSchemaInsertHandler((identifier) => {
    if (playgroundTextarea && document.body.contains(playgroundTextarea)) {
      return insertAtCursor(playgroundTextarea, identifier);
    }
    return false;
  });

  const head = el(
    'section',
    { class: 'view-head' },
    el('h1', { class: 'view-title' }, '🧪 آزمایشگاه آزاد SQL'),
    el(
      'p',
      { class: 'view-subtitle' },
      'هر کوئری (SELECT, INSERT, UPDATE, CREATE TABLE, JOIN...) رو آزادانه روی دیتابیس واقعی فروشگاه تست کن!'
    )
  );

  // Sample query chips
  const samplesBar = el(
    'div',
    { class: 'filter-bar', 'aria-label': 'کوئری‌های آماده نمونه' },
    SAMPLE_QUERIES.map((q) =>
      el(
        'button',
        {
          type: 'button',
          class: 'filter-pill',
          onClick: () => {
            currentSql = q.sql;
            executePlayground(container, actions);
          }
        },
        q.label
      )
    )
  );

  const textarea = el('textarea', {
    class: 'sql-textarea is-tall',
    dir: 'ltr',
    rows: '5',
    placeholder: 'SELECT * FROM users;',
    autocapitalize: 'off',
    autocorrect: 'off',
    autocomplete: 'off',
    spellcheck: 'false',
    'aria-label': 'ادیتور آزمایشگاه آزاد SQL'
  });
  textarea.value = currentSql;
  textarea.addEventListener('input', (e) => {
    currentSql = e.target.value;
  });
  textarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      executePlayground(container, actions);
    }
  });
  playgroundTextarea = textarea;

  const toolbar = createSqlToolbar(textarea, () => actions.openSchema());

  const editorCard = el(
    'section',
    { class: 'editor-card' },
    el(
      'div',
      { class: 'editor-top' },
      el('span', { class: 'editor-label' }, 'کنسول SQLite WASM (آفلاین)'),
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-ghost btn-xs',
          onClick: () => {
            currentSql = '';
            textarea.value = '';
            textarea.focus();
          }
        },
        'پاک کردن'
      )
    ),
    textarea,
    toolbar
  );

  const actionsBar = el(
    'div',
    { class: 'action-bar' },
    el(
      'button',
      {
        type: 'button',
        class: 'btn btn-primary btn-run',
        onClick: () => executePlayground(container, actions)
      },
      '▶️ اجرای کوئری'
    ),
    el(
      'div',
      { class: 'secondary-actions' },
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-ghost btn-sm',
          onClick: () => actions.openSchema()
        },
        '🗄️ ساختار جدول‌ها'
      ),
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-ghost btn-sm',
          onClick: () => {
            resetSandboxDb();
            lastOutput = null;
            showToast('دیتابیس آزمایشگاه به حالت اولیه ریست شد', 'info');
            renderPlaygroundView(container, actions);
          }
        },
        '🔄 ریست دیتابیس'
      )
    )
  );

  container.append(head, samplesBar, editorCard, actionsBar);

  // Render Output
  if (lastOutput) {
    if (!lastOutput.ok) {
      container.appendChild(
        el(
          'section',
          { class: 'feedback-card is-error', 'aria-live': 'polite' },
          el('strong', { class: 'feedback-head' }, '❌ خطا در اجرای کوئری'),
          el('p', { class: 'feedback-text' }, lastOutput.persianError),
          el('pre', { class: 'raw-sql-error', dir: 'ltr' }, lastOutput.error)
        )
      );
    } else {
      const metaBanner = el(
        'div',
        { class: 'playground-meta-banner', 'aria-live': 'polite' },
        el('span', {}, `✅ اجرا شد در ${toFaNum(lastOutput.durationMs)} میلی‌ثانیه`),
        lastOutput.results.length === 0
          ? el('span', {}, `تعداد سطر تغییرکرده: ${toFaNum(lastOutput.rowsModified)}`)
          : el('span', {}, `${toFaNum(lastOutput.results.length)} جدول خروجی`)
      );
      container.appendChild(metaBanner);

      if (lastOutput.results.length === 0) {
        container.appendChild(
          el(
            'div',
            { class: 'info-drawer' },
            'دستور بدون خطا روی دیتابیس آزمایشگاه اعمال شد. حالا می‌توانی با SELECT نتیجه تغییرت را ببینی!'
          )
        );
      } else {
        lastOutput.results.forEach((res, idx) => {
          container.appendChild(
            renderResultTable(res, {
              title: lastOutput.results.length > 1 ? `خروجی #${toFaNum(idx + 1)}` : 'نتیجه اجرا',
              maxRows: 100
            })
          );
        });
      }
    }
  }
}

function executePlayground(container, actions) {
  const db = ensureSandboxDb();
  const t0 = performance.now();
  const res = runQuery(db, currentSql);
  const durationMs = Math.max(1, Math.round(performance.now() - t0));
  lastOutput = { ...res, durationMs };
  renderPlaygroundView(container, actions);
}
