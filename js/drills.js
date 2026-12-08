// SQL Master — 50 Pure Hands-On SQL Query Drills (Lessons 1 to 8 — Zero Quizzes!)

export const TOPICS = [
  { id: 3, short: 'ج۳ CLI', title: 'دستورات پایه MySQL CLI' },
  { id: 4, short: 'ج۴ ایجاد', title: 'ایجاد DB و Table' },
  { id: 5, short: 'ج۵ حذف', title: 'حذف DB و Table' },
  { id: 6, short: 'ج۶ Charset', title: 'Charset و Collate' },
  { id: 7, short: 'ج۷ تایپ‌ها', title: 'DataTypeهای MySQL' },
  { id: 8, short: 'ج۸ Alter', title: 'کوئری Alter Table' }
];

export const DRILLS = [
  // ===================== جلسه ۳: دستورات پایه MySQL CLI (1–5) =====================
  {
    id: 1,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'نمایش لیست همه دیتابیس‌ها',
    prompt: 'کوئری دیدن لیست تمام دیتابیس‌های موجود در سرور MySQL را بنویس.',
    hint: 'SHOW DATABASES;',
    solution: 'SHOW DATABASES;',
    acceptedPatterns: [/^SHOW\s+DATABASES$/i],
    blocks: ['SHOW', 'DATABASES', ';'],
    distractors: ['SELECT', 'TABLES', 'DATABASE'],
    explanation: 'دستور `SHOW DATABASES;` کل دیتابیس‌های سرور را نمایش می‌دهد.'
  },
  {
    id: 2,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'انتخاب دیتابیس فعال (USE)',
    prompt: 'دیتابیس `shop_db` را به عنوان دیتابیس فعال انتخاب کن.',
    hint: 'USE shop_db;',
    solution: 'USE shop_db;',
    acceptedPatterns: [/^USE\s+`?shop_db`?$/i],
    blocks: ['USE', 'shop_db', ';'],
    distractors: ['OPEN', 'SELECT', 'DATABASE'],
    explanation: 'قبل از ساخت یا تغییر جدول باید با `USE db_name;` وارد دیتابیس شوی.'
  },
  {
    id: 3,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'نمایش جدول‌های دیتابیس',
    prompt: 'کوئری نمایش لیست تمام جدول‌های داخل دیتابیس فعال را بنویس.',
    hint: 'SHOW TABLES;',
    solution: 'SHOW TABLES;',
    acceptedPatterns: [/^SHOW\s+TABLES$/i],
    blocks: ['SHOW', 'TABLES', ';'],
    distractors: ['LIST', 'TABLE', 'DATABASES'],
    explanation: 'دستور `SHOW TABLES;` همه جدول‌های دیتابیس انتخاب‌شده را لیست می‌کند.'
  },
  {
    id: 4,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'بررسی ستون‌های جدول (DESCRIBE)',
    prompt: 'ساختار و ستون‌های جدول `users` را نمایش بده (`DESCRIBE` یا `DESC`).',
    hint: 'DESCRIBE users; (یا DESC users;)',
    solution: 'DESCRIBE users;',
    acceptedPatterns: [/^(DESCRIBE|DESC)\s+`?users`?$/i, /^SHOW\s+COLUMNS\s+FROM\s+`?users`?$/i],
    blocks: ['DESCRIBE', 'users', ';'],
    distractors: ['SHOW', 'SELECT', 'TABLE'],
    explanation: 'با `DESCRIBE users;` یا `DESC users;` نوع داده، کلید و NULL بودن هر ستون را می‌بینی.'
  },
  {
    id: 5,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'دیدن کوئری ساخت جدول (SHOW CREATE TABLE)',
    prompt: 'کوئری کامل ساخته‌شده برای جدول `users` (شامل Charset و Engine) را نمایش بده.',
    hint: 'SHOW CREATE TABLE users;',
    solution: 'SHOW CREATE TABLE users;',
    acceptedPatterns: [/^SHOW\s+CREATE\s+TABLE\s+`?users`?$/i],
    blocks: ['SHOW', 'CREATE TABLE', 'users', ';'],
    distractors: ['DESCRIBE', 'DROP TABLE', 'DATABASES'],
    explanation: 'دستور `SHOW CREATE TABLE` دقیقاً همان دستور `CREATE TABLE` همراه با Charset و Engine را برمی‌گرداند.'
  },

  // ===================== جلسه ۴: ایجاد DB و Table (6–17) =====================
  {
    id: 6,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'ساخت دیتابیس جدید',
    prompt: 'یک دیتابیس جدید با نام `shop_db` بساز.',
    hint: 'CREATE DATABASE shop_db;',
    solution: 'CREATE DATABASE shop_db;',
    acceptedPatterns: [/^CREATE\s+(DATABASE|SCHEMA)\s+(IF\s+NOT\s+EXISTS\s+)?`?shop_db`?$/i],
    blocks: ['CREATE DATABASE', 'shop_db', ';'],
    distractors: ['CREATE TABLE', 'USE', 'DROP DATABASE'],
    explanation: 'با `CREATE DATABASE` یک دیتابیس تازه در سرور ساخته می‌شود.'
  },
  {
    id: 7,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'ساخت امن دیتابیس (IF NOT EXISTS)',
    prompt: 'دیتابیس `blog_db` را طوری بساز که اگر از قبل وجود داشت خطا ندهد.',
    hint: 'CREATE DATABASE IF NOT EXISTS blog_db;',
    solution: 'CREATE DATABASE IF NOT EXISTS blog_db;',
    acceptedPatterns: [/^CREATE\s+(DATABASE|SCHEMA)\s+IF\s+NOT\s+EXISTS\s+`?blog_db`?$/i],
    mismatchHint: 'حتماً عبارت IF NOT EXISTS را قبل از blog_db قرار بده.',
    blocks: ['CREATE DATABASE', 'IF NOT EXISTS', 'blog_db', ';'],
    distractors: ['IF EXISTS', 'DROP DATABASE', 'CREATE TABLE'],
    explanation: '`IF NOT EXISTS` جلوی خطای تکراری بودن نام دیتابیس را می‌گیرد.'
  },
  {
    id: 8,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'اولین جدول ساده (CREATE TABLE)',
    prompt: 'جدول `categories` را با دو ستون `id` (`INT`) و `title` (`VARCHAR(100)`) بساز.',
    hint: 'CREATE TABLE categories (id INT, title VARCHAR(100));',
    solution: 'CREATE TABLE categories (id INT, title VARCHAR(100));',
    expectTable: 'categories',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'] },
      { name: 'title', types: ['VARCHAR(100)', 'TEXT'] }
    ],
    blocks: ['CREATE TABLE', 'categories', '(', 'id', 'INT', ',', 'title', 'VARCHAR(100)', ')', ';'],
    distractors: ['CREATE DATABASE', 'DROP TABLE', 'users']
  },
  {
    id: 9,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'جدول با کلید اصلی (PRIMARY KEY)',
    prompt: 'جدول `tags` را با ستون `id` (`INT PRIMARY KEY`) و `name` (`VARCHAR(50)`) بساز.',
    hint: 'CREATE TABLE tags (id INT PRIMARY KEY, name VARCHAR(50));',
    solution: 'CREATE TABLE tags (id INT PRIMARY KEY, name VARCHAR(50));',
    expectTable: 'tags',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'name', types: ['VARCHAR(50)', 'TEXT'] }
    ],
    blocks: ['CREATE TABLE', 'tags', '(', 'id INT', 'PRIMARY KEY', ',', 'name', 'VARCHAR(50)', ')', ';'],
    distractors: ['UNIQUE', 'DROP TABLE', 'title']
  },
  {
    id: 10,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'ساخت امن جدول (IF NOT EXISTS)',
    prompt: 'جدول `brands` را به صورت امن (`IF NOT EXISTS`) با ستون‌های `id` (`INT PRIMARY KEY`) و `title` (`VARCHAR(80)`) بساز.',
    hint: 'CREATE TABLE IF NOT EXISTS brands (id INT PRIMARY KEY, title VARCHAR(80));',
    setupSql: 'CREATE TABLE brands (id INT PRIMARY KEY, title VARCHAR(80));',
    currentSchema: 'جدول brands از قبل در دیتابیس وجود دارد!',
    solution: 'CREATE TABLE IF NOT EXISTS brands (id INT PRIMARY KEY, title VARCHAR(80));',
    expectTable: 'brands',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'title', types: ['VARCHAR(80)', 'TEXT'] }
    ],
    requiredPattern: /if\s+not\s+exists/i,
    patternHint: 'از IF NOT EXISTS استفاده کن تا روی جدول موجود خطا نگیری.',
    blocks: ['CREATE TABLE', 'IF NOT EXISTS', 'brands', '(', 'id INT PRIMARY KEY', ',', 'title VARCHAR(80)', ')', ';'],
    distractors: ['IF EXISTS', 'DROP TABLE', 'name']
  },
  {
    id: 11,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'اجباری کردن ستون‌ها با NOT NULL',
    prompt: 'جدول `users` را با ستون‌های `id` (`INT PRIMARY KEY`)، `name` (`VARCHAR(100) NOT NULL`) و `email` (`VARCHAR(150) NOT NULL`) بساز.',
    hint: 'CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL);',
    solution: 'CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL);',
    expectTable: 'users',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'name', types: ['VARCHAR(100)', 'TEXT'], notnull: true },
      { name: 'email', types: ['VARCHAR(150)', 'TEXT'], notnull: true }
    ],
    blocks: ['CREATE TABLE', 'users', '(', 'id INT PRIMARY KEY', ',', 'name VARCHAR(100)', 'NOT NULL', ',', 'email VARCHAR(150)', 'NOT NULL', ')', ';'],
    distractors: ['DEFAULT', 'NULL', 'DROP TABLE']
  },
  {
    id: 12,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'یکتا کردن ستون با UNIQUE',
    prompt: 'جدول `accounts` را با `id` (`INT PRIMARY KEY`) و `username` (`VARCHAR(50) UNIQUE NOT NULL`) بساز.',
    hint: 'CREATE TABLE accounts (id INT PRIMARY KEY, username VARCHAR(50) UNIQUE NOT NULL);',
    solution: 'CREATE TABLE accounts (id INT PRIMARY KEY, username VARCHAR(50) UNIQUE NOT NULL);',
    expectTable: 'accounts',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'username', types: ['VARCHAR(50)', 'TEXT'], notnull: true }
    ],
    expectUniqueColumn: 'username',
    blocks: ['CREATE TABLE', 'accounts', '(', 'id INT PRIMARY KEY', ',', 'username VARCHAR(50)', 'UNIQUE', 'NOT NULL', ')', ';'],
    distractors: ['DEFAULT', 'email', 'INT']
  },
  {
    id: 13,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'تعیین مقدار پیش‌فرض با DEFAULT',
    prompt: 'جدول `articles` را با ستون‌های `id` (`INT PRIMARY KEY`)، `title` (`VARCHAR(200) NOT NULL`) و `views` (`INT DEFAULT 0`) بساز.',
    hint: 'CREATE TABLE articles (id INT PRIMARY KEY, title VARCHAR(200) NOT NULL, views INT DEFAULT 0);',
    solution: 'CREATE TABLE articles (id INT PRIMARY KEY, title VARCHAR(200) NOT NULL, views INT DEFAULT 0);',
    expectTable: 'articles',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'title', types: ['VARCHAR(200)', 'TEXT'], notnull: true },
      { name: 'views', types: ['INT', 'INTEGER'], defaultVal: '0' }
    ],
    blocks: ['CREATE TABLE', 'articles', '(', 'id INT PRIMARY KEY', ',', 'title VARCHAR(200) NOT NULL', ',', 'views INT', 'DEFAULT 0', ')', ';'],
    distractors: ['DEFAULT 1', 'UNIQUE', 'TEXT']
  },
  {
    id: 14,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'شمارنده خودکار (AUTO_INCREMENT)',
    prompt: 'در MySQL جدول `comments` را بساز که `id` آن `INT PRIMARY KEY AUTO_INCREMENT` و `body` آن `TEXT NOT NULL` باشد.',
    hint: 'CREATE TABLE comments (id INT PRIMARY KEY AUTO_INCREMENT, body TEXT NOT NULL);',
    solution: 'CREATE TABLE comments (id INT PRIMARY KEY AUTO_INCREMENT, body TEXT NOT NULL);',
    acceptedPatterns: [
      /^CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?`?comments`?\s*\(\s*`?id`?\s+(INT|INTEGER|BIGINT)(\s+UNSIGNED)?\s+((PRIMARY\s+KEY\s+AUTO_INCREMENT)|(AUTO_INCREMENT\s+PRIMARY\s+KEY))\s*,\s*`?body`?\s+TEXT\s+NOT\s+NULL\s*\)$/i
    ],
    blocks: ['CREATE TABLE', 'comments', '(', 'id INT', 'PRIMARY KEY', 'AUTO_INCREMENT', ',', 'body TEXT NOT NULL', ')', ';'],
    distractors: ['AUTOINCREMENT', 'VARCHAR(50)', 'DROP TABLE'],
    explanation: 'در MySQL برای افزایش خودکار شناسه از `AUTO_INCREMENT` استفاده می‌کنیم.'
  },
  {
    id: 15,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'ترکیب AUTO_INCREMENT و UNIQUE',
    prompt: 'جدول `posts` را با `id` (`INT PRIMARY KEY AUTO_INCREMENT`)، `title` (`VARCHAR(150) NOT NULL`) و `slug` (`VARCHAR(150) UNIQUE`) بساز.',
    hint: 'CREATE TABLE posts (id INT PRIMARY KEY AUTO_INCREMENT, title VARCHAR(150) NOT NULL, slug VARCHAR(150) UNIQUE);',
    solution: 'CREATE TABLE posts (id INT PRIMARY KEY AUTO_INCREMENT, title VARCHAR(150) NOT NULL, slug VARCHAR(150) UNIQUE);',
    acceptedPatterns: [
      /^CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?`?posts`?\s*\(\s*`?id`?\s+(INT|INTEGER|BIGINT)(\s+UNSIGNED)?\s+((PRIMARY\s+KEY\s+AUTO_INCREMENT)|(AUTO_INCREMENT\s+PRIMARY\s+KEY))\s*,\s*`?title`?\s+VARCHAR\(150\)\s+NOT\s+NULL\s*,\s*`?slug`?\s+VARCHAR\(150\)\s+UNIQUE(\s+NOT\s+NULL)?\s*\)$/i
    ],
    blocks: ['CREATE TABLE', 'posts', '(', 'id INT PRIMARY KEY AUTO_INCREMENT', ',', 'title VARCHAR(150) NOT NULL', ',', 'slug VARCHAR(150) UNIQUE', ')', ';'],
    distractors: ['DEFAULT 0', 'TEXT', 'ALTER TABLE'],
    explanation: 'معمولاً در وبلاگ‌ها `slug` لینک مقاله است و باید `UNIQUE` باشد تا دو پست یک آدرس نداشته باشند.'
  },
  {
    id: 16,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'جدول سفارش‌ها با پیش‌فرض رشته‌ای',
    prompt: "جدول `orders` را با ستون‌های `id` (`INT PRIMARY KEY`)، `user_id` (`INT NOT NULL`)، `total` (`BIGINT NOT NULL`) و `status` (`VARCHAR(20) DEFAULT 'pending'`) بساز.",
    hint: "مقدار رشته‌ای پیش‌فرض داخل کوتیشن تکی: DEFAULT 'pending'",
    solution: "CREATE TABLE orders (id INT PRIMARY KEY, user_id INT NOT NULL, total BIGINT NOT NULL, status VARCHAR(20) DEFAULT 'pending');",
    expectTable: 'orders',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'user_id', types: ['INT', 'INTEGER'], notnull: true },
      { name: 'total', types: ['BIGINT', 'INT', 'INTEGER'], notnull: true },
      { name: 'status', types: ['VARCHAR(20)', 'TEXT'], defaultVal: 'pending' }
    ],
    blocks: ['CREATE TABLE', 'orders', '(', 'id INT PRIMARY KEY', ',', 'user_id INT NOT NULL', ',', 'total BIGINT NOT NULL', ',', "status VARCHAR(20) DEFAULT 'pending'", ')', ';'],
    distractors: ["DEFAULT 'paid'", 'FLOAT', 'DROP TABLE']
  },
  {
    id: 17,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'جدول کد تخفیف با همه قیدها',
    prompt: 'جدول `coupons` را با `id` (`INT PRIMARY KEY`)، `code` (`VARCHAR(30) UNIQUE NOT NULL`)، `percent` (`TINYINT NOT NULL`) و `is_active` (`BOOLEAN DEFAULT 1`) بساز.',
    hint: 'CREATE TABLE coupons (id INT PRIMARY KEY, code VARCHAR(30) UNIQUE NOT NULL, percent TINYINT NOT NULL, is_active BOOLEAN DEFAULT 1);',
    solution: 'CREATE TABLE coupons (id INT PRIMARY KEY, code VARCHAR(30) UNIQUE NOT NULL, percent TINYINT NOT NULL, is_active BOOLEAN DEFAULT 1);',
    expectTable: 'coupons',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'code', types: ['VARCHAR(30)', 'TEXT'], notnull: true },
      { name: 'percent', types: ['TINYINT', 'INT', 'INTEGER'], notnull: true },
      { name: 'is_active', types: ['BOOLEAN', 'TINYINT(1)', 'INT'], defaultVal: '1' }
    ],
    expectUniqueColumn: 'code',
    blocks: ['CREATE TABLE', 'coupons', '(', 'id INT PRIMARY KEY', ',', 'code VARCHAR(30) UNIQUE NOT NULL', ',', 'percent TINYINT NOT NULL', ',', 'is_active BOOLEAN DEFAULT 1', ')', ';'],
    distractors: ['DEFAULT 0', 'CHAR(5)', 'ALTER TABLE']
  },

  // ===================== جلسه ۵: حذف DB و Table (18–24) =====================
  {
    id: 18,
    lessonId: 5,
    type: 'mysql-syntax',
    title: 'حذف دیتابیس (DROP DATABASE)',
    prompt: 'دیتابیس `old_shop` را حذف کن.',
    hint: 'DROP DATABASE old_shop;',
    solution: 'DROP DATABASE old_shop;',
    acceptedPatterns: [/^DROP\s+(DATABASE|SCHEMA)\s+(IF\s+EXISTS\s+)?`?old_shop`?$/i],
    blocks: ['DROP DATABASE', 'old_shop', ';'],
    distractors: ['DELETE DATABASE', 'DROP TABLE', 'REMOVE'],
    explanation: '`DROP DATABASE` کل دیتابیس و همه جدول‌های داخلش را پاک می‌کند.'
  },
  {
    id: 19,
    lessonId: 5,
    type: 'mysql-syntax',
    title: 'حذف امن دیتابیس (IF EXISTS)',
    prompt: 'دیتابیس `temp_db` را با `IF EXISTS` حذف کن تا در صورت نبودن خطا ندهد.',
    hint: 'DROP DATABASE IF EXISTS temp_db;',
    solution: 'DROP DATABASE IF EXISTS temp_db;',
    acceptedPatterns: [/^DROP\s+(DATABASE|SCHEMA)\s+IF\s+EXISTS\s+`?temp_db`?$/i],
    mismatchHint: 'حتماً عبارت IF EXISTS را قبل از temp_db بنویس.',
    blocks: ['DROP DATABASE', 'IF EXISTS', 'temp_db', ';'],
    distractors: ['IF NOT EXISTS', 'DROP TABLE', 'DELETE'],
    explanation: 'استفاده از `IF EXISTS` در حذف دیتابیس جلوی خطای توقف اسکریپت را می‌گیرد.'
  },
  {
    id: 20,
    lessonId: 5,
    type: 'mysql-syntax',
    title: 'حذف امن دیتابیس تست',
    prompt: 'دیتابیس آزمایشی `test_backup` را فقط در صورتی که وجود دارد (`IF EXISTS`) حذف کن.',
    hint: 'DROP DATABASE IF EXISTS test_backup;',
    solution: 'DROP DATABASE IF EXISTS test_backup;',
    acceptedPatterns: [/^DROP\s+(DATABASE|SCHEMA)\s+IF\s+EXISTS\s+`?test_backup`?$/i],
    blocks: ['DROP DATABASE', 'IF EXISTS', 'test_backup', ';'],
    distractors: ['CREATE DATABASE', 'IF NOT EXISTS', 'DROP TABLE'],
    explanation: 'همیشه برای حذف‌های آزمایشی از `IF EXISTS` استفاده کن.'
  },
  {
    id: 21,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'حذف جدول (DROP TABLE)',
    prompt: 'جدول `temp_logs` را به صورت کامل از دیتابیس حذف کن.',
    hint: 'DROP TABLE temp_logs;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY); CREATE TABLE temp_logs (id INT PRIMARY KEY, msg TEXT);',
    currentSchema: 'جدول‌های موجود: users , temp_logs',
    solution: 'DROP TABLE temp_logs;',
    expectTableAbsent: 'temp_logs',
    blocks: ['DROP TABLE', 'temp_logs', ';'],
    distractors: ['DELETE FROM', 'DROP DATABASE', 'users']
  },
  {
    id: 22,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'حذف امن جدول (DROP TABLE IF EXISTS)',
    prompt: 'جدول `cache_items` را با استفاده از `IF EXISTS` حذف کن.',
    hint: 'DROP TABLE IF EXISTS cache_items;',
    setupSql: 'CREATE TABLE products (id INT PRIMARY KEY); CREATE TABLE cache_items (k TEXT, v TEXT);',
    currentSchema: 'جدول‌های موجود: products , cache_items',
    solution: 'DROP TABLE IF EXISTS cache_items;',
    expectTableAbsent: 'cache_items',
    requiredPattern: /drop\s+table\s+if\s+exists/i,
    patternHint: 'جدول پاک شد ولی حتماً از IF EXISTS هم استفاده کن.',
    blocks: ['DROP TABLE', 'IF EXISTS', 'cache_items', ';'],
    distractors: ['IF NOT EXISTS', 'products', 'ALTER TABLE']
  },
  {
    id: 23,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'حذف بدون خطای جدول ناموجود',
    prompt: 'جدول `ghost_table` اصلاً وجود ندارد! کوئری بنویس که بدون خطا تلاش به حذف آن کند.',
    hint: 'DROP TABLE IF EXISTS ghost_table;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY);',
    currentSchema: 'جدول‌های موجود: users (جدول ghost_table وجود ندارد!)',
    solution: 'DROP TABLE IF EXISTS ghost_table;',
    expectTableAbsent: 'ghost_table',
    requiredPattern: /drop\s+table\s+if\s+exists/i,
    blocks: ['DROP TABLE', 'IF EXISTS', 'ghost_table', ';'],
    distractors: ['IF NOT EXISTS', 'DELETE TABLE', 'users']
  },
  {
    id: 24,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'پاک‌سازی جدول نشست‌های قدیمی',
    prompt: 'جدول `old_sessions` را به صورت امن (`IF EXISTS`) حذف کن تا فقط `users` باقی بماند.',
    hint: 'DROP TABLE IF EXISTS old_sessions;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY); CREATE TABLE old_sessions (sid TEXT);',
    currentSchema: 'جدول‌های موجود: users , old_sessions',
    solution: 'DROP TABLE IF EXISTS old_sessions;',
    expectTableAbsent: 'old_sessions',
    requiredPattern: /drop\s+table\s+if\s+exists/i,
    blocks: ['DROP TABLE', 'IF EXISTS', 'old_sessions', ';'],
    distractors: ['DROP DATABASE', 'users', 'IF NOT EXISTS']
  },

  // ===================== جلسه ۶: Charset و Collate (25–30) =====================
  {
    id: 25,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'نمایش لیست Charsetهای سرور',
    prompt: 'کوئری نمایش تمام Character Setهای پشتیبانی‌شده در MySQL را بنویس.',
    hint: 'SHOW CHARACTER SET;',
    solution: 'SHOW CHARACTER SET;',
    acceptedPatterns: [/^SHOW\s+(CHARACTER\s+SET|CHARSET)$/i],
    blocks: ['SHOW', 'CHARACTER SET', ';'],
    distractors: ['SELECT', 'COLLATE', 'DATABASES'],
    explanation: 'با `SHOW CHARACTER SET;` لیست کامل انکودینگ‌ها (از جمله `utf8mb4`) را می‌بینی.'
  },
  {
    id: 26,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'ساخت دیتابیس با Charset utf8mb4',
    prompt: 'دیتابیس `persian_shop` را با `CHARACTER SET utf8mb4` بساز.',
    hint: 'CREATE DATABASE persian_shop CHARACTER SET utf8mb4;',
    solution: 'CREATE DATABASE persian_shop CHARACTER SET utf8mb4;',
    acceptedPatterns: [
      /^CREATE\s+(DATABASE|SCHEMA)\s+(IF\s+NOT\s+EXISTS\s+)?`?persian_shop`?\s+(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4$/i
    ],
    blocks: ['CREATE DATABASE', 'persian_shop', 'CHARACTER SET', 'utf8mb4', ';'],
    distractors: ['latin1', 'utf8', 'COLLATE'],
    explanation: '`utf8mb4` کامل‌ترین Charset برای ذخیره بدون مشکل فارسی و ایموجی است.'
  },
  {
    id: 27,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'ساخت دیتابیس با Charset + Collate فارسی',
    prompt: 'دیتابیس `persian_blog` را با `CHARACTER SET utf8mb4` و `COLLATE utf8mb4_unicode_ci` بساز.',
    hint: 'CREATE DATABASE persian_blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    solution: 'CREATE DATABASE persian_blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    acceptedPatterns: [
      /^CREATE\s+(DATABASE|SCHEMA)\s+(IF\s+NOT\s+EXISTS\s+)?`?persian_blog`?\s+(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4\s+(DEFAULT\s+)?COLLATE\s*=?\s*utf8mb4_unicode_ci$/i
    ],
    blocks: ['CREATE DATABASE', 'persian_blog', 'CHARACTER SET', 'utf8mb4', 'COLLATE', 'utf8mb4_unicode_ci', ';'],
    distractors: ['latin1', 'ALTER DATABASE', 'utf8'],
    explanation: '`utf8mb4_unicode_ci` مرتب‌سازی و جستجوی استاندارد بدون حساسیت به حروف بزرگ و کوچک (`_ci`) می‌دهد.'
  },
  {
    id: 28,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'ساخت امن دیتابیس فارسی (ترکیبی)',
    prompt: 'دیتابیس `store_ir` را با `IF NOT EXISTS` و تنظیمات `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci` بساز.',
    hint: 'CREATE DATABASE IF NOT EXISTS store_ir CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    solution: 'CREATE DATABASE IF NOT EXISTS store_ir CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    acceptedPatterns: [
      /^CREATE\s+(DATABASE|SCHEMA)\s+IF\s+NOT\s+EXISTS\s+`?store_ir`?\s+(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4\s+(DEFAULT\s+)?COLLATE\s*=?\s*utf8mb4_unicode_ci$/i
    ],
    blocks: ['CREATE DATABASE', 'IF NOT EXISTS', 'store_ir', 'CHARACTER SET', 'utf8mb4', 'COLLATE', 'utf8mb4_unicode_ci', ';'],
    distractors: ['IF EXISTS', 'latin1', 'DROP DATABASE'],
    explanation: 'این دقیقاً همان کوئری استاندارد شروع پروژه‌های واقعی فارسی در MySQL است.'
  },
  {
    id: 29,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'اصلاح Charset دیتابیس موجود (ALTER DATABASE)',
    prompt: 'دیتابیس موجود `shop_db` را به `CHARACTER SET utf8mb4` و `COLLATE utf8mb4_unicode_ci` تغییر بده.',
    hint: 'ALTER DATABASE shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    solution: 'ALTER DATABASE shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    acceptedPatterns: [
      /^ALTER\s+(DATABASE|SCHEMA)\s+`?shop_db`?\s+(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4\s+(DEFAULT\s+)?COLLATE\s*=?\s*utf8mb4_unicode_ci$/i
    ],
    blocks: ['ALTER DATABASE', 'shop_db', 'CHARACTER SET', 'utf8mb4', 'COLLATE', 'utf8mb4_unicode_ci', ';'],
    distractors: ['CREATE DATABASE', 'ALTER TABLE', 'latin1'],
    explanation: 'اگر دیتابیسی با `latin1` ساخته شده بود، با `ALTER DATABASE` تنظیماتش را اصلاح می‌کنیم.'
  },
  {
    id: 30,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'تعیین Charset و Collate روی یک جدول',
    prompt: 'جدول `notes` (`id INT PRIMARY KEY`, `title VARCHAR(100)`) را با `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci` در انتهای دستور بساز.',
    hint: 'CREATE TABLE notes (id INT PRIMARY KEY, title VARCHAR(100)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    solution: 'CREATE TABLE notes (id INT PRIMARY KEY, title VARCHAR(100)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    acceptedPatterns: [
      /^CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?`?notes`?\s*\(\s*`?id`?\s+(INT|INTEGER)\s+PRIMARY\s+KEY\s*,\s*`?title`?\s+VARCHAR\(100\)\s*\)\s*(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4\s+(DEFAULT\s+)?COLLATE\s*=?\s*utf8mb4_unicode_ci$/i
    ],
    blocks: ['CREATE TABLE', 'notes', '(', 'id INT PRIMARY KEY', ',', 'title VARCHAR(100)', ')', 'CHARACTER SET', 'utf8mb4', 'COLLATE', 'utf8mb4_unicode_ci', ';'],
    distractors: ['CREATE DATABASE', 'latin1', 'TEXT'],
    explanation: 'علاوه بر کل دیتابیس، می‌توانی Charset/Collate را مستقیماً در انتهای `CREATE TABLE` برای هر جدول تعیین کنی.'
  },

  // ===================== جلسه ۷: DataTypeهای MySQL در عمل (31–40) =====================
  {
    id: 31,
    lessonId: 7,
    type: 'mysql-syntax',
    title: 'تایپ عددی کم‌حجم (TINYINT UNSIGNED)',
    prompt: 'جدول `profiles` را با ستون `id` (`INT PRIMARY KEY`) و ستون `age` با بهینه‌ترین نوع عدد غیرمنفی (`TINYINT UNSIGNED`) بساز.',
    hint: 'CREATE TABLE profiles (id INT PRIMARY KEY, age TINYINT UNSIGNED);',
    solution: 'CREATE TABLE profiles (id INT PRIMARY KEY, age TINYINT UNSIGNED);',
    acceptedPatterns: [
      /^CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?`?profiles`?\s*\(\s*`?id`?\s+(INT|INTEGER)\s+PRIMARY\s+KEY\s*,\s*`?age`?\s+TINYINT\s+UNSIGNED\s*\)$/i
    ],
    blocks: ['CREATE TABLE', 'profiles', '(', 'id INT PRIMARY KEY', ',', 'age', 'TINYINT', 'UNSIGNED', ')', ';'],
    distractors: ['BIGINT', 'FLOAT', 'VARCHAR(10)'],
    explanation: '`TINYINT UNSIGNED` فقط ۱ بایت فضا می‌گیرد و اعداد ۰ تا ۲۵۵ را پوشش می‌دهد.'
  },
  {
    id: 32,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'تایپ دقیق مالی (BIGINT و DECIMAL)',
    prompt: 'جدول `wallets` را با `id` (`BIGINT PRIMARY KEY`) و `balance` (`DECIMAL(12, 2) NOT NULL`) بساز.',
    hint: 'CREATE TABLE wallets (id BIGINT PRIMARY KEY, balance DECIMAL(12, 2) NOT NULL);',
    solution: 'CREATE TABLE wallets (id BIGINT PRIMARY KEY, balance DECIMAL(12, 2) NOT NULL);',
    expectTable: 'wallets',
    expectColumns: [
      { name: 'id', types: ['BIGINT', 'INT', 'INTEGER'], pk: true },
      { name: 'balance', types: ['DECIMAL(12,2)', 'DECIMAL(12, 2)'], notnull: true }
    ],
    blocks: ['CREATE TABLE', 'wallets', '(', 'id BIGINT PRIMARY KEY', ',', 'balance', 'DECIMAL(12, 2)', 'NOT NULL', ')', ';'],
    distractors: ['FLOAT', 'DOUBLE', 'TINYINT']
  },
  {
    id: 33,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'رشته با طول ثابت (CHAR)',
    prompt: 'جدول `citizens` را با `id` (`INT PRIMARY KEY`) و کد ملی ۱۰ رقمی `national_code` از نوع `CHAR(10) UNIQUE NOT NULL` بساز.',
    hint: 'برای طول همیشه ثابت مثل کد ملی از CHAR(10) استفاده می‌کنیم.',
    solution: 'CREATE TABLE citizens (id INT PRIMARY KEY, national_code CHAR(10) UNIQUE NOT NULL);',
    expectTable: 'citizens',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'national_code', types: ['CHAR(10)'], notnull: true }
    ],
    expectUniqueColumn: 'national_code',
    blocks: ['CREATE TABLE', 'citizens', '(', 'id INT PRIMARY KEY', ',', 'national_code', 'CHAR(10)', 'UNIQUE', 'NOT NULL', ')', ';'],
    distractors: ['TEXT', 'INT', 'VARCHAR(255)']
  },
  {
    id: 34,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'متن کوتاه و بلند (VARCHAR و TEXT)',
    prompt: 'جدول `books` را با `id` (`INT PRIMARY KEY`)، `title` (`VARCHAR(150) NOT NULL`) و خلاصه طولانی `summary` (`TEXT`) بساز.',
    hint: 'CREATE TABLE books (id INT PRIMARY KEY, title VARCHAR(150) NOT NULL, summary TEXT);',
    solution: 'CREATE TABLE books (id INT PRIMARY KEY, title VARCHAR(150) NOT NULL, summary TEXT);',
    expectTable: 'books',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'title', types: ['VARCHAR(150)'], notnull: true },
      { name: 'summary', types: ['TEXT'] }
    ],
    blocks: ['CREATE TABLE', 'books', '(', 'id INT PRIMARY KEY', ',', 'title VARCHAR(150) NOT NULL', ',', 'summary', 'TEXT', ')', ';'],
    distractors: ['CHAR(10)', 'INT', 'BOOLEAN']
  },
  {
    id: 35,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'تایپ منطقی (BOOLEAN)',
    prompt: 'جدول `tasks` را با `id` (`INT PRIMARY KEY`)، `title` (`VARCHAR(100) NOT NULL`) و `is_done` (`BOOLEAN DEFAULT 0`) بساز.',
    hint: 'CREATE TABLE tasks (id INT PRIMARY KEY, title VARCHAR(100) NOT NULL, is_done BOOLEAN DEFAULT 0);',
    solution: 'CREATE TABLE tasks (id INT PRIMARY KEY, title VARCHAR(100) NOT NULL, is_done BOOLEAN DEFAULT 0);',
    expectTable: 'tasks',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'title', types: ['VARCHAR(100)'], notnull: true },
      { name: 'is_done', types: ['BOOLEAN', 'TINYINT(1)'], defaultVal: '0' }
    ],
    blocks: ['CREATE TABLE', 'tasks', '(', 'id INT PRIMARY KEY', ',', 'title VARCHAR(100) NOT NULL', ',', 'is_done', 'BOOLEAN', 'DEFAULT 0', ')', ';'],
    distractors: ['DEFAULT 1', 'TEXT', 'DATE']
  },
  {
    id: 36,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'ذخیره تاریخ بدون ساعت (DATE)',
    prompt: 'جدول `events` را با `id` (`INT PRIMARY KEY`)، `title` (`VARCHAR(100)`) و `event_date` (`DATE NOT NULL`) بساز.',
    hint: 'CREATE TABLE events (id INT PRIMARY KEY, title VARCHAR(100), event_date DATE NOT NULL);',
    solution: 'CREATE TABLE events (id INT PRIMARY KEY, title VARCHAR(100), event_date DATE NOT NULL);',
    expectTable: 'events',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'title', types: ['VARCHAR(100)'] },
      { name: 'event_date', types: ['DATE'], notnull: true }
    ],
    blocks: ['CREATE TABLE', 'events', '(', 'id INT PRIMARY KEY', ',', 'title VARCHAR(100)', ',', 'event_date', 'DATE', 'NOT NULL', ')', ';'],
    distractors: ['TIME', 'VARCHAR(20)', 'INT']
  },
  {
    id: 37,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'تاریخ و ساعت هم‌زمان (DATETIME)',
    prompt: 'جدول `logs` را با `id` (`BIGINT PRIMARY KEY`)، `message` (`TEXT NOT NULL`) و `created_at` (`DATETIME`) بساز.',
    hint: 'CREATE TABLE logs (id BIGINT PRIMARY KEY, message TEXT NOT NULL, created_at DATETIME);',
    solution: 'CREATE TABLE logs (id BIGINT PRIMARY KEY, message TEXT NOT NULL, created_at DATETIME);',
    expectTable: 'logs',
    expectColumns: [
      { name: 'id', types: ['BIGINT', 'INT', 'INTEGER'], pk: true },
      { name: 'message', types: ['TEXT'], notnull: true },
      { name: 'created_at', types: ['DATETIME', 'TIMESTAMP'] }
    ],
    blocks: ['CREATE TABLE', 'logs', '(', 'id BIGINT PRIMARY KEY', ',', 'message TEXT NOT NULL', ',', 'created_at', 'DATETIME', ')', ';'],
    distractors: ['DATE', 'TIME', 'TINYINT']
  },
  {
    id: 38,
    lessonId: 7,
    type: 'mysql-syntax',
    title: 'مقادیر محدود و ثابت با ENUM',
    prompt: "در MySQL جدول `invoices` را با `id` (`INT PRIMARY KEY`) و ستون `status` از نوع `ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending'` بساز.",
    hint: "CREATE TABLE invoices (id INT PRIMARY KEY, status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending');",
    solution: "CREATE TABLE invoices (id INT PRIMARY KEY, status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending');",
    acceptedPatterns: [
      /^CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?`?invoices`?\s*\(\s*`?id`?\s+(INT|INTEGER)\s+PRIMARY\s+KEY\s*,\s*`?status`?\s+ENUM\s*\(\s*'pending'\s*,\s*'paid'\s*,\s*'cancelled'\s*\)\s+DEFAULT\s+'pending'\s*\)$/i
    ],
    blocks: ['CREATE TABLE', 'invoices', '(', 'id INT PRIMARY KEY', ',', 'status', "ENUM('pending', 'paid', 'cancelled')", "DEFAULT 'pending'", ')', ';'],
    distractors: ['VARCHAR(20)', "DEFAULT 'paid'", 'TEXT'],
    explanation: 'تایپ `ENUM` فقط اجازه ذخیره مقادیر مجاز داخل لیست را می‌دهد.'
  },
  {
    id: 39,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'جدول محصولات با SMALLINT و DECIMAL',
    prompt: 'جدول `products` را با `id` (`INT PRIMARY KEY`)، `name` (`VARCHAR(120) NOT NULL`)، `price` (`DECIMAL(10, 2) NOT NULL`) و `stock` (`SMALLINT DEFAULT 0`) بساز.',
    hint: 'CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(120) NOT NULL, price DECIMAL(10, 2) NOT NULL, stock SMALLINT DEFAULT 0);',
    solution: 'CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(120) NOT NULL, price DECIMAL(10, 2) NOT NULL, stock SMALLINT DEFAULT 0);',
    expectTable: 'products',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'name', types: ['VARCHAR(120)'], notnull: true },
      { name: 'price', types: ['DECIMAL(10,2)', 'DECIMAL(10, 2)'], notnull: true },
      { name: 'stock', types: ['SMALLINT', 'INT', 'INTEGER'], defaultVal: '0' }
    ],
    blocks: ['CREATE TABLE', 'products', '(', 'id INT PRIMARY KEY', ',', 'name VARCHAR(120) NOT NULL', ',', 'price DECIMAL(10, 2) NOT NULL', ',', 'stock SMALLINT DEFAULT 0', ')', ';'],
    distractors: ['FLOAT', 'DEFAULT 1', 'CHAR(10)']
  },
  {
    id: 40,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'چالش جامع DataTypeها (جدول کارمندان)',
    prompt: 'جدول `employees` را بساز با: `id` (`INT PRIMARY KEY`)، `full_name` (`VARCHAR(100) NOT NULL`)، `age` (`TINYINT`)، `salary` (`DECIMAL(12, 2)`)، `hired_at` (`DATE`) و `is_active` (`BOOLEAN DEFAULT 1`).',
    hint: '۶ ستون با کاما جدا می‌شوند و هرکدام نوع داده دقیق خودش را دارد.',
    solution: 'CREATE TABLE employees (id INT PRIMARY KEY, full_name VARCHAR(100) NOT NULL, age TINYINT, salary DECIMAL(12, 2), hired_at DATE, is_active BOOLEAN DEFAULT 1);',
    expectTable: 'employees',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'full_name', types: ['VARCHAR(100)'], notnull: true },
      { name: 'age', types: ['TINYINT'] },
      { name: 'salary', types: ['DECIMAL(12,2)', 'DECIMAL(12, 2)'] },
      { name: 'hired_at', types: ['DATE'] },
      { name: 'is_active', types: ['BOOLEAN', 'TINYINT(1)'], defaultVal: '1' }
    ],
    blocks: ['CREATE TABLE', 'employees', '(', 'id INT PRIMARY KEY', ',', 'full_name VARCHAR(100) NOT NULL', ',', 'age TINYINT', ',', 'salary DECIMAL(12, 2)', ',', 'hired_at DATE', ',', 'is_active BOOLEAN DEFAULT 1', ')', ';'],
    distractors: ['FLOAT', 'TIME', 'DEFAULT 0']
  },

  // ===================== جلسه ۸: کوئری Alter Table (41–50) =====================
  {
    id: 41,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'اضافه کردن ستون جدید (ADD COLUMN)',
    prompt: 'ستون `phone` با نوع `VARCHAR(20)` را به جدول `users` اضافه کن.',
    hint: 'ALTER TABLE users ADD COLUMN phone VARCHAR(20);',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);',
    currentSchema: 'جدول فعلی users: id (INT PK), name (VARCHAR(100))',
    solution: 'ALTER TABLE users ADD COLUMN phone VARCHAR(20);',
    expectTable: 'users',
    expectColumns: [
      { name: 'id', pk: true },
      { name: 'name' },
      { name: 'phone', types: ['VARCHAR(20)', 'TEXT'] }
    ],
    requiredPattern: /alter\s+table\s+users\s+add/i,
    blocks: ['ALTER TABLE', 'users', 'ADD COLUMN', 'phone', 'VARCHAR(20)', ';'],
    distractors: ['DROP COLUMN', 'CREATE COLUMN', 'products']
  },
  {
    id: 42,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'اضافه کردن ستون عددی با DEFAULT',
    prompt: 'ستون `age` با نوع `TINYINT` و مقدار پیش‌فرض `DEFAULT 18` به جدول `users` اضافه کن.',
    hint: 'ALTER TABLE users ADD COLUMN age TINYINT DEFAULT 18;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY, email VARCHAR(120) NOT NULL);',
    currentSchema: 'جدول فعلی users: id (INT PK), email (VARCHAR(120))',
    solution: 'ALTER TABLE users ADD COLUMN age TINYINT DEFAULT 18;',
    expectTable: 'users',
    expectColumns: [
      { name: 'id', pk: true },
      { name: 'email' },
      { name: 'age', types: ['TINYINT', 'INT', 'INTEGER'], defaultVal: '18' }
    ],
    requiredPattern: /alter\s+table\s+users\s+add/i,
    blocks: ['ALTER TABLE', 'users', 'ADD COLUMN', 'age', 'TINYINT', 'DEFAULT 18', ';'],
    distractors: ['DEFAULT 0', 'DROP COLUMN', 'VARCHAR(10)']
  },
  {
    id: 43,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'اضافه کردن ستون تخفیف به محصولات',
    prompt: 'ستون `discount` از نوع `INT` با پیش‌فرض `DEFAULT 0` به جدول `products` اضافه کن.',
    hint: 'ALTER TABLE products ADD COLUMN discount INT DEFAULT 0;',
    setupSql: 'CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(100), price INT);',
    currentSchema: 'جدول فعلی products: id (INT PK), name (VARCHAR(100)), price (INT)',
    solution: 'ALTER TABLE products ADD COLUMN discount INT DEFAULT 0;',
    expectTable: 'products',
    expectColumns: [
      { name: 'id', pk: true },
      { name: 'name' },
      { name: 'price' },
      { name: 'discount', types: ['INT', 'INTEGER'], defaultVal: '0' }
    ],
    requiredPattern: /alter\s+table\s+products\s+add/i,
    blocks: ['ALTER TABLE', 'products', 'ADD COLUMN', 'discount', 'INT', 'DEFAULT 0', ';'],
    distractors: ['users', 'DROP COLUMN', 'TEXT']
  },
  {
    id: 44,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'حذف ستون از جدول (DROP COLUMN)',
    prompt: 'ستون اضافی `fax` را از جدول `users` حذف کن.',
    hint: 'ALTER TABLE users DROP COLUMN fax;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100), fax VARCHAR(20));',
    currentSchema: 'جدول فعلی users: id (INT PK), name (VARCHAR(100)), fax (VARCHAR(20))',
    solution: 'ALTER TABLE users DROP COLUMN fax;',
    expectTable: 'users',
    expectColumns: [{ name: 'id' }, { name: 'name' }],
    expectAbsentColumns: ['fax'],
    requiredPattern: /alter\s+table\s+users\s+drop/i,
    blocks: ['ALTER TABLE', 'users', 'DROP COLUMN', 'fax', ';'],
    distractors: ['DELETE COLUMN', 'ADD COLUMN', 'name']
  },
  {
    id: 45,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'حذف ستون قدیمی از محصولات',
    prompt: 'ستون منسوخ `old_code` را از جدول `products` حذف کن.',
    hint: 'ALTER TABLE products DROP COLUMN old_code;',
    setupSql: 'CREATE TABLE products (id INT PRIMARY KEY, title VARCHAR(100), old_code VARCHAR(30));',
    currentSchema: 'جدول فعلی products: id (INT PK), title (VARCHAR(100)), old_code (VARCHAR(30))',
    solution: 'ALTER TABLE products DROP COLUMN old_code;',
    expectTable: 'products',
    expectColumns: [{ name: 'id' }, { name: 'title' }],
    expectAbsentColumns: ['old_code'],
    requiredPattern: /alter\s+table\s+products\s+drop/i,
    blocks: ['ALTER TABLE', 'products', 'DROP COLUMN', 'old_code', ';'],
    distractors: ['DROP TABLE', 'ADD COLUMN', 'title']
  },
  {
    id: 46,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'تغییر نام ستون (RENAME COLUMN)',
    prompt: 'نام ستون `uname` را در جدول `users` به `username` تغییر بده.',
    hint: 'ALTER TABLE users RENAME COLUMN uname TO username;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY, uname VARCHAR(50));',
    currentSchema: 'جدول فعلی users: id (INT PK), uname (VARCHAR(50))',
    solution: 'ALTER TABLE users RENAME COLUMN uname TO username;',
    expectTable: 'users',
    expectColumns: [{ name: 'id' }, { name: 'username' }],
    expectAbsentColumns: ['uname'],
    requiredPattern: /rename\s+column/i,
    blocks: ['ALTER TABLE', 'users', 'RENAME COLUMN', 'uname', 'TO', 'username', ';'],
    distractors: ['RENAME TO', 'DROP COLUMN', 'ADD COLUMN']
  },
  {
    id: 47,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'تغییر نام جدول (RENAME TO)',
    prompt: 'نام جدول `clients` را به `customers` تغییر بده.',
    hint: 'ALTER TABLE clients RENAME TO customers;',
    setupSql: 'CREATE TABLE clients (id INT PRIMARY KEY, full_name VARCHAR(100));',
    currentSchema: 'جدول فعلی: clients (id, full_name)',
    solution: 'ALTER TABLE clients RENAME TO customers;',
    expectTable: 'customers',
    expectColumns: [{ name: 'id' }, { name: 'full_name' }],
    requiredPattern: /alter\s+table\s+clients\s+rename\s+to\s+customers/i,
    blocks: ['ALTER TABLE', 'clients', 'RENAME TO', 'customers', ';'],
    distractors: ['RENAME COLUMN', 'DROP TABLE', 'users']
  },
  {
    id: 48,
    lessonId: 8,
    type: 'mysql-syntax',
    title: 'تغییر نوع داده ستون در MySQL (MODIFY COLUMN)',
    prompt: 'در MySQL نوع داده ستون `bio` در جدول `users` را به `TEXT NOT NULL` تغییر بده.',
    hint: 'ALTER TABLE users MODIFY COLUMN bio TEXT NOT NULL;',
    currentSchema: 'جدول فعلی users: id (INT PK), bio (VARCHAR(50))',
    solution: 'ALTER TABLE users MODIFY COLUMN bio TEXT NOT NULL;',
    acceptedPatterns: [
      /^ALTER\s+TABLE\s+`?users`?\s+MODIFY\s+(COLUMN\s+)?`?bio`?\s+TEXT\s+NOT\s+NULL$/i
    ],
    blocks: ['ALTER TABLE', 'users', 'MODIFY COLUMN', 'bio', 'TEXT', 'NOT NULL', ';'],
    distractors: ['ADD COLUMN', 'DROP COLUMN', 'VARCHAR(50)'],
    explanation: '`MODIFY COLUMN` در MySQL نوع داده یا قید یک ستون را بدون تغییر نامش عوض می‌کند.'
  },
  {
    id: 49,
    lessonId: 8,
    type: 'mysql-syntax',
    title: 'تغییر نام و نوع هم‌زمان (CHANGE COLUMN)',
    prompt: 'در MySQL با `CHANGE COLUMN`، ستون `cost` در `products` را به `price` تغییر نام بده و نوعش را `BIGINT NOT NULL` بگذار.',
    hint: 'ALTER TABLE products CHANGE COLUMN cost price BIGINT NOT NULL;',
    currentSchema: 'جدول فعلی products: id (INT PK), cost (INT)',
    solution: 'ALTER TABLE products CHANGE COLUMN cost price BIGINT NOT NULL;',
    acceptedPatterns: [
      /^ALTER\s+TABLE\s+`?products`?\s+CHANGE\s+(COLUMN\s+)?`?cost`?\s+`?price`?\s+BIGINT\s+NOT\s+NULL$/i
    ],
    blocks: ['ALTER TABLE', 'products', 'CHANGE COLUMN', 'cost', 'price', 'BIGINT', 'NOT NULL', ';'],
    distractors: ['MODIFY COLUMN', 'RENAME COLUMN', 'INT'],
    explanation: '`CHANGE COLUMN old_name new_name NEW_TYPE` در MySQL هم نام و هم نوع داده را هم‌زمان تغییر می‌دهد.'
  },
  {
    id: 50,
    lessonId: 8,
    type: 'mysql-syntax',
    title: 'اضافه کردن ستون در جایگاه مشخص (AFTER)',
    prompt: 'در MySQL ستون `bio` با نوع `VARCHAR(255)` را به جدول `users` دقیقاً بعد از ستون `email` اضافه کن (`AFTER email`).',
    hint: 'ALTER TABLE users ADD COLUMN bio VARCHAR(255) AFTER email;',
    currentSchema: 'جدول فعلی users: id (INT PK), email (VARCHAR(120)), created_at (DATETIME)',
    solution: 'ALTER TABLE users ADD COLUMN bio VARCHAR(255) AFTER email;',
    acceptedPatterns: [
      /^ALTER\s+TABLE\s+`?users`?\s+ADD\s+(COLUMN\s+)?`?bio`?\s+VARCHAR\(255\)\s+AFTER\s+`?email`?$/i
    ],
    blocks: ['ALTER TABLE', 'users', 'ADD COLUMN', 'bio', 'VARCHAR(255)', 'AFTER', 'email', ';'],
    distractors: ['FIRST', 'BEFORE', 'MODIFY COLUMN'],
    explanation: 'در MySQL با `FIRST` ستون جدید اول جدول و با `AFTER col_name` دقیقاً بعد از ستون دلخواه قرار می‌گیرد! 🏆'
  }
];
