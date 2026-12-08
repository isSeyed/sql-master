import initSqlJs from 'sql.js';
import { initSqlEngine, evaluateDrill } from '../js/engine.js';
import { TOPICS, DRILLS } from '../js/drills.js';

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
    console.error(`❌ Expected 50 drills, found ${DRILLS.length}`);
    failures++;
  }

  for (const t of TOPICS) {
    const c = DRILLS.filter((d) => d.lessonId === t.id).length;
    if (c === 0) {
      console.error(`❌ Topic lesson ${t.id} has 0 drills`);
      failures++;
    }
  }

  let ddlCount = 0;
  let syntaxCount = 0;

  for (let i = 0; i < DRILLS.length; i++) {
    const d = DRILLS[i];
    if (d.id !== i + 1) {
      console.error(`❌ Drill index mismatch at ${i}: id=${d.id}`);
      failures++;
    }
    if (d.type === 'quiz') {
      console.error(`❌ Drill #${d.id} must NOT be a multiple-choice quiz!`);
      failures++;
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

  const altTests = [
    { id: 4, sql: 'desc users' },
    { id: 27, sql: 'create database persian_blog charset=utf8mb4 collate=utf8mb4_unicode_ci' },
    { id: 41, sql: 'alter table users add phone varchar(20)' },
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

  const wrongRes = evaluateDrill(DRILLS.find((x) => x.id === 23), 'DROP TABLE ghost_table;');
  if (wrongRes.passed) {
    console.error('❌ Drill #23 should fail without IF EXISTS');
    failures++;
  }

  console.log(`\n📊 Pure SQL Drills Test Summary (Lessons 1–8):`);
  console.log(`   Total drills: ${DRILLS.length} (${ddlCount} live SQL WASM + ${syntaxCount} MySQL syntax, 0 quizzes)`);
  console.log(`   Failures: ${failures}`);
  if (failures > 0) process.exit(1);
  console.log('✅ All 50 pure SQL query drills + block assemblies + MySQL variants PASSED!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
