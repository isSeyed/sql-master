// SQL Master — Minimal DDL Execution & MySQL Syntax Verification Engine

let sqlJsModule = null;

export async function initSqlEngine(customLoader) {
  if (sqlJsModule) return sqlJsModule;
  const loader = customLoader || globalThis.initSqlJs;
  if (typeof loader !== 'function') {
    throw new Error('موتور SQLite (sql.js) بارگذاری نشد.');
  }
  sqlJsModule = await loader({
    locateFile: (file) => `./vendor/${file}`
  });
  return sqlJsModule;
}

export function translateSqlError(raw) {
  const msg = String(raw || '');
  if (/syntax error/i.test(msg)) {
    return 'خطای نگارشی (Syntax Error): ترتیب کلیدواژه‌ها، پرانتزها یا کاماها را چک کن.';
  }
  if (/no such table:\s*(\S+)/i.test(msg)) {
    const [, tbl] = msg.match(/no such table:\s*(\S+)/i);
    return `جدول «${tbl}» وجود ندارد. اگر می‌خواهی بدون خطا حذف شود از IF EXISTS استفاده کن.`;
  }
  if (/no such column:\s*(\S+)/i.test(msg)) {
    const [, col] = msg.match(/no such column:\s*(\S+)/i);
    return `ستون «${col}» در این جدول وجود ندارد.`;
  }
  if (/already exists/i.test(msg)) {
    return 'این جدول از قبل وجود دارد (از IF NOT EXISTS استفاده کن).';
  }
  if (/duplicate column name:\s*(\S+)/i.test(msg)) {
    const [, col] = msg.match(/duplicate column name:\s*(\S+)/i);
    return `ستون «${col}» تکراری است.`;
  }
  return 'خطا در اجرای دستور SQL. متن خطا را بررسی کن.';
}

function normalizeSqlText(sql) {
  return String(sql || '')
    .trim()
    .replace(/;+\s*$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ', ')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
}

function normalizeType(t) {
  const s = String(t || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '');
  if (s === 'INTEGER' || s === 'INT') return 'INT';
  if (s === 'BOOL' || s === 'BOOLEAN' || s === 'TINYINT(1)') return 'BOOLEAN';
  return s;
}

function normalizeDefault(d) {
  if (d === null || d === undefined) return null;
  return String(d).trim().replace(/^['"]|['"]$/g, '');
}

/**
 * Evaluates a drill of type 'sql-ddl' or 'mysql-syntax'.
 */
export function evaluateDrill(drill, userSql) {
  const raw = String(userSql || '').trim();
  if (!raw) {
    return { passed: false, message: 'اول کوئری رو بنویس یا بلوک‌هاش رو بچین.' };
  }

  if (drill.type === 'mysql-syntax') {
    const norm = normalizeSqlText(raw);
    const matched = (drill.acceptedPatterns || []).some((re) => re.test(norm));
    if (matched) {
      return {
        passed: true,
        message: 'عالی! سینتکس MySQL دقیقاً درسته.',
        explanation: drill.explanation
      };
    }
    return {
      passed: false,
      message:
        drill.mismatchHint ||
        'سینتکس کوئری دقیقاً مطابق خواسته تمرین نیست. کلیدواژه‌ها، نام‌ها و ترتیب آن‌ها را دوباره چک کن.'
    };
  }

  if (drill.type === 'sql-ddl') {
    if (!sqlJsModule) {
      return { passed: false, message: 'موتور SQL هنوز آماده نشده است.' };
    }

    // Allow users who write MySQL's AUTO_INCREMENT to run cleanly in SQLite too
    const runnableSql = raw.replace(/\bAUTO_INCREMENT\b/gi, 'AUTOINCREMENT');
    const db = new sqlJsModule.Database();

    try {
      if (drill.setupSql) {
        db.run(drill.setupSql);
      }
      db.run(runnableSql);

      // Optional required pattern check (e.g. IF EXISTS / IF NOT EXISTS / UNIQUE)
      if (drill.requiredPattern && !drill.requiredPattern.test(raw)) {
        const preview = readSchemaPreview(db, drill);
        return {
          passed: false,
          nearMiss: true,
          message: drill.patternHint || 'دستور اجرا شد ولی کلیدواژه هدف این تمرین در آن دیده نشد.',
          schemaTable: preview
        };
      }

      // Check expected table existence/absence
      const tablesRes = db.exec(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
      );
      const existingTables = tablesRes[0] ? tablesRes[0].values.map((r) => String(r[0]).toLowerCase()) : [];

      if (drill.expectTableAbsent) {
        const target = drill.expectTableAbsent.toLowerCase();
        const preview = readSchemaPreview(db, drill);
        if (existingTables.includes(target)) {
          return {
            passed: false,
            message: `جدول «${drill.expectTableAbsent}» هنوز وجود دارد و حذف نشده است.`,
            schemaTable: preview
          };
        }
        return {
          passed: true,
          message: `آفرین! جدول «${drill.expectTableAbsent}» با موفقیت حذف شد.`,
          schemaTable: preview
        };
      }

      if (drill.expectTable) {
        const target = drill.expectTable.toLowerCase();
        if (!existingTables.includes(target)) {
          return {
            passed: false,
            message: `جدول «${drill.expectTable}» ساخته یا پیدا نشد. املای نام جدول را چک کن.`,
            schemaTable: readSchemaPreview(db, drill)
          };
        }

        const infoRes = db.exec(`PRAGMA table_info('${drill.expectTable}');`);
        const cols = (infoRes[0]?.values || []).map((r) => ({
          name: String(r[1]).toLowerCase(),
          rawName: String(r[1]),
          type: String(r[2] || ''),
          notnull: Number(r[3]) === 1,
          dflt: normalizeDefault(r[4]),
          pk: Number(r[5]) > 0
        }));

        const preview = {
          title: `ساختار فعلی جدول ${drill.expectTable}`,
          columns: ['ستون', 'نوع داده', 'NOT NULL', 'DEFAULT', 'PK'],
          values: cols.map((c) => [
            c.rawName,
            c.type || '-',
            c.notnull ? '✓' : '—',
            c.dflt ?? '—',
            c.pk ? '🔑' : '—'
          ])
        };

        // Check forbidden columns (e.g. after DROP COLUMN or RENAME COLUMN)
        if (drill.expectAbsentColumns) {
          for (const colName of drill.expectAbsentColumns) {
            if (cols.some((c) => c.name === colName.toLowerCase())) {
              return {
                passed: false,
                message: `ستون «${colName}» هنوز داخل جدول وجود دارد.`,
                schemaTable: preview
              };
            }
          }
        }

        // Check expected columns
        if (drill.expectColumns) {
          for (const exp of drill.expectColumns) {
            const found = cols.find((c) => c.name === exp.name.toLowerCase());
            if (!found) {
              return {
                passed: false,
                message: `ستون «${exp.name}» در جدول «${drill.expectTable}» وجود ندارد.`,
                schemaTable: preview
              };
            }
            if (exp.types && exp.types.length > 0) {
              const actualType = normalizeType(found.type);
              const okType = exp.types.some((t) => normalizeType(t) === actualType);
              if (!okType) {
                return {
                  passed: false,
                  message: `نوع داده ستون «${exp.name}» الان «${found.type || 'خالی'}» است؛ انتظار یکی از این‌ها بود: ${exp.types.join(' / ')}`,
                  schemaTable: preview
                };
              }
            }
            if (exp.pk && !found.pk) {
              return {
                passed: false,
                message: `ستون «${exp.name}» باید PRIMARY KEY باشد.`,
                schemaTable: preview
              };
            }
            if (exp.notnull && !found.notnull) {
              return {
                passed: false,
                message: `ستون «${exp.name}» باید قید NOT NULL داشته باشد.`,
                schemaTable: preview
              };
            }
            if (exp.defaultVal !== undefined && found.dflt !== String(exp.defaultVal)) {
              return {
                passed: false,
                message: `مقدار پیش‌فرض (DEFAULT) ستون «${exp.name}» باید ${exp.defaultVal} باشد.`,
                schemaTable: preview
              };
            }
          }
        }

        // Check unique index if required
        if (drill.expectUniqueColumn) {
          const idxRes = db.exec(`PRAGMA index_list('${drill.expectTable}');`);
          let hasUnique = false;
          for (const idxRow of idxRes[0]?.values || []) {
            const idxName = idxRow[1];
            const isUnique = Number(idxRow[2]) === 1;
            if (!isUnique) continue;
            const idxCols = db.exec(`PRAGMA index_info('${idxName}');`);
            if (
              (idxCols[0]?.values || []).some(
                (r) => String(r[2]).toLowerCase() === drill.expectUniqueColumn.toLowerCase()
              )
            ) {
              hasUnique = true;
              break;
            }
          }
          if (!hasUnique) {
            return {
              passed: false,
              message: `ستون «${drill.expectUniqueColumn}» باید قید UNIQUE داشته باشد.`,
              schemaTable: preview
            };
          }
        }

        return {
          passed: true,
          message: 'آفرین! دستور واقعی SQL روی دیتابیس اجرا شد و ساختار جدول دقیقاً درسته.',
          schemaTable: preview
        };
      }

      return { passed: true, message: 'دستور با موفقیت اجرا شد!' };
    } catch (err) {
      return {
        passed: false,
        message: translateSqlError(err.message),
        rawError: err.message
      };
    } finally {
      db.close();
    }
  }

  return { passed: false, message: 'نوع تمرین نامعتبر است.' };
}

function readSchemaPreview(db, drill) {
  if (drill.expectTable) {
    try {
      const infoRes = db.exec(`PRAGMA table_info('${drill.expectTable}');`);
      if (infoRes[0] && infoRes[0].values.length > 0) {
        return {
          title: `ساختار فعلی جدول ${drill.expectTable}`,
          columns: ['ستون', 'نوع داده', 'NOT NULL', 'DEFAULT', 'PK'],
          values: infoRes[0].values.map((r) => [
            r[1],
            r[2] || '-',
            Number(r[3]) === 1 ? '✓' : '—',
            r[4] ?? '—',
            Number(r[5]) > 0 ? '🔑' : '—'
          ])
        };
      }
    } catch {
      // ignore
    }
  }
  const tablesRes = db.exec(
    "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
  );
  const rows = tablesRes[0]?.values || [];
  return {
    title: 'جدول‌های باقی‌مانده در دیتابیس',
    columns: ['نام جدول'],
    values: rows
  };
}
