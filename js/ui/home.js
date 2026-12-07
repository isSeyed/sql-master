// SQL Master — Home Dashboard & 1-Month Roadmap View

import {
  PHASES,
  EXERCISES,
  getExercisesForPhase,
  getNextUncompletedExercise,
  getLessonById
} from '../curriculum.js';
import { store } from '../store.js';
import { el, toFaNum } from './helpers.js';

export function renderHomeView(container, actions) {
  const state = store.get();
  container.textContent = '';

  const totalExercises = EXERCISES.length;
  const completedCount = Object.keys(state.completedExercises).filter((id) =>
    EXERCISES.some((e) => e.id === id)
  ).length;
  const overallPct = Math.round((completedCount / totalExercises) * 100);
  const dailyPct = Math.min(100, Math.round((state.dailyCount / state.dailyGoal) * 100));
  const roadmapDay = store.getRoadmapDay();
  const nextEx = getNextUncompletedExercise(state.completedExercises);
  const nextLesson = getLessonById(nextEx.lessonId);

  // 1. Hero Mission Card
  const hero = el(
    'section',
    { class: 'hero-card' },
    el(
      'div',
      { class: 'hero-top-row' },
      el('span', { class: 'pill pill-amber' }, `📅 روز ${toFaNum(roadmapDay)} از ۳۰`),
      el(
        'span',
        { class: 'pill pill-emerald' },
        `${toFaNum(completedCount)} از ${toFaNum(totalExercises)} تمرین (${toFaNum(overallPct)}٪)`
      )
    ),
    el('h1', { class: 'hero-title' }, 'مسیر «سلطان کوئری»'),
    el(
      'p',
      { class: 'hero-subtitle' },
      completedCount === 0
        ? 'هر روز ۱۵ دقیقه تمرین عملی روی دیتابیس واقعی فروشگاه — بدون نیاز به سرور و کاملاً آفلاین!'
        : state.dailyCount >= state.dailyGoal
        ? '🎉 هدف امروزت کامل شد! عالی پیش رفتی — می‌تونی تمرین اضافه یا چالش سرعتی بزنی.'
        : `امروز ${toFaNum(state.dailyCount)} از ${toFaNum(state.dailyGoal)} تمرین روزانه رو زدی. بزن بریم بعدی!`
    ),
    // Daily goal bar
    el(
      'div',
      { class: 'progress-block' },
      el(
        'div',
        { class: 'progress-labels' },
        el('span', {}, 'هدف روزانه'),
        el('span', { class: 'progress-val' }, `${toFaNum(state.dailyCount)} / ${toFaNum(state.dailyGoal)}`)
      ),
      el(
        'div',
        { class: 'progress-track', role: 'progressbar', 'aria-valuenow': dailyPct, 'aria-valuemin': 0, 'aria-valuemax': 100 },
        el('div', { class: 'progress-fill is-emerald', style: `width: ${dailyPct}%` })
      )
    ),
    // Next Exercise Card Preview + CTA
    el(
      'div',
      { class: 'next-mission-box' },
      el(
        'div',
        { class: 'next-mission-info' },
        el('span', { class: 'next-mission-eyebrow' }, nextLesson ? `جلسه ${toFaNum(nextLesson.id)}: ${nextLesson.title}` : 'تمرین پیشنهادی'),
        el('strong', { class: 'next-mission-title' }, nextEx.title)
      ),
      el(
        'button',
        {
          type: 'button',
          class: 'btn btn-primary btn-lg',
          onClick: () => actions.openExercise(nextEx.id)
        },
        completedCount === 0 ? '🚀 شروع اولین تمرین' : '▶️ ادامه تمرین بعدی'
      )
    )
  );

  // 2. Quick Actions Grid (Speed Drill, Playground, Boss Challenges)
  const quickGrid = el(
    'section',
    { class: 'quick-grid', 'aria-label': 'دسترسی سریع' },
    el(
      'button',
      {
        type: 'button',
        class: 'quick-card quick-speed',
        onClick: () => actions.startSpeedDrill()
      },
      el('span', { class: 'quick-icon' }, '⚡'),
      el('strong', { class: 'quick-title' }, 'تمرین سرعتی'),
      el(
        'span',
        { class: 'quick-sub' },
        state.bestSpeedScore > 0
          ? `۵ کوئری در ۳ دقیقه • رکورد: ${toFaNum(state.bestSpeedScore)}`
          : '۵ کوئری تایپی در ۳ دقیقه'
      )
    ),
    el(
      'button',
      {
        type: 'button',
        class: 'quick-card quick-boss',
        onClick: () => actions.openPhase(6)
      },
      el('span', { class: 'quick-icon' }, '🏆'),
      el('strong', { class: 'quick-title' }, 'چالش‌های واقعی'),
      el('span', { class: 'quick-sub' }, 'JOIN + GROUP BY + Subquery')
    ),
    el(
      'button',
      {
        type: 'button',
        class: 'quick-card quick-lab',
        onClick: () => actions.navigate('playground')
      },
      el('span', { class: 'quick-icon' }, '🧪'),
      el('strong', { class: 'quick-title' }, 'آزمایشگاه آزاد'),
      el('span', { class: 'quick-sub' }, 'اجرای آزاد هر کوئری SQL')
    ),
    el(
      'button',
      {
        type: 'button',
        class: 'quick-card quick-schema',
        onClick: () => actions.openSchema()
      },
      el('span', { class: 'quick-icon' }, '🗄️'),
      el('strong', { class: 'quick-title' }, 'ساختار دیتابیس'),
      el('span', { class: 'quick-sub' }, '۵ جدول واقعی فروشگاه')
    )
  );

  // 3. 1-Month Roadmap Phases
  const roadmapSection = el(
    'section',
    { class: 'section-block' },
    el(
      'div',
      { class: 'section-header' },
      el('h2', { class: 'section-title' }, '🗺️ نقشه راه ۱ ماهه (۴۲ جلسه + چالش‌ها)'),
      el(
        'button',
        {
          type: 'button',
          class: 'link-btn',
          onClick: () => actions.navigate('lessons')
        },
        'مشاهده همه جلسات ←'
      )
    ),
    el(
      'div',
      { class: 'phase-list' },
      PHASES.map((phase) => {
        const phaseExs = getExercisesForPhase(phase.id);
        const done = phaseExs.filter((e) => state.completedExercises[e.id]).length;
        const pct = phaseExs.length ? Math.round((done / phaseExs.length) * 100) : 0;
        const isDone = done === phaseExs.length && phaseExs.length > 0;

        return el(
          'button',
          {
            type: 'button',
            class: `phase-card ${isDone ? 'is-completed' : ''}`,
            onClick: () => actions.openPhase(phase.id)
          },
          el(
            'div',
            { class: 'phase-card-top' },
            el('span', { class: 'phase-week-badge', style: `--phase-accent: ${phase.accent}` }, phase.badge),
            el('span', { class: 'phase-count' }, `${toFaNum(done)} / ${toFaNum(phaseExs.length)} ${isDone ? '✅' : ''}`)
          ),
          el('h3', { class: 'phase-card-title' }, phase.title),
          el('p', { class: 'phase-card-sub' }, phase.subtitle),
          el(
            'div',
            { class: 'progress-track is-thin' },
            el('div', {
              class: 'progress-fill',
              style: `width: ${pct}%; background: ${phase.accent}`
            })
          )
        );
      })
    )
  );

  container.append(hero, quickGrid, roadmapSection);
}
