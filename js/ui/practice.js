// SQL Master — Core Practice Arena (Block Mode, Typing Mode, Quizzes & Speed Drill)

import { evaluateExercise } from '../db.js';
import {
  EXERCISES,
  getExerciseById,
  getLessonById,
  getPhaseById,
  getSqlExercises
} from '../curriculum.js';
import { store } from '../store.js';
import {
  el,
  toFaNum,
  renderRichText,
  renderResultTable,
  assembleSqlBlocks,
  classifySqlToken,
  shuffleArray,
  showToast
} from './helpers.js';
import { createSqlToolbar, insertAtCursor } from './sqlToolbar.js';
import { setSchemaInsertHandler } from './schemaModal.js';

let currentExerciseId = EXERCISES[0].id;
let activeMode = null; // 'blocks' | 'typing'
let blockBank = [];    // [{ id, text }]
let placedIds = [];    // array of bank item ids
let typedSql = '';
let showHint = false;
let showSolution = false;
let showExpectedTable = false;
let lastEval = null;
let selectedQuizIdx = null;
let activeTextarea = null;

// Speed Drill state
let speedState = null; // { queue: Exercise[], index, score, secondsLeft, timerId, finished }

export function selectExercise(exerciseId) {
  stopSpeedTimer();
  speedState = null;
  currentExerciseId = exerciseId;
  resetExerciseLocalState();
}

export function startSpeedDrillSession() {
  stopSpeedTimer();
  const pool = shuffleArray(getSqlExercises().filter((e) => e.type === 'sql-select'));
  const queue = pool.slice(0, 5);
  speedState = {
    queue,
    index: 0,
    score: 0,
    secondsLeft: 180, // 3 minutes
    timerId: null,
    finished: false
  };
  currentExerciseId = queue[0].id;
  activeMode = 'typing'; // Speed drill builds real typing fluency!
  resetExerciseLocalState(true);
}

export function stopSpeedTimer() {
  if (speedState?.timerId) {
    clearInterval(speedState.timerId);
    speedState.timerId = null;
  }
}

function resetExerciseLocalState(forceTyping = false) {
  const ex = getExerciseById(currentExerciseId) || EXERCISES[0];
  activeMode = forceTyping ? 'typing' : store.get().preferredMode || 'blocks';
  typedSql = '';
  placedIds = [];
  showHint = false;
  showSolution = false;
  showExpectedTable = false;
  lastEval = null;
  selectedQuizIdx = null;

  if (ex.blocks) {
    const allTokens = [...ex.blocks, ...(ex.distractors || [])];
    blockBank = shuffleArray(allTokens.map((text, idx) => ({ id: `${ex.id}-${idx}`, text })));
  } else {
    blockBank = [];
  }
}

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function renderPracticeView(container, actions) {
  container.textContent = '';

  // Wire schema modal click-to-insert into active textarea
  setSchemaInsertHandler((identifier) => {
    if (activeTextarea && document.body.contains(activeTextarea)) {
      return insertAtCursor(activeTextarea, identifier);
    }
    return false;
  });

  // Handle Speed Drill finished summary screen
  if (speedState && speedState.finished) {
    renderSpeedSummary(container, actions);
    return;
  }

  const ex = getExerciseById(currentExerciseId) || EXERCISES[0];
  const lesson = getLessonById(ex.lessonId);
  const phase = getPhaseById(ex.phase);
  const state = store.get();
  const isCompleted = Boolean(state.completedExercises[ex.id]);
  const exIndex = EXERCISES.findIndex((item) => item.id === ex.id);

  // Speed Drill top banner + countdown
  if (speedState && !speedState.finished) {
    const timerSpan = el('span', { class: 'speed-timer-num', dir: 'ltr' }, formatTimer(speedState.secondsLeft));
    if (!speedState.timerId) {
      speedState.timerId = setInterval(() => {
        if (!speedState) return;
        speedState.secondsLeft -= 1;
        if (timerSpan.isConnected) {
          timerSpan.textContent = formatTimer(Math.max(0, speedState.secondsLeft));
        }
        if (speedState.secondsLeft <= 0) {
          stopSpeedTimer();
          speedState.finished = true;
          store.recordSpeedDrill(speedState.score);
          renderPracticeView(container, actions);
        }
      }, 1000);
    }

    container.appendChild(
      el(
        'div',
        { class: 'speed-banner' },
        el(
          'div',
          { class: 'speed-banner-info' },
          el('span', { class: 'speed-badge' }, `⚡ تمرین سرعتی • سوال ${toFaNum(speedState.index + 1)} از ${toFaNum(speedState.queue.length)}`),
          el('span', { class: 'speed-score-pill' }, `امتیاز: ${toFaNum(speedState.score)}`)
        ),
        el(
          'div',
          { class: 'speed-banner-right' },
          timerSpan,
          el(
            'button',
            {
              type: 'button',
              class: 'btn btn-ghost btn-xs',
              onClick: () => {
                stopSpeedTimer();
                speedState = null;
                renderPracticeView(container, actions);
              }
            },
            'خروج'
          )
        )
      )
    );
  }

  // Exercise Navigation Header
  const navBar = el(
    'div',
    { class: 'practice-nav-bar' },
    el(
      'div',
      { class: 'practice-meta-pills' },
      el('span', { class: 'pill pill-indigo' }, phase ? (phase.id === 6 ? '🏆 چالش واقعی' : `فاز ${toFaNum(phase.id)}`) : ''),
      lesson && lesson.id <= 42
        ? el('span', { class: 'pill pill-muted' }, `جلسه ${toFaNum(lesson.id)}`)
        : null,
      el('span', { class: 'pill pill-amber' }, `+${toFaNum(ex.xp || 20)} XP`),
      isCompleted ? el('span', { class: 'pill pill-emerald' }, '✅ حل‌شده') : null
    ),
    !speedState
      ? el(
          'div',
          { class: 'practice-stepper' },
          el(
            'button',
            {
              type: 'button',
              class: 'icon-btn-sm',
              disabled: exIndex <= 0,
              'aria-label': 'تمرین قبلی',
              title: 'تمرین قبلی',
              onClick: () => {
                if (exIndex > 0) {
                  selectExercise(EXERCISES[exIndex - 1].id);
                  renderPracticeView(container, actions);
                }
              }
            },
            '→'
          ),
          el('span', { class: 'step-counter' }, `${toFaNum(exIndex + 1)} / ${toFaNum(EXERCISES.length)}`),
          el(
            'button',
            {
              type: 'button',
              class: 'icon-btn-sm',
              disabled: exIndex >= EXERCISES.length - 1,
              'aria-label': 'تمرین بعدی',
              title: 'تمرین بعدی',
              onClick: () => {
                if (exIndex < EXERCISES.length - 1) {
                  selectExercise(EXERCISES[exIndex + 1].id);
                  renderPracticeView(container, actions);
                }
              }
            },
            '←'
          )
        )
      : null
  );

  // Task Card
  const taskCard = el(
    'section',
    { class: 'task-card' },
    el('h1', { class: 'task-title' }, ex.title),
    el('p', { class: 'task-prompt' }, renderRichText(ex.prompt)),
    ex.codeSnippet
      ? el('pre', { class: 'code-snippet', dir: 'ltr' }, el('code', {}, ex.codeSnippet))
      : null
  );

  container.append(navBar, taskCard);

  if (ex.type === 'quiz') {
    activeTextarea = null;
    renderQuizArea(container, ex, exIndex, actions);
  } else {
    renderSqlPracticeArea(container, ex, exIndex, actions);
  }
}

function renderQuizArea(container, ex, exIndex, actions) {
  const answered = selectedQuizIdx !== null;
  const isRight = selectedQuizIdx === ex.correctIndex;

  const optionsWrap = el(
    'div',
    { class: 'quiz-options' },
    ex.options.map((opt, idx) => {
      let stateClass = '';
      if (answered) {
        if (idx === ex.correctIndex) stateClass = 'is-correct';
        else if (idx === selectedQuizIdx) stateClass = 'is-wrong';
      }
      return el(
        'button',
        {
          type: 'button',
          class: `quiz-opt-btn ${stateClass}`,
          disabled: answered && isRight,
          onClick: () => {
            selectedQuizIdx = idx;
            if (idx === ex.correctIndex) {
              const { xpEarned } = store.markExerciseCompleted(ex.id, 'quiz', ex.xp || 15);
              showToast(`آفرین! +${toFaNum(xpEarned)} XP`, 'success');
            }
            renderPracticeView(container, actions);
          }
        },
        el('span', { class: 'quiz-opt-letter' }, toFaNum(idx + 1)),
        el('span', { class: 'quiz-opt-text' }, renderRichText(opt))
      );
    })
  );

  container.appendChild(optionsWrap);

  if (answered) {
    const feedback = el(
      'section',
      { class: `feedback-card ${isRight ? 'is-success' : 'is-error'}`, 'aria-live': 'polite' },
      el('strong', { class: 'feedback-head' }, isRight ? '✅ دقیقاً درسته!' : '❌ نه، دوباره امتحان کن!'),
      el('p', { class: 'feedback-text' }, isRight ? renderRichText(ex.explanation) : 'گزینه درست را دوباره بررسی کن — نکته آموزشی پس از پاسخ صحیح نمایش داده می‌شود.'),
      isRight && exIndex < EXERCISES.length - 1
        ? el(
            'button',
            {
              type: 'button',
              class: 'btn btn-primary',
              onClick: () => {
                selectExercise(EXERCISES[exIndex + 1].id);
                renderPracticeView(container, actions);
              }
            },
            'تمرین بعدی ←'
          )
        : null
    );
    container.appendChild(feedback);
  }
}

function renderSqlPracticeArea(container, ex, exIndex, actions) {
  // Dual Mode Switcher (hidden during Speed Drill which enforces Typing Mode)
  if (!speedState) {
    const modeSwitch = el(
      'div',
      { class: 'segmented-control mode-switch', role: 'tablist', 'aria-label': 'حالت حل تمرین' },
      el(
        'button',
        {
          type: 'button',
          role: 'tab',
          'aria-selected': activeMode === 'blocks' ? 'true' : 'false',
          class: `seg-btn ${activeMode === 'blocks' ? 'is-active' : ''}`,
          onClick: () => {
            activeMode = 'blocks';
            store.setPreferredMode('blocks');
            renderPracticeView(container, actions);
          }
        },
        '🧩 حالت بلوکی (آشنایی)'
      ),
      el(
        'button',
        {
          type: 'button',
          role: 'tab',
          'aria-selected': activeMode === 'typing' ? 'true' : 'false',
          class: `seg-btn ${activeMode === 'typing' ? 'is-active' : ''}`,
          onClick: () => {
            // Carry over assembled blocks if user switches to typing to tweak!
            if (!typedSql.trim() && placedIds.length > 0) {
              typedSql = getAssembledBlockSql();
            }
            activeMode = 'typing';
            store.setPreferredMode('typing');
            renderPracticeView(container, actions);
          }
        },
        '⌨️ حالت تایپ (+۵ XP)'
      )
    );
    container.appendChild(modeSwitch);
  }

  const runCurrentSql = () => {
    const sql = activeMode === 'blocks' ? getAssembledBlockSql() : typedSql;
    const res = evaluateExercise(ex, sql);
    lastEval = res;
    showExpectedTable = false;

    if (res.passed) {
      if (speedState) {
        speedState.score += 1;
        store.markExerciseCompleted(ex.id, 'typing', ex.xp || 20);
        showToast(`🔥 عالی! کوئری ${toFaNum(speedState.score)} تایید شد`, 'success');
        if (speedState.index + 1 < speedState.queue.length) {
          speedState.index += 1;
          currentExerciseId = speedState.queue[speedState.index].id;
          resetExerciseLocalState(true);
        } else {
          stopSpeedTimer();
          speedState.finished = true;
          store.recordSpeedDrill(speedState.score);
        }
      } else {
        const { xpEarned } = store.markExerciseCompleted(ex.id, activeMode, ex.xp || 20);
        showToast(`سلطان کوئری! +${toFaNum(xpEarned)} XP`, 'success');
      }
    }

    renderPracticeView(container, actions);
  };

  if (activeMode === 'blocks') {
    activeTextarea = null;
    renderBlockBuilder(container, actions);
  } else {
    renderTypingEditor(container, actions, runCurrentSql);
  }

  // Primary Action Bar
  const actionBar = el(
    'div',
    { class: 'action-bar' },
    el(
      'button',
      {
        type: 'button',
        class: 'btn btn-primary btn-run',
        onClick: runCurrentSql
      },
      '▶️ اجرا و بررسی'
    ),
    el(
      'div',
      { class: 'secondary-actions' },
      el(
        'button',
        {
          type: 'button',
          class: `btn btn-ghost btn-sm ${showHint ? 'is-toggled' : ''}`,
          onClick: () => {
            showHint = !showHint;
            renderPracticeView(container, actions);
          }
        },
        '💡 راهنمایی'
      ),
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-ghost btn-sm',
          onClick: () => actions.openSchema()
        },
        '🗄️ جدول‌ها'
      ),
      !speedState
        ? el(
            'button',
            {
              type: 'button',
              class: `btn btn-ghost btn-sm ${showSolution ? 'is-toggled' : ''}`,
              onClick: () => {
                showSolution = !showSolution;
                renderPracticeView(container, actions);
              }
            },
            '👁️ جواب نمونه'
          )
        : el(
            'button',
            {
              type: 'button',
              class: 'btn btn-ghost btn-sm',
              onClick: () => {
                if (speedState.index + 1 < speedState.queue.length) {
                  speedState.index += 1;
                  currentExerciseId = speedState.queue[speedState.index].id;
                  resetExerciseLocalState(true);
                  renderPracticeView(container, actions);
                } else {
                  stopSpeedTimer();
                  speedState.finished = true;
                  store.recordSpeedDrill(speedState.score);
                  renderPracticeView(container, actions);
                }
              }
            },
            'رد کردن ⏭️'
          )
    )
  );

  container.appendChild(actionBar);

  // Optional Hint Box
  if (showHint && ex.hint) {
    container.appendChild(
      el(
        'div',
        { class: 'info-drawer is-hint' },
        el('strong', {}, '💡 راهنمایی: '),
        renderRichText(ex.hint)
      )
    );
  }

  // Optional Sample Solution Box
  if (showSolution && !speedState) {
    container.appendChild(
      el(
        'div',
        { class: 'info-drawer is-solution' },
        el(
          'div',
          { class: 'solution-head' },
          el('strong', {}, '👁️ جواب نمونه:'),
          el(
            'button',
            {
              type: 'button',
              class: 'btn btn-ghost btn-xs',
              onClick: () => {
                activeMode = 'typing';
                typedSql = ex.solution;
                renderPracticeView(container, actions);
              }
            },
            'کپی در ادیتور'
          )
        ),
        el('pre', { class: 'code-snippet', dir: 'ltr' }, el('code', {}, ex.solution))
      )
    );
  }

  // Evaluation Result & Live Output Table
  if (lastEval) {
    renderEvalPanel(container, ex, exIndex, lastEval, actions);
  }
}

function getAssembledBlockSql() {
  const tokens = placedIds
    .map((id) => blockBank.find((b) => b.id === id)?.text)
    .filter(Boolean);
  return assembleSqlBlocks(tokens);
}

function renderBlockBuilder(container, actions) {
  const placedItems = placedIds
    .map((id) => blockBank.find((b) => b.id === id))
    .filter(Boolean);

  const dropzone = el(
    'div',
    { class: 'block-dropzone', dir: 'ltr', 'aria-label': 'کوئری ساخته‌شده' },
    placedItems.length === 0
      ? el('span', { class: 'dropzone-placeholder', dir: 'rtl' }, 'روی بلوک‌های پایین ضربه بزن تا کوئری ساخته شود...')
      : placedItems.map((item) =>
          el(
            'button',
            {
              type: 'button',
              class: `sql-block is-placed ${classifySqlToken(item.text)}`,
              title: 'ضربه برای حذف',
              onClick: () => {
                placedIds = placedIds.filter((x) => x !== item.id);
                renderPracticeView(container, actions);
              }
            },
            item.text
          )
        )
  );

  const controls = el(
    'div',
    { class: 'block-controls' },
    el('span', { class: 'block-hint-label' }, 'ضربه روی بلوک چیده‌شده = حذف'),
    el(
      'div',
      { class: 'block-ctrl-btns' },
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-ghost btn-xs',
          disabled: placedIds.length === 0,
          onClick: () => {
            placedIds.pop();
            renderPracticeView(container, actions);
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
            renderPracticeView(container, actions);
          }
        },
        'پاک کردن'
      )
    )
  );

  const bankEl = el(
    'div',
    { class: 'block-bank', dir: 'ltr', 'aria-label': 'بانک بلوک‌های SQL' },
    blockBank.map((item) => {
      const used = placedIds.includes(item.id);
      return el(
        'button',
        {
          type: 'button',
          class: `sql-block ${classifySqlToken(item.text)} ${used ? 'is-used' : ''}`,
          disabled: used,
          onClick: () => {
            placedIds.push(item.id);
            renderPracticeView(container, actions);
          }
        },
        item.text
      );
    })
  );

  container.appendChild(el('section', { class: 'block-arena' }, dropzone, controls, bankEl));
}

function renderTypingEditor(container, actions, onSubmit) {
  const textarea = el('textarea', {
    class: 'sql-textarea',
    dir: 'ltr',
    rows: '4',
    placeholder: 'SELECT ... FROM ... WHERE ...;',
    autocapitalize: 'off',
    autocorrect: 'off',
    autocomplete: 'off',
    spellcheck: 'false',
    'aria-label': 'ادیتور نوشتن کوئری SQL'
  });
  textarea.value = typedSql;
  textarea.addEventListener('input', (e) => {
    typedSql = e.target.value;
  });
  textarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onSubmit();
    }
  });
  activeTextarea = textarea;

  const toolbar = createSqlToolbar(textarea, () => actions.openSchema());

  const clearBtn = el(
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
  );

  const editorWrap = el(
    'section',
    { class: 'editor-card' },
    el(
      'div',
      { class: 'editor-top' },
      el('span', { class: 'editor-label' }, '⌨️ ادیتور SQL (Ctrl+Enter برای اجرا)'),
      clearBtn
    ),
    textarea,
    toolbar
  );

  container.appendChild(editorWrap);
}

function renderEvalPanel(container, ex, exIndex, res, actions) {
  const tone = res.passed ? 'is-success' : res.nearMiss ? 'is-warning' : 'is-error';
  const heading = res.passed
    ? '🎉 دقیقاً درسته! سلطان کوئری!'
    : res.nearMiss
    ? '🟡 نتیجه درسته، ولی یک نکته هست!'
    : '❌ هنوز دقیقاً یکی نشده';

  const panel = el(
    'section',
    { class: `feedback-card ${tone}`, 'aria-live': 'polite' },
    el('strong', { class: 'feedback-head' }, heading),
    el('p', { class: 'feedback-text' }, res.error || res.message),
    res.rawError
      ? el('pre', { class: 'raw-sql-error', dir: 'ltr' }, res.rawError)
      : null,
    res.passed && ex.mysqlTip
      ? el('div', { class: 'mysql-tip-box' }, el('strong', {}, '💡 نکته MySQL: '), renderRichText(ex.mysqlTip))
      : null
  );

  // Next button on success
  if (res.passed && !speedState) {
    const btnRow = el('div', { class: 'feedback-actions' });
    if (activeMode === 'blocks') {
      btnRow.appendChild(
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-secondary btn-sm',
            onClick: () => {
              activeMode = 'typing';
              typedSql = '';
              lastEval = null;
              renderPracticeView(container, actions);
            }
          },
          '⌨️ حالا با تایپ امتحانش کن'
        )
      );
    }
    if (exIndex < EXERCISES.length - 1) {
      btnRow.appendChild(
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-primary',
            onClick: () => {
              selectExercise(EXERCISES[exIndex + 1].id);
              renderPracticeView(container, actions);
            }
          },
          'تمرین بعدی ←'
        )
      );
    }
    panel.appendChild(btnRow);
  }

  // Toggle Expected Table on mismatch
  if (!res.passed && res.expectedResult) {
    panel.appendChild(
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-ghost btn-sm',
          onClick: () => {
            showExpectedTable = !showExpectedTable;
            renderPracticeView(container, actions);
          }
        },
        showExpectedTable ? 'بستن جدول مورد انتظار' : '🔍 مقایسه با خروجی مورد انتظار'
      )
    );
  }

  container.appendChild(panel);

  if (res.userResult) {
    container.appendChild(
      renderResultTable(res.userResult, { title: 'خروجی کوئری تو' })
    );
  }

  if (showExpectedTable && res.expectedResult) {
    container.appendChild(
      renderResultTable(res.expectedResult, { title: 'خروجی مورد انتظار تمرین' })
    );
  }
}

function renderSpeedSummary(container, actions) {
  const total = speedState.queue.length;
  const score = speedState.score;
  const elapsed = 180 - Math.max(0, speedState.secondsLeft);

  container.appendChild(
    el(
      'section',
      { class: 'speed-summary-card' },
      el('div', { class: 'summary-emoji' }, score === total ? '🏆' : score >= 3 ? '🔥' : '💪'),
      el('h1', { class: 'summary-title' }, 'پایان چالش سرعتی!'),
      el(
        'p',
        { class: 'summary-sub' },
        `تعداد کوئری‌های صحیح: ${toFaNum(score)} از ${toFaNum(total)} • زمان: ${formatTimer(elapsed)}`
      ),
      el('div', { class: 'pill pill-amber' }, `+${toFaNum(score * 10)} XP جایزه سرعت`),
      el(
        'div',
        { class: 'btn-row' },
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-primary',
            onClick: () => {
              startSpeedDrillSession();
              renderPracticeView(container, actions);
            }
          },
          '⚡ یک دور دیگه!'
        ),
        el(
          'button',
          {
            type: 'button',
            class: 'btn btn-secondary',
            onClick: () => {
              speedState = null;
              actions.navigate('home');
            }
          },
          'بازگشت به خانه'
        )
      )
    )
  );
}
