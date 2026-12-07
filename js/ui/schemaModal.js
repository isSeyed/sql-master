// SQL Master — Interactive Database Schema Explorer (<dialog>)

import { SCHEMA_META, createFreshDb, getTablePreview } from '../db.js';
import { el, renderResultTable, showToast } from './helpers.js';

let dialogEl = null;
let onInsertIdentifier = null;

export function setSchemaInsertHandler(handler) {
  onInsertIdentifier = handler;
}

export function openSchemaModal() {
  if (!dialogEl) {
    dialogEl = document.getElementById('schema-dialog');
    // Light-dismiss fallback for browsers without closedby="any"
    dialogEl.addEventListener('click', (e) => {
      if (e.target === dialogEl) dialogEl.close();
    });
  }
  renderSchemaContent();
  if (!dialogEl.open) {
    dialogEl.showModal();
  }
}

function renderSchemaContent() {
  const body = dialogEl.querySelector('.dialog-body');
  body.textContent = '';

  const intro = el(
    'p',
    { class: 'dialog-subtitle' },
    'دیتابیس فروشگاه آنلاین با ۵ جدول مرتبط. روی نام هر جدول یا ستون ضربه بزن تا کپی یا داخل ادیتور درج شود.'
  );
  body.appendChild(intro);

  let previewDb = null;
  try {
    previewDb = createFreshDb();
  } catch {
    previewDb = null;
  }

  for (const table of SCHEMA_META) {
    const previewContainer = el('div', { class: 'schema-preview-slot', hidden: true });

    const togglePreviewBtn = el(
      'button',
      {
        type: 'button',
        class: 'btn btn-ghost btn-sm',
        onClick: () => {
          const willShow = previewContainer.hidden;
          previewContainer.hidden = !willShow;
          togglePreviewBtn.textContent = willShow ? 'بستن نمونه دیتا' : 'نمونه دیتا';
          if (willShow && previewContainer.childElementCount === 0 && previewDb) {
            const sample = getTablePreview(previewDb, table.name, 5);
            previewContainer.appendChild(
              renderResultTable(sample, { title: `۵ سطر اول ${table.name}`, compact: true })
            );
          }
        }
      },
      'نمونه دیتا'
    );

    const card = el(
      'section',
      { class: 'schema-card' },
      el(
        'div',
        { class: 'schema-card-head' },
        el(
          'div',
          { class: 'schema-card-title-group' },
          el(
            'button',
            {
              type: 'button',
              class: 'schema-table-btn',
              dir: 'ltr',
              onClick: () => handlePick(table.name)
            },
            table.name
          ),
          el('span', { class: 'schema-fa-label' }, table.title)
        ),
        togglePreviewBtn
      ),
      el('p', { class: 'schema-desc' }, table.description),
      el(
        'div',
        { class: 'schema-cols', dir: 'ltr' },
        table.columns.map((col) =>
          el(
            'button',
            {
              type: 'button',
              class: 'schema-col-chip',
              onClick: () => handlePick(col.name)
            },
            el('span', { class: 'col-name' }, col.name),
            el('span', { class: 'col-type' }, col.type),
            col.key ? el('span', { class: `col-key ${col.key.startsWith('FK') ? 'is-fk' : 'is-pk'}` }, col.key) : null,
            col.nullable ? el('span', { class: 'col-null' }, 'NULL?') : null
          )
        )
      ),
      previewContainer
    );

    body.appendChild(card);
  }

  dialogEl.addEventListener(
    'close',
    () => {
      if (previewDb) {
        try {
          previewDb.close();
        } catch {
          // ignore
        }
        previewDb = null;
      }
    },
    { once: true }
  );
}

function handlePick(identifier) {
  if (typeof onInsertIdentifier === 'function') {
    const inserted = onInsertIdentifier(identifier);
    if (inserted) {
      showToast(`«${identifier}» داخل ادیتور درج شد`, 'success');
      dialogEl?.close();
      return;
    }
  }
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(identifier).catch(() => {});
  }
  showToast(`«${identifier}» کپی شد`, 'info');
}
