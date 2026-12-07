// SQL Master — App Bootstrap, Router & PWA Lifecycle

import { initDatabaseEngine } from './db.js';
import { getNextUncompletedExercise } from './curriculum.js';
import { store } from './store.js';
import { renderHomeView } from './ui/home.js';
import { renderLessonsView, setPhaseFilter } from './ui/lessons.js';
import {
  renderPracticeView,
  selectExercise,
  startSpeedDrillSession,
  stopSpeedTimer
} from './ui/practice.js';
import { renderPlaygroundView } from './ui/playground.js';
import { openSchemaModal } from './ui/schemaModal.js';
import { openSettingsModal, applyTheme } from './ui/settingsModal.js';
import { toFaNum, showToast } from './ui/helpers.js';

let currentTab = 'home';
let deferredInstallPrompt = null;

const appMain = document.getElementById('app-main');
const streakValueEl = document.getElementById('header-streak');
const xpValueEl = document.getElementById('header-xp');
const installBtn = document.getElementById('install-pwa-btn');
const navButtons = Array.from(document.querySelectorAll('.bottom-nav-btn'));

const actions = {
  navigate(tab) {
    if (currentTab === 'practice' && tab !== 'practice') {
      stopSpeedTimer();
    }
    currentTab = tab;
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
  openExercise(exerciseId) {
    selectExercise(exerciseId);
    currentTab = 'practice';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
  openPhase(phaseId) {
    setPhaseFilter(phaseId);
    currentTab = 'lessons';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
  startSpeedDrill() {
    startSpeedDrillSession();
    currentTab = 'practice';
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
  openSchema() {
    openSchemaModal();
  }
};

function updateHeaderStats() {
  const state = store.get();
  if (streakValueEl) streakValueEl.textContent = toFaNum(state.streak);
  if (xpValueEl) xpValueEl.textContent = toFaNum(state.xp);
}

function updateBottomNav() {
  for (const btn of navButtons) {
    const active = btn.dataset.tab === currentTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  }
}

function renderCurrentView() {
  updateBottomNav();
  updateHeaderStats();

  if (currentTab === 'home') {
    renderHomeView(appMain, actions);
  } else if (currentTab === 'lessons') {
    renderLessonsView(appMain, actions);
  } else if (currentTab === 'practice') {
    renderPracticeView(appMain, actions);
  } else if (currentTab === 'playground') {
    renderPlaygroundView(appMain, actions);
  }
}

function setupControls() {
  for (const btn of navButtons) {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      if (tab === 'practice' && currentTab !== 'practice') {
        const nextEx = getNextUncompletedExercise(store.get().completedExercises);
        // Keep current exercise if already chosen, otherwise open next uncompleted
        if (!btn.dataset.openedOnce) {
          selectExercise(nextEx.id);
          btn.dataset.openedOnce = '1';
        }
      }
      actions.navigate(tab);
    });
  }

  document.getElementById('open-schema-btn')?.addEventListener('click', () => openSchemaModal());
  document.getElementById('open-settings-btn')?.addEventListener('click', () => openSettingsModal());
  document.getElementById('brand-home-btn')?.addEventListener('click', () => actions.navigate('home'));

  // Close buttons inside native dialogs
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('dialog')?.close();
    });
  });

  // Subscribe to store updates for live header stats
  store.subscribe(() => {
    updateHeaderStats();
  });

  // PWA Install Prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });

  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.hidden = true;
    if (outcome === 'accepted') {
      showToast('سلطان کوئری روی گوشی نصب شد! 🎉', 'success');
    }
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Ignore SW errors in restricted environments
    });
  }
}

async function bootstrap() {
  applyTheme(store.get().theme);
  setupControls();
  registerServiceWorker();

  // Select first uncompleted exercise by default
  const initialEx = getNextUncompletedExercise(store.get().completedExercises);
  selectExercise(initialEx.id);

  try {
    await initDatabaseEngine();
    document.getElementById('boot-loader')?.remove();
    renderCurrentView();
  } catch (err) {
    const loader = document.getElementById('boot-loader');
    if (loader) {
      loader.textContent = `خطا در راه‌اندازی موتور SQL: ${err.message || err}`;
    }
  }
}

bootstrap();
