import initSqlJs from 'sql.js';
import { initDatabaseEngine, evaluateExercise } from '../js/db.js';
import { LESSONS, EXERCISES } from '../js/curriculum.js';

function assembleBlocks(blocks) {
  return blocks
    .join(' ')
    .replace(/\s+,/g, ',')
    .replace(/\s+;/g, ';')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')');
}

async function main() {
  await initDatabaseEngine(() => initSqlJs());

  let failures = 0;
  let sqlCount = 0;
  let quizCount = 0;

  // 1. Verify all 42 lessons are covered
  for (let id = 1; id <= 42; id++) {
    const lesson = LESSONS.find((l) => l.id === id);
    const exs = EXERCISES.filter((e) => e.lessonId === id);
    if (!lesson) {
      console.error(`❌ Missing lesson ${id}`);
      failures++;
    }
    if (exs.length === 0) {
      console.error(`❌ Lesson ${id} has 0 exercises`);
      failures++;
    }
  }

  // 2. Verify every exercise
  for (const ex of EXERCISES) {
    if (ex.type === 'quiz') {
      quizCount++;
      if (
        !Array.isArray(ex.options) ||
        ex.correctIndex < 0 ||
        ex.correctIndex >= ex.options.length
      ) {
        console.error(`❌ Quiz ${ex.id} has invalid options/correctIndex`);
        failures++;
      }
      continue;
    }

    sqlCount++;
    // Test reference solution
    const solRes = evaluateExercise(ex, ex.solution);
    if (!solRes.passed) {
      console.error(`❌ [${ex.id}] Reference solution failed:`, solRes);
      failures++;
      continue;
    }

    // Check non-empty select result
    if (ex.type === 'sql-select') {
      const rowCount = solRes.userResult?.values?.length ?? 0;
      if (rowCount === 0) {
        console.error(`❌ [${ex.id}] SELECT returned 0 rows!`);
        failures++;
      }
    }

    // Test assembled Block Mode tokens
    if (!Array.isArray(ex.blocks) || ex.blocks.length === 0) {
      console.error(`❌ [${ex.id}] Missing Block Mode tokens`);
      failures++;
    } else {
      const blockSql = assembleBlocks(ex.blocks);
      const blkRes = evaluateExercise(ex, blockSql);
      if (!blkRes.passed) {
        console.error(`❌ [${ex.id}] Block Mode SQL failed!\n   SQL: ${blockSql}\n   Result:`, blkRes);
        failures++;
      }
    }
  }

  // 3. Test equivalence validation (different valid queries should pass)
  const equivalenceTests = [
    {
      id: 'p2-l11-sql2',
      sql: "select name, price from products where price < 50000000 and brand = 'Apple'"
    },
    {
      id: 'p4-l35-sql1',
      sql: "SELECT full_name, IFNULL(phone, 'No Phone') AS contact FROM users"
    },
    {
      id: 'p4-l27-sql1',
      sql: 'SELECT p.name, c.title FROM categories c INNER JOIN products p ON c.id = p.category_id'
    }
  ];

  for (const t of equivalenceTests) {
    const ex = EXERCISES.find((e) => e.id === t.id);
    const res = evaluateExercise(ex, t.sql);
    if (!res.passed) {
      console.error(`❌ Equivalence test failed for ${t.id}:`, res);
      failures++;
    }
  }

  // 4. Test wrong query rejection
  const wrongEx = EXERCISES.find((e) => e.id === 'p2-l12-sql2');
  const wrongOrder = evaluateExercise(wrongEx, 'SELECT name, price FROM products ORDER BY price ASC;');
  if (wrongOrder.passed) {
    console.error('❌ Wrong ORDER BY ASC should not have passed p2-l12-sql2');
    failures++;
  }

  console.log(`\n📊 Curriculum Test Summary:`);
  console.log(`   Total exercises: ${EXERCISES.length} (${sqlCount} hands-on SQL + ${quizCount} quizzes)`);
  console.log(`   Lessons covered: 42/42 + Boss Challenges`);
  console.log(`   Failures: ${failures}`);

  if (failures > 0) {
    process.exit(1);
  }
  console.log('✅ All SQL exercises, Block Mode assemblies, and equivalence tests PASSED!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
