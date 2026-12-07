// SQL Master — Safe DOM & Formatting Helpers

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class' || k === 'className') {
      node.className = v;
    } else if (k === 'dataset' && typeof v === 'object') {
      for (const [dk, dv] of Object.entries(v)) {
        node.dataset[dk] = String(dv);
      }
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'open') {
      node[k] = Boolean(v);
    } else {
      node.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const child of children.flat()) {
    if (child === undefined || child === null || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFaNum(n) {
  return String(n).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

/**
 * Safely renders Persian prose containing `inline code` and **bold** spans without innerHTML.
 */
export function renderRichText(text) {
  const frag = document.createDocumentFragment();
  const str = String(text || '');
  // Split by `code` or **bold**
  const regex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIdx = 0;
  let match;
  while ((match = regex.exec(str)) !== null) {
    if (match.index > lastIdx) {
      frag.appendChild(document.createTextNode(str.slice(lastIdx, match.index)));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      frag.appendChild(
        el('code', { class: 'inline-sql', dir: 'ltr' }, token.slice(1, -1))
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      frag.appendChild(el('strong', {}, token.slice(2, -2)));
    }
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < str.length) {
    frag.appendChild(document.createTextNode(str.slice(lastIdx)));
  }
  return frag;
}

/**
 * Renders a sql.js result object { columns, values } as a responsive accessible table.
 */
export function renderResultTable(result, options = {}) {
  const { title = null, compact = false, maxRows = 50 } = options;

  const wrapper = el('div', { class: `result-table-card ${compact ? 'is-compact' : ''}` });

  if (!result || !result.columns || result.columns.length === 0) {
    wrapper.appendChild(
      el('div', { class: 'empty-result' }, 'خروجی جدول خالی است (۰ سطر).')
    );
    return wrapper;
  }

  const totalRows = result.values ? result.values.length : 0;
  const headerBar = el(
    'div',
    { class: 'result-table-header' },
    el('span', { class: 'result-table-title' }, title || 'خروجی جدول'),
    el('span', { class: 'result-row-badge' }, `${toFaNum(totalRows)} سطر`)
  );
  wrapper.appendChild(headerBar);

  if (totalRows === 0) {
    wrapper.appendChild(
      el('div', { class: 'empty-result' }, 'هیچ سطری با این شرط پیدا نشد (۰ سطر).')
    );
    return wrapper;
  }

  const scrollBox = el('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': title || 'نتیجه کوئری SQL' });
  const table = el('table', { class: 'sql-table', dir: 'ltr' });

  const thead = el(
    'thead',
    {},
    el(
      'tr',
      {},
      result.columns.map((col) => el('th', { scope: 'col' }, col))
    )
  );
  table.appendChild(thead);

  const tbody = el('tbody');
  const slice = result.values.slice(0, maxRows);
  for (const row of slice) {
    const tr = el('tr');
    for (const val of row) {
      if (val === null || val === undefined) {
        tr.appendChild(el('td', {}, el('span', { class: 'null-pill' }, 'NULL')));
      } else if (typeof val === 'number') {
        const display = Number.isInteger(val) ? String(val) : Number(val.toFixed(2)).toString();
        tr.appendChild(el('td', { class: 'num-cell' }, display));
      } else {
        tr.appendChild(el('td', {}, String(val)));
      }
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  scrollBox.appendChild(table);
  wrapper.appendChild(scrollBox);

  if (totalRows > maxRows) {
    wrapper.appendChild(
      el('div', { class: 'table-footnote' }, `نمایش ${toFaNum(maxRows)} سطر اول از ${toFaNum(totalRows)} سطر`)
    );
  }

  return wrapper;
}

export function assembleSqlBlocks(tokens) {
  return tokens
    .join(' ')
    .replace(/\s+,/g, ',')
    .replace(/\s+;/g, ';')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')');
}

export function classifySqlToken(token) {
  const t = token.trim();
  if (/^('.*'|\d+)$/.test(t)) return 'tok-val';
  if (/^[,;()=<>!*+/\-]+$/.test(t)) return 'tok-op';
  if (
    /^(SELECT|FROM|WHERE|AND|OR|NOT|IN|BETWEEN|LIKE|IS NULL|IS NOT NULL|ORDER BY|GROUP BY|HAVING|LIMIT|OFFSET|JOIN|INNER JOIN|LEFT JOIN|RIGHT JOIN|ON|AS|DISTINCT|UNION|INTERSECT|EXCEPT|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM|CREATE TABLE|DROP TABLE|IF EXISTS|ALTER TABLE|ADD COLUMN|CREATE INDEX|CREATE TRIGGER|AFTER INSERT ON|BEFORE DELETE ON|BEGIN|END;|ASC|DESC|INTEGER PRIMARY KEY|TEXT|INTEGER|VARCHAR|CHECK|UNIQUE|DEFAULT)/i.test(
      t
    )
  ) {
    return 'tok-kw';
  }
  return 'tok-id';
}

export function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function showToast(message, tone = 'info') {
  const root = document.getElementById('toast-container');
  if (!root) return;
  const toast = el('div', { class: `toast toast-${tone}`, role: 'status' }, message);
  root.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}
