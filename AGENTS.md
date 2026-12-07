# SQL Master — Project Context & Agent Guidelines

## User Goal
- **Primary Goal:** Become fluent and fearless in SQL ("سلطان کوئری") within **1 month**, so writing queries feels as natural as speaking.
- **Language:** Communicate with the user in natural, concise **Persian (Farsi)**.
- **Learning Source:** Sabzlearn Comprehensive MySQL Course (42 lessons, 6h 39m). See `COURSE_SYLLABUS.md` for the full lesson list and progress tracker.

## Application Plan (Mobile-First SQL Practice PWA)
We are building a mobile-first web app (PWA) hosted on **GitHub Pages** for daily SQL query practice on the user's phone.

### Core Product Requirements
1. **GitHub Pages Ready & Offline-First (PWA):**
   - Pure client-side app (zero backend needed), deployable directly to GitHub Pages.
   - Installable on mobile via "Add to Home Screen" (`manifest.webmanifest` + Service Worker).
   - Progress, streaks, and completed lessons saved in `localStorage` (with optional JSON export/import).
2. **Real In-Browser SQL Execution:**
   - Run real SQL queries in the browser using **SQLite WebAssembly (`sql.js`)** against a realistic Persian/English e-commerce database (`users`, `categories`, `products`, `orders`, `order_items`).
   - Validate answers by comparing **actual query execution results** (columns/rows) rather than exact string matching, so equivalent valid queries pass.
   - For MySQL-specific topics that differ from SQLite (e.g., `SET` type, MySQL `Trigger` syntax, `Charset/Collate`, `EXPLAIN`/Indexes, `mysql2` in Node.js), include targeted quiz/fill-in-the-blank/flashcard drills alongside hands-on SQL tasks.
3. **Dual Practice Modes (Critical for Mobile UX):**
   - **Block Mode (آشنایی):** Duolingo-style tap-to-assemble query blocks for new concepts and quick mobile sessions.
   - **Typing Mode (حرفه‌ای):** Real SQL typing editor + a quick-insert keyword bar above the mobile keyboard (`SELECT`, `FROM`, `WHERE`, `JOIN`, `ON`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, `*`, `;`, `,`, `=`) to build true typing muscle memory without mobile-keyboard friction.
4. **Curriculum & 1-Month Roadmap:**
   - Exercises strictly mapped to the 42 lessons in `COURSE_SYLLABUS.md`, grouped into 5 phases + Week 3/4 mixed real-world challenges and speed drills.
   - UI should be clean, modern, Persian **RTL** (`dir="rtl"` for Persian text/UI, `dir="ltr"` for SQL code editor, blocks, and table outputs).

## Coding & Workflow Guidelines
- When building frontend HTML/CSS/JS, follow modern web best practices (responsive mobile-first layout, accessible tap targets, crisp dark/light readability, clear table rendering).
- Keep the codebase clean, modular, and easy to deploy to GitHub Pages (ensure relative asset paths work under `/<repo-name>/`).
- Always keep `COURSE_SYLLABUS.md` in mind when generating new exercises or answering SQL questions from the user.
