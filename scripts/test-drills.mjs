import initSqlJs from 'sql.js';
import { initSqlEngine, evaluateDrill } from '../js/engine.js';
import { LESSONS_1_TO_8, DRILLS } from '../js/drills.js';

function assembleBlocks(blocks) {
  return blocks
    .join(' ')
    .replace(/\s+,/g, ',')
    .replace(/\s+;/g, ';')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')');
}

async function main() {
  await initSqlEngine(() => initSqlJs());

  let failures = 0;

  if (DRILLS.length !== 50) {
    console.error(`❌ Expected exactly 50 drills, found ${DRILLS.length}`);
    failures++;
  }

  // Check every lesson 1..8 has drills
  for (const lesson of LESSONS_1_TO_8) {
    const count = DRILLS.filter((d) => d.lessonId === lesson.id).length;
    if (count === 0) {
      console.error(`❌ Lesson ${lesson.id} has 0 drills`);
      failures++;
    }
  }

  let ddlCount = 0;
  let syntaxCount = 0;
  let quizCount = 0;

  for (let i = 0; i < DRILLS.length; i++) {
    const d = DRILLS[i];
    if (d.id !== i + 1) {
      console.error(`❌ Drill index mismatch at ${i}: id=${d.id}`);
      failures++;
    }

    if (d.type === 'quiz') {
      quizCount++;
      if (!Array.isArray(d.options) || d.correctIndex < 0 || d.correctIndex >= d.options.length) {
        console.error(`❌ Quiz #${d.id} invalid options/correctIndex`);
        failures++;
      }
      continue;
    }

    if (d.type === 'sql-ddl') ddlCount++;
    if (d.type === 'mysql-syntax') syntaxCount++;

    const solRes = evaluateDrill(d, d.solution);
    if (!solRes.passed) {
      console.error(`❌ Drill #${d.id} solution failed:`, solRes);
      failures++;
      continue;
    }

    if (!Array.isArray(d.blocks) || d.blocks.length === 0) {
      console.error(`❌ Drill #${d.id} missing blocks`);
      failures++;
    } else {
      const blkSql = assembleBlocks(d.blocks);
      const blkRes = evaluateDrill(d, blkSql);
      if (!blkRes.passed) {
        console.error(`❌ Drill #${d.id} block assembly failed!\n  SQL: ${blkSql}\n  Res:`, blkRes);
        failures++;
      }
    }
  }

  // Test realistic alternative MySQL inputs
  const altTests = [
    { id: 15, sql: 'desc users' },
    { id: 34, sql: 'create database persian_shop charset=utf8mb4 collate=utf8mb4_unicode_ci' },
    { id: 43, sql: 'alter table users add phone varchar(20)' },
    { id: 48, sql: 'alter table users modify bio text not null' },
    { id: 49, sql: 'alter table products change cost price bigint not null' },
    { id: 50, sql: 'alter table users add bio varchar(255) after email' }
  ];

  for (const t of altTests) {
    const d = DRILLS.find((x) => x.id === t.id);
    const res = evaluateDrill(d, t.sql);
    if (!res.passed) {
      console.error(`❌ Alternative SQL failed for #${t.id}:`, t.sql, res);
      failures++;
    }
  }

  // Test wrong input rejection
  const wrongRes = evaluateDrill(DRILLS.find((x) => x.id === 29), 'DROP TABLE ghost_table;');
  if (wrongRes.passed) {
    console.error('❌ Drill #29 should fail without IF EXISTS');
    failures++;
  }

  console.log(`\n📊 Lessons 1–8 Drill Test Summary:`);
  console.log(`   Total drills: ${DRILLS.length} (${ddlCount} live SQL WASM + ${syntaxCount} MySQL syntax + ${quizCount} quizzes)`);
  console.log(`   Failures: ${failures}`);
  if (failures > 0) process.exit(1);
  console.log('✅ All 50 drills + block assemblies + MySQL variants PASSED!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
