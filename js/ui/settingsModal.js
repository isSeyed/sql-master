// SQL Master — Settings, Theme & JSON Backup Modal (<dialog>)

import { store } from '../store.js';
import { el, showToast, toFaNum } from './helpers.js';

let dialogEl = null;

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#0b1120');
  }
}

export function openSettingsModal() {
  if (!dialogEl) {
    dialogEl = document.getElementById('settings-dialog');
    dialogEl.addEventListener('click', (e) => {
      if (e.target === dialogEl) dialogEl.close();
    });
  }
  renderSettings();
  if (!dialogEl.open) {
    dialogEl.showModal();
  }
}

function renderSettings() {
  const state = store.get();
  const body = dialogEl.querySelector('.dialog-body');
  body.textContent = '';

  // 1. Theme selector
  const themeSection = el(
    'div',
    { class: 'settings-group' },
    el('h3', { class: 'settings-label' }, 'ظاهر برنامه (تم)'),
    el(
      'div',
      { class: 'segmented-control' },
      el(
        'button',
        {
          type: 'button',
          class: `seg-btn ${state.theme === 'dark' ? 'is-active' : ''}`,
          onClick: () => {
            store.setTheme('dark');
            applyTheme('dark');
            renderSettings();
          }
        },
        '🌙 تاریک (پیشنهادی)'
      ),
      el(
        'button',
        {
          type: 'button',
          class: `seg-btn ${state.theme === 'light' ? 'is-active' : ''}`,
          onClick: () => {
            store.setTheme('light');
            applyTheme('light');
            renderSettings();
          }
        },
        '☀️ روشن'
      )
    )
  );

  // 2. Daily goal selector
  const goalSection = el(
    'div',
    { class: 'settings-group' },
    el('h3', { class: 'settings-label' }, `هدف تمرین روزانه: ${toFaNum(state.dailyGoal)} تمرین در روز`),
    el(
      'div',
      { class: 'goal-chips' },
      [3, 5, 8, 10].map((goal) =>
        el(
          'button',
          {
            type: 'button',
            class: `chip-btn ${state.dailyGoal === goal ? 'is-active' : ''}`,
            onClick: () => {
              store.setDailyGoal(goal);
              renderSettings();
              showToast(`هدف روزانه روی ${toFaNum(goal)} تمرین تنظیم شد`, 'success');
            }
          },
          `${toFaNum(goal)} تمرین`
        )
      )
    )
  );

  // 3. Default practice mode
  const modeSection = el(
    'div',
    { class: 'settings-group' },
    el('h3', { class: 'settings-label' }, 'حالت پیش‌فرض تمرین'),
    el(
      'div',
      { class: 'segmented-control' },
      el(
        'button',
        {
          type: 'button',
          class: `seg-btn ${state.preferredMode === 'blocks' ? 'is-active' : ''}`,
          onClick: () => {
            store.setPreferredMode('blocks');
            renderSettings();
          }
        },
        '🧩 حالت بلوکی (آشنایی)'
      ),
      el(
        'button',
        {
          type: 'button',
          class: `seg-btn ${state.preferredMode === 'typing' ? 'is-active' : ''}`,
          onClick: () => {
            store.setPreferredMode('typing');
            renderSettings();
          }
        },
        '⌨️ حالت تایپ (حرفه‌ای)'
      )
    )
  );

  // 4. Backup Export / Import
  const fileInput = el('input', {
    type: 'file',
    accept: 'application/json,.json',
    hidden: true,
    onChange: async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        store.importJSON(text);
        applyTheme(store.get().theme);
        showToast('پیشرفت شما با موفقیت بازیابی شد!', 'success');
        dialogEl.close();
      } catch (err) {
        showToast(err.message || 'خطا در خواندن فایل پشتیبان', 'error');
      }
    }
  });

  const backupSection = el(
    'div',
    { class: 'settings-group' },
    el('h3', { class: 'settings-label' }, 'پشتیبان‌گیری از پیشرفت (JSON)'),
    el(
      'p',
      { class: 'settings-hint' },
      'پیشرفتت روی حافظه گوشی ذخیره می‌شود. برای انتقال بین گوشی و لپ‌تاپ می‌توانی خروجی JSON بگیری.'
    ),
    el(
      'div',
      { class: 'btn-row' },
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-secondary',
          onClick: () => {
            const blob = new Blob([store.exportJSON()], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = el('a', { href: url, download: 'sql-master-backup.json' });
            a.click();
            URL.revokeObjectURL(url);
            showToast('فایل پشتیبان دانلود شد', 'success');
          }
        },
        '⬇️ خروجی بکاپ'
      ),
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-secondary',
          onClick: () => fileInput.click()
        },
        '⬆️ بازیابی بکاپ'
      ),
      fileInput
    )
  );

  // 5. Danger zone reset
  const resetSection = el(
    'div',
    { class: 'settings-group settings-danger' },
    el('h3', { class: 'settings-label' }, 'شروع مجدد'),
    el(
      'button',
      {
        type: 'button',
        class: 'btn btn-danger',
        onClick: () => {
          if (window.confirm('مطمئنی می‌خوای کل پیشرفت، استریک و تمرین‌های انجام‌شده پاک بشن؟')) {
            store.resetAll();
            applyTheme(store.get().theme);
            showToast('پیشرفت ریست شد.', 'info');
            dialogEl.close();
          }
        }
      },
      '🗑️ پاک کردن کل پیشرفت'
    )
  );

  body.append(themeSection, goalSection, modeSection, backupSection, resetSection);
}
