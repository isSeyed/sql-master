// SQL Master — Mobile Quick-Insert SQL Keyword & Schema Toolbar

import { SCHEMA_META } from '../db.js';
import { el } from './helpers.js';

export const SQL_KEYWORDS_BAR = [
  { label: 'SELECT', insert: 'SELECT ' },
  { label: 'FROM', insert: 'FROM ' },
  { label: 'WHERE', insert: 'WHERE ' },
  { label: 'AND', insert: 'AND ' },
  { label: 'OR', insert: 'OR ' },
  { label: 'JOIN', insert: 'JOIN ' },
  { label: 'LEFT JOIN', insert: 'LEFT JOIN ' },
  { label: 'ON', insert: 'ON ' },
  { label: 'GROUP BY', insert: 'GROUP BY ' },
  { label: 'HAVING', insert: 'HAVING ' },
  { label: 'ORDER BY', insert: 'ORDER BY ' },
  { label: 'DESC', insert: 'DESC' },
  { label: 'ASC', insert: 'ASC' },
  { label: 'LIMIT', insert: 'LIMIT ' },
  { label: 'OFFSET', insert: 'OFFSET ' },
  { label: 'AS', insert: 'AS ' },
  { label: 'DISTINCT', insert: 'DISTINCT ' },
  { label: 'LIKE', insert: 'LIKE ' },
  { label: 'IN ()', insert: 'IN ()', cursorOffset: -1 },
  { label: 'BETWEEN', insert: 'BETWEEN ' },
  { label: 'IS NULL', insert: 'IS NULL' },
  { label: 'COUNT(*)', insert: 'COUNT(*)' },
  { label: 'SUM()', insert: 'SUM()', cursorOffset: -1 },
  { label: 'AVG()', insert: 'AVG()', cursorOffset: -1 },
  { label: 'COALESCE()', insert: 'COALESCE()', cursorOffset: -1 },
  { label: '*', insert: '* ' },
  { label: '=', insert: '= ' },
  { label: ',', insert: ', ' },
  { label: "''", insert: "''", cursorOffset: -1 },
  { label: ';', insert: ';' }
];

export function insertAtCursor(textarea, rawText, cursorOffset = 0) {
  if (!textarea) return false;
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);

  const noLeadingSpace = /^[,;.)]/.test(rawText);
  const needsSpace =
    !noLeadingSpace &&
    before.length > 0 &&
    !/[\s(.'"]$/.test(before);

  const inserted = (needsSpace ? ' ' : '') + rawText;
  textarea.value = before + inserted + after;

  const newPos = start + inserted.length + cursorOffset;
  textarea.focus();
  textarea.setSelectionRange(newPos, newPos);
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
}

export function createSqlToolbar(textarea, onOpenSchema) {
  const kwRow = el(
    'div',
    { class: 'sql-bar-row', dir: 'ltr', role: 'toolbar', 'aria-label': 'نوار میانبر کلیدواژه‌های SQL' },
    SQL_KEYWORDS_BAR.map((item) =>
      el(
        'button',
        {
          type: 'button',
          class: `kw-chip ${/^[*=,;']/.test(item.label) ? 'is-sym' : ''}`,
          onMouseDown: (e) => e.preventDefault(), // Keep focus in textarea on mobile/desktop
          onClick: () => insertAtCursor(textarea, item.insert, item.cursorOffset || 0)
        },
        item.label
      )
    )
  );

  const tableRow = el(
    'div',
    { class: 'sql-bar-row is-tables', dir: 'ltr', role: 'toolbar', 'aria-label': 'جدول‌های دیتابیس' },
    SCHEMA_META.map((tbl) =>
      el(
        'button',
        {
          type: 'button',
          class: 'tbl-chip',
          onMouseDown: (e) => e.preventDefault(),
          onClick: () => insertAtCursor(textarea, tbl.name)
        },
        tbl.name
      )
    ),
    el(
      'button',
      {
        type: 'button',
        class: 'tbl-chip is-schema-more',
        dir: 'rtl',
        onClick: () => onOpenSchema && onOpenSchema()
      },
      '🗄️ همه ستون‌ها...'
    )
  );

  return el('div', { class: 'sql-toolbar' }, kwRow, tableRow);
}
