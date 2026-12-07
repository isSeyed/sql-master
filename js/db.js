// SQL Master — In-Browser SQLite WASM Engine & Evaluation Module

export const SCHEMA_META = [
  {
    name: 'users',
    title: 'کاربران',
    description: 'اطلاعات مشتریان و مدیران فروشگاه (برخی بدون شماره موبایل برای تمرین NULL)',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'full_name', type: 'TEXT' },
      { name: 'username', type: 'TEXT', key: 'UQ' },
      { name: 'email', type: 'TEXT', key: 'UQ' },
      { name: 'city', type: 'TEXT' },
      { name: 'age', type: 'INTEGER' },
      { name: 'phone', type: 'TEXT', nullable: true },
      { name: 'role', type: 'TEXT' },
      { name: 'is_active', type: 'INTEGER' },
      { name: 'created_at', type: 'TEXT' }
    ]
  },
  {
    name: 'categories',
    title: 'دسته‌بندی‌ها',
    description: 'دسته‌بندی محصولات فروشگاه (دسته tablet بدون محصول برای تمرین LEFT JOIN)',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'title', type: 'TEXT', key: 'UQ' },
      { name: 'slug', type: 'TEXT', key: 'UQ' }
    ]
  },
  {
    name: 'products',
    title: 'محصولات',
    description: 'کالاهای فروشگاه با قیمت (تومان)، تخفیف اختیاری و موجودی انبار',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'category_id', type: 'INTEGER', key: 'FK → categories.id' },
      { name: 'name', type: 'TEXT' },
      { name: 'brand', type: 'TEXT' },
      { name: 'price', type: 'INTEGER' },
      { name: 'discount_price', type: 'INTEGER', nullable: true },
      { name: 'stock', type: 'INTEGER' },
      { name: 'rating', type: 'REAL' }
    ]
  },
  {
    name: 'orders',
    title: 'سفارش‌ها',
    description: 'سفارش‌های ثبت‌شده با وضعیت paid, shipped, pending, cancelled',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'user_id', type: 'INTEGER', key: 'FK → users.id' },
      { name: 'status', type: 'TEXT' },
      { name: 'total_amount', type: 'INTEGER' },
      { name: 'created_at', type: 'TEXT' }
    ]
  },
  {
    name: 'order_items',
    title: 'اقلام سفارش',
    description: 'جدول واسط بین سفارش‌ها و محصولات (رابطه چند به چند N:M)',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'order_id', type: 'INTEGER', key: 'FK → orders.id' },
      { name: 'product_id', type: 'INTEGER', key: 'FK → products.id' },
      { name: 'quantity', type: 'INTEGER' },
      { name: 'unit_price', type: 'INTEGER' }
    ]
  }
];

export const SEED_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  age INTEGER,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price INTEGER NOT NULL,
  discount_price INTEGER,
  stock INTEGER NOT NULL DEFAULT 0,
  rating REAL NOT NULL DEFAULT 4.0,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  status TEXT NOT NULL,
  total_amount INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price INTEGER NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO users (id, full_name, username, email, city, age, phone, role, is_active, created_at) VALUES
  (1,  'علی رضایی',    'ali_rezaei', 'ali@gmail.com',     'Tehran',  28, '09121112233', 'vip',      1, '2025-01-10'),
  (2,  'سارا محمدی',   'sara_m',     'sara@yahoo.com',    'Shiraz',  24, '09172223344', 'customer', 1, '2025-02-14'),
  (3,  'مهدی کریمی',   'mahdi_k',    'mahdi@gmail.com',   'Tehran',  34, '09123334455', 'admin',    1, '2025-01-05'),
  (4,  'نگار احمدی',   'negar_a',    'negar@outlook.com', 'Isfahan', 22, NULL,          'customer', 1, '2025-03-01'),
  (5,  'رضا حسینی',    'reza_h',     'reza@gmail.com',    'Mashhad', 31, '09154445566', 'vip',      1, '2025-02-20'),
  (6,  'مینا صادقی',   'mina_s',     'mina@gmail.com',    'Tehran',  27, NULL,          'vip',      0, '2025-03-15'),
  (7,  'امیر نوری',    'amir_n',     'amir@yahoo.com',    'Tabriz',  29, '09145556677', 'customer', 1, '2025-04-02'),
  (8,  'فاطمه جعفری',  'fatemeh_j',  'fatemeh@gmail.com', 'Shiraz',  26, '09176667788', 'vip',      1, '2025-04-12'),
  (9,  'حسین باقری',   'hossein_b',  'hossein@proton.me', 'Isfahan', 38, NULL,          'customer', 1, '2025-05-01'),
  (10, 'پریسا شریفی',  'parisa_sh',  'parisa@gmail.com',  'Tehran',  21, '09127778899', 'customer', 0, '2025-05-18');

INSERT INTO categories (id, title, slug) VALUES
  (1, 'موبایل',       'mobile'),
  (2, 'لپ‌تاپ',       'laptop'),
  (3, 'صوتی',         'audio'),
  (4, 'لوازم جانبی',  'accessories'),
  (5, 'تبلت',         'tablet');

INSERT INTO products (id, category_id, name, brand, price, discount_price, stock, rating) VALUES
  (1,  1, 'iPhone 15 Pro',       'Apple',    65000000, 62000000, 8,  4.9),
  (2,  1, 'iPhone 14',           'Apple',    42000000, NULL,     12, 4.7),
  (3,  1, 'Galaxy S24',          'Samsung',  48000000, 45000000, 15, 4.8),
  (4,  1, 'Redmi Note 13',       'Xiaomi',   12000000, NULL,     30, 4.4),
  (5,  2, 'MacBook Air M3',      'Apple',    72000000, NULL,     5,  4.9),
  (6,  2, 'ThinkPad X1',         'Lenovo',   58000000, 54000000, 4,  4.6),
  (7,  2, 'ASUS ZenBook 14',     'ASUS',     46000000, NULL,     7,  4.5),
  (8,  3, 'AirPods Pro 2',       'Apple',    14000000, 12500000, 20, 4.8),
  (9,  3, 'Sony WH-1000XM5',     'Sony',     18000000, NULL,     9,  4.9),
  (10, 4, 'Mechanical Keyboard', 'Keychron', 4500000,  3900000,  25, 4.7),
  (11, 4, 'MX Master 3S Mouse',  'Logitech', 5200000,  NULL,     18, 4.8),
  (12, 4, 'USB-C Hub 7-in-1',    'Anker',    1800000,  NULL,     0,  4.3);

INSERT INTO orders (id, user_id, status, total_amount, created_at) VALUES
  (1,  1, 'paid',      79000000, '2025-06-01'),
  (2,  1, 'shipped',   9700000,  '2025-06-15'),
  (3,  2, 'paid',      48000000, '2025-06-18'),
  (4,  3, 'shipped',   72000000, '2025-07-02'),
  (5,  4, 'pending',   12000000, '2025-07-10'),
  (6,  5, 'paid',      76000000, '2025-07-14'),
  (7,  5, 'paid',      24000000, '2025-08-01'),
  (8,  7, 'cancelled', 42000000, '2025-08-05'),
  (9,  8, 'shipped',   60000000, '2025-08-12'),
  (10, 2, 'paid',      9000000,  '2025-08-20'),
  (11, 1, 'cancelled', 18000000, '2025-08-25'),
  (12, 8, 'paid',      18000000, '2025-09-01');

INSERT INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES
  (1,  1,  1,  1, 65000000),
  (2,  1,  8,  1, 14000000),
  (3,  2,  10, 1, 4500000),
  (4,  2,  11, 1, 5200000),
  (5,  3,  3,  1, 48000000),
  (6,  4,  5,  1, 72000000),
  (7,  5,  4,  1, 12000000),
  (8,  6,  6,  1, 58000000),
  (9,  6,  9,  1, 18000000),
  (10, 7,  4,  2, 12000000),
  (11, 8,  2,  1, 42000000),
  (12, 9,  7,  1, 46000000),
  (13, 9,  8,  1, 14000000),
  (14, 10, 10, 2, 4500000),
  (15, 11, 9,  1, 18000000),
  (16, 12, 9,  1, 18000000);
`;

let sqlJsModule = null;

export async function initDatabaseEngine(customInitFn) {
  if (sqlJsModule) return sqlJsModule;
  const loader = customInitFn || globalThis.initSqlJs;
  if (typeof loader !== 'function') {
    throw new Error('موتور SQLite (sql.js) بارگذاری نشده است.');
  }
  sqlJsModule = await loader({
    locateFile: (file) => `./vendor/${file}`
  });
  return sqlJsModule;
}

export function createFreshDb(setupSql = '') {
  if (!sqlJsModule) {
    throw new Error('موتور دیتابیس هنوز آماده نیست.');
  }
  const db = new sqlJsModule.Database();
  db.run(SEED_SQL);
  if (setupSql && setupSql.trim()) {
    db.run(setupSql);
  }
  return db;
}

export function translateSqlError(rawError) {
  const msg = String(rawError || '');
  if (/no such table:\s*(\S+)/i.test(msg)) {
    const [, tbl] = msg.match(/no such table:\s*(\S+)/i);
    return `جدول «${tbl}» وجود ندارد. نام جدول‌ها را از بخش ساختار دیتابیس (Schema) چک کن.`;
  }
  if (/no such column:\s*(\S+)/i.test(msg)) {
    const [, col] = msg.match(/no such column:\s*(\S+)/i);
    return `ستون «${col}» پیدا نشد. املای نام ستون یا کوتیشن رشته‌ها ('...') را چک کن.`;
  }
  if (/ambiguous column name:\s*(\S+)/i.test(msg)) {
    const [, col] = msg.match(/ambiguous column name:\s*(\S+)/i);
    return `ستون «${col}» در بیش از یک جدول وجود دارد؛ نام جدول را قبلش بنویس (مثلاً users.${col}).`;
  }
  if (/syntax error/i.test(msg)) {
    return 'خطای نگارشی (Syntax Error) در کوئری وجود دارد. ترتیب کلیدواژه‌ها، کاماها و کوتیشن‌ها را چک کن.';
  }
  if (/UNIQUE constraint failed/i.test(msg)) {
    return 'خطای یکتایی (UNIQUE): مقدار تکراری در ستونی که باید یکتا باشد وارد کردی.';
  }
  if (/NOT NULL constraint failed/i.test(msg)) {
    return 'خطای NOT NULL: یکی از ستون‌های اجباری مقدار ندارد.';
  }
  if (/FOREIGN KEY constraint failed/i.test(msg)) {
    return 'خطای کلید خارجی (FOREIGN KEY): مقدار ارجاع‌شده در جدول والد وجود ندارد.';
  }
  if (/CHECK constraint failed/i.test(msg)) {
    return 'خطای CHECK: مقدار واردشده شرط تعریف‌شده روی ستون را نقض کرده است.';
  }
  if (/table .+ already exists/i.test(msg)) {
    return 'این جدول از قبل وجود دارد (می‌توانی از CREATE TABLE IF NOT EXISTS استفاده کنی).';
  }
  if (/misuse of aggregate/i.test(msg)) {
    return 'توابع تجمعی مثل COUNT/SUM را نمی‌توان مستقیماً داخل WHERE نوشت؛ از HAVING استفاده کن.';
  }
  return 'خطا در اجرای کوئری SQL. متن خطای دقیق را بررسی کن.';
}

export function runQuery(db, sql) {
  const cleaned = String(sql || '').trim();
  if (!cleaned) {
    return {
      ok: false,
      error: 'Empty query',
      persianError: 'ابتدا کوئری SQL خود را بنویس یا بلوک‌ها را بچین.'
    };
  }
  try {
    const results = db.exec(cleaned);
    const rowsModified = db.getRowsModified();
    return { ok: true, results, rowsModified };
  } catch (err) {
    return {
      ok: false,
      error: err.message || String(err),
      persianError: translateSqlError(err.message)
    };
  }
}

function normalizeCell(val) {
  if (val === null || val === undefined) return '<<NULL>>';
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return String(val);
    return Number.isInteger(val) ? `N:${val}` : `N:${Number(val.toFixed(4))}`;
  }
  if (typeof val === 'string') return `S:${val.trim()}`;
  return `O:${String(val)}`;
}

function serializeRow(row) {
  return JSON.stringify(row.map(normalizeCell));
}

export function compareResultSets(userRes, expectedRes, options = {}) {
  const { orderMatters = false, strictColumns = false } = options;

  if (!userRes && !expectedRes) {
    return { passed: true, reason: 'نتیجه دقیقاً مطابق انتظار است.' };
  }
  if (!userRes) {
    return {
      passed: false,
      reason: 'کوئری تو هیچ جدولی برنگرداند (مثلاً SELECT اجرا نشده یا نتیجه خالی است).'
    };
  }
  if (!expectedRes) {
    return {
      passed: false,
      reason: 'برای این تمرین انتظار خروجی جدول نداشتیم.'
    };
  }

  const userCols = userRes.columns.map((c) => c.toLowerCase().trim());
  const expCols = expectedRes.columns.map((c) => c.toLowerCase().trim());

  if (userCols.length !== expCols.length) {
    return {
      passed: false,
      reason: `تعداد ستون‌ها متفاوت است: کوئری تو ${userCols.length} ستون برگرداند ولی جواب مورد انتظار ${expCols.length} ستون دارد.`
    };
  }

  if (strictColumns) {
    for (let i = 0; i < expCols.length; i++) {
      if (userCols[i] !== expCols[i]) {
        return {
          passed: false,
          reason: `نام یا ترتیب ستون‌ها متفاوت است (انتظار: ${expectedRes.columns.join(', ')} — خروجی تو: ${userRes.columns.join(', ')}).`
        };
      }
    }
  }

  const userRows = userRes.values || [];
  const expRows = expectedRes.values || [];

  if (userRows.length !== expRows.length) {
    return {
      passed: false,
      reason: `تعداد سطرها متفاوت است: کوئری تو ${userRows.length} سطر برگرداند ولی جواب مورد انتظار ${expRows.length} سطر است.`
    };
  }

  const uSerialized = userRows.map(serializeRow);
  const eSerialized = expRows.map(serializeRow);

  if (orderMatters) {
    let exactMatch = true;
    for (let i = 0; i < eSerialized.length; i++) {
      if (uSerialized[i] !== eSerialized[i]) {
        exactMatch = false;
        break;
      }
    }
    if (!exactMatch) {
      const uSorted = [...uSerialized].sort();
      const eSorted = [...eSerialized].sort();
      const sameDataWrongOrder = uSorted.every((v, idx) => v === eSorted[idx]);
      if (sameDataWrongOrder) {
        return {
          passed: false,
          reason: 'دیتای سطرها درست است، اما ترتیب آن‌ها مطابق خواسته تمرین نیست (ORDER BY یا ASC/DESC را چک کن).'
        };
      }
      return {
        passed: false,
        reason: 'مقادیر سطرها با خروجی مورد انتظار مطابقت ندارد. شرط WHERE یا ستون‌های انتخابی را بررسی کن.'
      };
    }
    return { passed: true, reason: 'عالی! خروجی دقیقاً مطابق انتظار است.' };
  }

  const uSorted = [...uSerialized].sort();
  const eSorted = [...eSerialized].sort();
  for (let i = 0; i < eSorted.length; i++) {
    if (uSorted[i] !== eSorted[i]) {
      return {
        passed: false,
        reason: 'مقادیر سطرها با خروجی مورد انتظار مطابقت ندارد. شرط‌ها و ستون‌ها را دوباره بررسی کن.'
      };
    }
  }

  return { passed: true, reason: 'عالی! خروجی دقیقاً مطابق انتظار است.' };
}

export function evaluateExercise(exercise, userSql) {
  const cleaned = String(userSql || '').trim();
  if (!cleaned) {
    return {
      passed: false,
      error: 'ابتدا کوئری SQL خود را بنویس یا بلوک‌ها را بچین.'
    };
  }

  const userDb = createFreshDb(exercise.setupSql || '');
  const expDb = createFreshDb(exercise.setupSql || '');

  try {
    if (exercise.type === 'sql-select') {
      const uExec = runQuery(userDb, cleaned);
      if (!uExec.ok) {
        return {
          passed: false,
          error: uExec.persianError,
          rawError: uExec.error
        };
      }
      const eExec = runQuery(expDb, exercise.solution);
      const userResult = uExec.results[uExec.results.length - 1] || null;
      const expectedResult = eExec.results[eExec.results.length - 1] || null;

      const cmp = compareResultSets(userResult, expectedResult, {
        orderMatters: Boolean(exercise.orderMatters),
        strictColumns: Boolean(exercise.strictColumns)
      });

      if (!cmp.passed) {
        return {
          passed: false,
          message: cmp.reason,
          userResult,
          expectedResult
        };
      }

      if (exercise.requiredPattern && !exercise.requiredPattern.test(cleaned)) {
        return {
          passed: false,
          nearMiss: true,
          message:
            exercise.patternHint ||
            'نتیجه درست است! اما لطفاً از کلیدواژه هدف این درس در کوئری استفاده کن.',
          userResult,
          expectedResult
        };
      }

      return {
        passed: true,
        message: 'آفرین سلطان! کوئری دقیقاً درست اجرا شد و خروجی کاملاً مطابقت دارد.',
        userResult,
        expectedResult
      };
    }

    if (exercise.type === 'sql-mutate') {
      const uExec = runQuery(userDb, cleaned);
      if (!uExec.ok) {
        return {
          passed: false,
          error: uExec.persianError,
          rawError: uExec.error
        };
      }

      const eExec = runQuery(expDb, exercise.solution);
      if (!eExec.ok) {
        return {
          passed: false,
          error: 'خطای داخلی در جواب نمونه تمرین.',
          rawError: eExec.error
        };
      }

      if (exercise.postExecSql) {
        const uPost = runQuery(userDb, exercise.postExecSql);
        if (!uPost.ok) {
          return {
            passed: false,
            error: `پس از اجرای دستور تو، تست خودکار با خطا مواجه شد: ${uPost.persianError}`,
            rawError: uPost.error
          };
        }
        runQuery(expDb, exercise.postExecSql);
      }

      const uVerify = runQuery(userDb, exercise.verifyQuery);
      const eVerify = runQuery(expDb, exercise.verifyQuery);
      const uPreview = exercise.previewQuery
        ? runQuery(userDb, exercise.previewQuery)
        : uVerify;
      const ePreview = exercise.previewQuery
        ? runQuery(expDb, exercise.previewQuery)
        : eVerify;

      if (!uVerify.ok) {
        return {
          passed: false,
          error: `ساختار تغییر داده‌شده معتبر نیست: ${uVerify.persianError}`,
          rawError: uVerify.error
        };
      }

      const userVerifyRes = uVerify.results[uVerify.results.length - 1] || null;
      const expVerifyRes = eVerify.results[eVerify.results.length - 1] || null;
      const userPreviewRes = uPreview.ok
        ? uPreview.results[uPreview.results.length - 1] || null
        : userVerifyRes;
      const expPreviewRes = ePreview.ok
        ? ePreview.results[ePreview.results.length - 1] || null
        : expVerifyRes;

      const cmp = compareResultSets(userVerifyRes, expVerifyRes, {
        orderMatters: Boolean(exercise.orderMatters),
        strictColumns: false
      });

      if (!cmp.passed) {
        return {
          passed: false,
          message: `دستور اجرا شد اما نتیجه نهایی دیتابیس دقیقاً مطابق خواسته تمرین نیست. (${cmp.reason})`,
          userResult: userPreviewRes,
          expectedResult: expPreviewRes
        };
      }

      if (exercise.requiredPattern && !exercise.requiredPattern.test(cleaned)) {
        return {
          passed: false,
          nearMiss: true,
          message:
            exercise.patternHint ||
            'تغییر دیتابیس درست انجام شد، اما از ساختار خواسته‌شده در این درس استفاده کن.',
          userResult: userPreviewRes,
          expectedResult: expPreviewRes
        };
      }

      return {
        passed: true,
        message: 'عالی! تغییر روی دیتابیس واقعی با موفقیت اعمال و تایید شد.',
        userResult: userPreviewRes,
        expectedResult: expPreviewRes
      };
    }

    return { passed: false, error: 'نوع تمرین پشتیبانی نمی‌شود.' };
  } finally {
    userDb.close();
    expDb.close();
  }
}

export function getTablePreview(db, tableName, limit = 6) {
  const safeName = tableName.replace(/[^a-zA-Z0-9_]/g, '');
  const res = runQuery(db, `SELECT * FROM ${safeName} LIMIT ${Number(limit) || 6};`);
  if (!res.ok || !res.results.length) return null;
  return res.results[0];
}
