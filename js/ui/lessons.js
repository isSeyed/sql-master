// SQL Master — 42-Lesson Syllabus & Phase Explorer View

import { PHASES, LESSONS, getExercisesForLesson } from '../curriculum.js';
import { store } from '../store.js';
import { el, toFaNum } from './helpers.js';

let activePhaseFilter = 'all';

export function setPhaseFilter(phaseId) {
  activePhaseFilter = phaseId;
}

export function renderLessonsView(container, actions) {
  const state = store.get();
  container.textContent = '';

  const watchedCount = Object.keys(state.watchedLessons).length;

  // Header summary
  const header = el(
    'section',
    { class: 'view-head' },
    el('h1', { class: 'view-title' }, '📚 سرفصل دوره جامع MySQL'),
    el(
      'p',
      { class: 'view-subtitle' },
      `۴۲ جلسه دوره سبزلرن + چالش‌های واقعی • ویدیوهای دیده‌شده: ${toFaNum(watchedCount)} از ۴۲`
    )
  );

  // Horizontal scrollable phase filter pills
  const filterBar = el(
    'div',
    { class: 'filter-bar', role: 'tablist', 'aria-label': 'فیلتر فازهای دوره' },
    el(
      'button',
      {
        type: 'button',
        role: 'tab',
        'aria-selected': activePhaseFilter === 'all' ? 'true' : 'false',
        class: `filter-pill ${activePhaseFilter === 'all' ? 'is-active' : ''}`,
        onClick: () => {
          activePhaseFilter = 'all';
          renderLessonsView(container, actions);
        }
      },
      'همه فازها'
    ),
    PHASES.map((p) =>
      el(
        'button',
        {
          type: 'button',
          role: 'tab',
          'aria-selected': activePhaseFilter === p.id ? 'true' : 'false',
          class: `filter-pill ${activePhaseFilter === p.id ? 'is-active' : ''}`,
          onClick: () => {
            activePhaseFilter = p.id;
            renderLessonsView(container, actions);
          }
        },
        p.id === 6 ? '🏆 چالش‌های واقعی' : `فاز ${toFaNum(p.id)}`
      )
    )
  );

  const phasesToShow =
    activePhaseFilter === 'all'
      ? PHASES
      : PHASES.filter((p) => p.id === activePhaseFilter);

  const listRoot = el('div', { class: 'syllabus-groups' });

  for (const phase of phasesToShow) {
    const phaseLessons = LESSONS.filter((l) => l.phase === phase.id);

    const groupEl = el(
      'section',
      { class: 'syllabus-phase-group' },
      el(
        'div',
        { class: 'syllabus-phase-header' },
        el('span', { class: 'phase-dot', style: `background: ${phase.accent}` }),
        el(
          'div',
          {},
          el('h2', { class: 'syllabus-phase-title' }, phase.title),
          el('p', { class: 'syllabus-phase-sub' }, phase.subtitle)
        )
      ),
      el(
        'div',
        { class: 'lesson-cards' },
        phaseLessons.map((lesson) => {
          const exs = getExercisesForLesson(lesson.id);
          const doneExs = exs.filter((e) => state.completedExercises[e.id]).length;
          const allExDone = exs.length > 0 && doneExs === exs.length;
          const isWatched = store.isLessonWatched(lesson.id);

          return el(
            'article',
            { class: `lesson-card ${allExDone ? 'is-mastered' : ''}` },
            el(
              'div',
              { class: 'lesson-card-head' },
              lesson.id <= 42
                ? el(
                    'label',
                    { class: 'watch-check', title: 'تیک مشاهده ویدیو جلسه' },
                    el('input', {
                      type: 'checkbox',
                      checked: isWatched,
                      'aria-label': `تیک دیدن جلسه ${lesson.id}`,
                      onChange: () => {
                        store.toggleLessonWatched(lesson.id);
                        renderLessonsView(container, actions);
                      }
                    }),
                    el('span', { class: 'watch-box' }, isWatched ? '✓' : '')
                  )
                : el('span', { class: 'boss-badge' }, '🏆'),
              el(
                'div',
                { class: 'lesson-title-wrap' },
                el(
                  'h3',
                  { class: 'lesson-title' },
                  lesson.id <= 42 ? `${toFaNum(lesson.id)}. ${lesson.title}` : lesson.title
                )
              ),
              lesson.url
                ? el(
                    'a',
                    {
                      href: lesson.url,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      class: 'lesson-video-link',
                      'aria-label': `مشاهده ویدیو جلسه ${lesson.id} در سبزلرن`,
                      title: 'باز کردن جلسه در سبزلرن'
                    },
                    '🎬 ویدیو'
                  )
                : null
            ),
            el(
              'div',
              { class: 'lesson-exercises-list' },
              exs.map((ex) => {
                const done = Boolean(state.completedExercises[ex.id]);
                const typeBadge =
                  ex.type === 'quiz'
                    ? 'کوئیز'
                    : ex.type === 'sql-mutate'
                    ? 'SQL تغییر'
                    : 'SQL کوئری';
                return el(
                  'button',
                  {
                    type: 'button',
                    class: `exercise-row-btn ${done ? 'is-done' : ''}`,
                    onClick: () => actions.openExercise(ex.id)
                  },
                  el('span', { class: 'ex-status-icon' }, done ? '✅' : '▶️'),
                  el('span', { class: 'ex-row-title' }, ex.title),
                  el('span', { class: `ex-type-tag is-${ex.type}` }, typeBadge)
                );
              })
            )
          );
        })
      )
    );

    listRoot.appendChild(groupEl);
  }

  container.append(header, filterBar, listRoot);
}
