// SQL Master — 50 Focused Drills Strictly for Lessons 1 to 8 (Sabzlearn MySQL)

export const LESSONS_1_TO_8 = [
  { id: 1, short: 'ج۱', title: 'SQL vs NoSQL' },
  { id: 2, short: 'ج۲', title: 'MySQL vs MongoDB' },
  { id: 3, short: 'ج۳', title: 'راه‌اندازی و دستورات CLI' },
  { id: 4, short: 'ج۴', title: 'ایجاد DB و Table' },
  { id: 5, short: 'ج۵', title: 'حذف DB و Table' },
  { id: 6, short: 'ج۶', title: 'Charset و Collate' },
  { id: 7, short: 'ج۷', title: 'DataTypeهای MySQL' },
  { id: 8, short: 'ج۸', title: 'کوئری Alter Table' }
];

export const DRILLS = [
  // ===================== جلسه ۱: SQL vs NoSQL (1–5) =====================
  {
    id: 1,
    lessonId: 1,
    type: 'quiz',
    title: 'ساختار ذخیره داده در SQL',
    prompt: 'دیتابیس‌های SQL (رابطه‌ای) داده‌ها را به چه شکلی ذخیره می‌کنند؟',
    options: [
      'در قالب جدول‌ها (Tables) شامل سطرها (Rows) و ستون‌ها (Columns) با ساختار مشخص',
      'فقط به صورت فایل‌های متنی بدون ساختار',
      'به صورت آرایه‌ای از تصاویر باینری',
      'فقط به صورت جفت کلید-مقدار بدون امکان ارتباط'
    ],
    correctIndex: 0,
    explanation: 'در SQL همه‌چیز در جدول‌های منظم (سطر و ستون) ذخیره می‌شود و جدول‌ها از طریق کلیدها به هم وصل می‌شوند.'
  },
  {
    id: 2,
    lessonId: 1,
    type: 'quiz',
    title: 'مفهوم Schema ثابت در SQL',
    prompt: 'تفاوت اصلی Schema (ساختار داده) بین SQL و NoSQL چیست؟',
    options: [
      'در SQL قبل از ذخیره داده باید ستون‌ها و نوع داده‌ها مشخص باشد، اما NoSQL ساختار انعطاف‌پذیر (Dynamic Schema) دارد',
      'در NoSQL اصلاً نمی‌توان اسم فیلد گذاشت',
      'در SQL هر سطر می‌تواند ستون‌های کاملاً متفاوتی از سطر قبلی داشته باشد',
      'SQL هیچ نوع داده‌ای (DataType) ندارد'
    ],
    correctIndex: 0,
    explanation: 'دیتابیس‌های SQL سخت‌گیر و ساختارمند هستند (Schema از قبل تعریف می‌شود) که باعث نظم و یکپارچگی بالای داده‌ها می‌شود.'
  },
  {
    id: 3,
    lessonId: 1,
    type: 'quiz',
    title: 'ویژگی ACID در دیتابیس‌های SQL',
    prompt: 'چرا سیستم‌های بانکی و پرداخت معمولاً از دیتابیس‌های SQL استفاده می‌کنند؟',
    options: [
      'چون SQL رایگان‌تر از فایل متنی است',
      'به خاطر پشتیبانی قوی از تراکنش‌های ACID (یا کل عملیات با هم انجام می‌شود یا هیچ‌کدام)',
      'چون SQL نیازی به هارد دیسک ندارد',
      'چون در SQL نمی‌توان داده را حذف کرد'
    ],
    correctIndex: 1,
    explanation: 'در انتقال وجه (کم شدن از حساب A و اضافه شدن به حساب B)، ACID تضمین می‌کند هیچ‌وقت پول وسط راه گم نشود.'
  },
  {
    id: 4,
    lessonId: 1,
    type: 'quiz',
    title: 'مقیاس‌پذیری (Scaling)',
    prompt: 'مقیاس‌پذیری کلاسیک دیتابیس‌های SQL در مقایسه با NoSQL معمولاً چگونه است؟',
    options: [
      'SQL بیشتر مقیاس‌پذیری عمودی (افزایش CPU/RAM سرور) و NoSQL مقیاس‌پذیری افقی (اضافه کردن سرورهای بیشتر) راحت‌تری دارد',
      'SQL اصلاً روی سرور اجرا نمی‌شود',
      'NoSQL فقط روی یک کامپیوتر کار می‌کند',
      'هر دو دقیقاً یک روش مقیاس‌پذیری یکسان دارند'
    ],
    correctIndex: 0,
    explanation: 'مقیاس‌پذیری عمودی (Vertical) یعنی قوی‌تر کردن یک سرور، و افقی (Horizontal) یعنی پخش کردن داده روی چند سرور.'
  },
  {
    id: 5,
    lessonId: 1,
    type: 'quiz',
    title: 'تشخیص کاربرد واقعی SQL',
    prompt: 'برای کدام پروژه، دیتابیس رابطه‌ای (SQL) انتخاب منطقی‌تر و استانداردتر است؟',
    options: [
      'سیستم حسابداری، انبارداری و فروشگاه با سفارش‌ها و فاکتورهای مرتبط به هم',
      'ذخیره موقت لاگ‌های بدون ساختار میلیون‌ها سنسور IoT',
      'کش کردن سریع یک رشته ساده برای ۵ ثانیه',
      'ذخیره فایل‌های ویدیویی ۴ گیگابایتی'
    ],
    correctIndex: 0,
    explanation: 'هرجا داده‌ها روابط واضح و پیچیده دارند (کاربر ↔ سفارش ↔ محصول ↔ فاکتور)، SQL می‌درخشد.'
  },

  // ===================== جلسه ۲: MySQL vs MongoDB (6–10) =====================
  {
    id: 6,
    lessonId: 2,
    type: 'quiz',
    title: 'معادل Table در MongoDB',
    prompt: 'مفهوم `Table` (جدول) در MySQL دقیقاً معادل کدام مفهوم در MongoDB است؟',
    options: [
      'Document',
      'Collection',
      'Field',
      'Cluster'
    ],
    correctIndex: 1,
    explanation: 'در MySQL داریم: Database → Table → Row → Column. در MongoDB داریم: Database → Collection → Document → Field.'
  },
  {
    id: 7,
    lessonId: 2,
    type: 'quiz',
    title: 'معادل Row در MongoDB',
    prompt: 'یک سطر (`Row` یا رکورد) در جدول MySQL معادل چیست در MongoDB؟',
    options: [
      'Collection',
      'Schema',
      'Document (سند JSON/BSON)',
      'Index'
    ],
    correctIndex: 2,
    explanation: 'هر رکورد در MySQL یک Row در جدول است، در حالی که در MongoDB یک Document با فرمت شبیه JSON (BSON) است.'
  },
  {
    id: 8,
    lessonId: 2,
    type: 'quiz',
    title: 'معادل Column در MongoDB',
    prompt: 'ستون (`Column`) در MySQL معادل کدام بخش در MongoDB است؟',
    options: [
      'Field (فیلد)',
      'Collection',
      'Database',
      'Table'
    ],
    correctIndex: 0,
    explanation: 'هر کلید داخل یک Document در MongoDB یک Field نام دارد که نقش Column در MySQL را بازی می‌کند.'
  },
  {
    id: 9,
    lessonId: 2,
    type: 'quiz',
    title: 'کلید اصلی در MySQL و MongoDB',
    prompt: 'درباره شناسه یکتا (Primary Key) در MySQL و MongoDB کدام گزینه صحیح است؟',
    options: [
      'MongoDB به صورت خودکار فیلد `_id` (ObjectId) می‌سازد، اما در MySQL خودمان معمولاً ستون `id` با `PRIMARY KEY` تعریف می‌کنیم',
      'MySQL هیچ کلید اصلی ندارد',
      'MongoDB اجازه ذخیره هیچ ID ندارد',
      'در هر دو باید حتماً اسم کلید اصلی `_mongo_id` باشد'
    ],
    correctIndex: 0,
    explanation: 'در MySQL خودت ستون کلید اصلی (مثلاً `id INT PRIMARY KEY AUTO_INCREMENT`) را طراحی می‌کنی.'
  },
  {
    id: 10,
    lessonId: 2,
    type: 'quiz',
    title: 'مدیریت روابط بین داده‌ها',
    prompt: 'تفاوت اصلی MySQL و MongoDB در متصل کردن داده‌های دو بخش مختلف (مثلاً کاربر و سفارش‌ها) چیست؟',
    options: [
      'MySQL از `Foreign Key` و `JOIN` استاندارد و بهینه استفاده می‌کند؛ MongoDB بیشتر روی تو در تو کردن (Embedding) یا `$lookup` تکیه دارد',
      'MySQL نمی‌تواند دو جدول را به هم وصل کند',
      'MongoDB فقط با دستور SQL `INNER JOIN` کار می‌کند',
      'هیچ‌کدام نمی‌توانند کاربر و سفارش را مرتبط کنند'
    ],
    correctIndex: 0,
    explanation: 'قدرت اصلی MySQL در مدیریت تمیز روابط بین جدول‌ها بدون تکرار اضافه داده است.'
  },

  // ===================== جلسه ۳: نصب و راه‌اندازی MySQL CLI (11–15) =====================
  {
    id: 11,
    lessonId: 3,
    type: 'quiz',
    title: 'ورود به MySQL از ترمینال',
    prompt: 'برای لاگین به خط فرمان MySQL با کاربر `root` و وارد کردن رمز عبور، کدام دستور استاندارد است؟',
    options: [
      'mysql -u root -p',
      'mysql --login root',
      'start mysql root',
      'sql connect root'
    ],
    correctIndex: 0,
    explanation: 'فلگ `-u` برای نام کاربری (`root`) و `-p` برای درخواست رمز عبور به شکل امن است.'
  },
  {
    id: 12,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'نمایش لیست تمام دیتابیس‌ها',
    prompt: 'دستور MySQL برای دیدن لیست تمام دیتابیس‌های موجود روی سرور را بنویس.',
    hint: 'از SHOW DATABASES; استفاده کن (حواست به جمع بودن DATABASES باشد).',
    solution: 'SHOW DATABASES;',
    acceptedPatterns: [/^SHOW\s+DATABASES$/i],
    blocks: ['SHOW', 'DATABASES', ';'],
    distractors: ['SELECT', 'DATABASE', 'TABLES'],
    explanation: 'دستور `SHOW DATABASES;` کل دیتابیس‌های سرور MySQL را لیست می‌کند.'
  },
  {
    id: 13,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'انتخاب دیتابیس فعال (USE)',
    prompt: 'دیتابیس `shop_db` را به عنوان دیتابیس فعال انتخاب کن تا کوئری‌های بعدی روی آن اجرا شوند.',
    hint: 'دستور بسیار ساده است: USE shop_db;',
    solution: 'USE shop_db;',
    acceptedPatterns: [/^USE\s+`?shop_db`?$/i],
    blocks: ['USE', 'shop_db', ';'],
    distractors: ['OPEN', 'SELECT', 'DATABASE'],
    explanation: 'قبل از ساخت جدول یا اجرای کوئری روی جدول‌ها باید با `USE db_name;` وارد آن دیتابیس شوی.'
  },
  {
    id: 14,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'نمایش لیست جدول‌های دیتابیس',
    prompt: 'دستور نمایش لیست تمام جدول‌های داخل دیتابیس انتخاب‌شده را بنویس.',
    hint: 'دقیقاً مشابه SHOW DATABASES، فقط با کلمه TABLES!',
    solution: 'SHOW TABLES;',
    acceptedPatterns: [/^SHOW\s+TABLES$/i],
    blocks: ['SHOW', 'TABLES', ';'],
    distractors: ['LIST', 'TABLE', 'DATABASES'],
    explanation: 'دستور `SHOW TABLES;` همه جدول‌های دیتابیس فعال را نشان می‌دهد.'
  },
  {
    id: 15,
    lessonId: 3,
    type: 'mysql-syntax',
    title: 'مشاهده ساختار ستون‌های جدول (DESCRIBE)',
    prompt: 'ساختار و ستون‌های جدول `users` را در MySQL نمایش بده (`DESCRIBE` یا `DESC`).',
    hint: 'هر دو دستور DESCRIBE users; و DESC users; در MySQL کاملاً معتبرند!',
    solution: 'DESCRIBE users;',
    acceptedPatterns: [/^(DESCRIBE|DESC)\s+`?users`?$/i, /^SHOW\s+COLUMNS\s+FROM\s+`?users`?$/i],
    blocks: ['DESCRIBE', 'users', ';'],
    distractors: ['SHOW', 'SELECT', 'TABLE'],
    explanation: 'با `DESCRIBE users;` (یا خلاصه‌اش `DESC users;`) نام ستون‌ها، نوع داده، NULL و کلیدهای جدول را می‌بینی.'
  },

  // ===================== جلسه ۴: ایجاد DB و Table (16–24) =====================
  {
    id: 16,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'ساخت دیتابیس جدید',
    prompt: 'دیتابیسی با نام `shop_db` بساز.',
    hint: 'ساختار: CREATE DATABASE shop_db;',
    solution: 'CREATE DATABASE shop_db;',
    acceptedPatterns: [/^CREATE\s+(DATABASE|SCHEMA)\s+(IF\s+NOT\s+EXISTS\s+)?`?shop_db`?$/i],
    blocks: ['CREATE DATABASE', 'shop_db', ';'],
    distractors: ['CREATE TABLE', 'NEW DATABASE', 'USE'],
    explanation: 'دستور `CREATE DATABASE name;` یک دیتابیس جدید در MySQL ایجاد می‌کند.'
  },
  {
    id: 17,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'ساخت امن دیتابیس با IF NOT EXISTS',
    prompt: 'دیتابیس `blog_db` را طوری بساز که اگر از قبل وجود داشت، MySQL خطا ندهد.',
    hint: 'بین CREATE DATABASE و نام دیتابیس عبارت IF NOT EXISTS قرار می‌گیرد.',
    solution: 'CREATE DATABASE IF NOT EXISTS blog_db;',
    acceptedPatterns: [/^CREATE\s+(DATABASE|SCHEMA)\s+IF\s+NOT\s+EXISTS\s+`?blog_db`?$/i],
    mismatchHint: 'حتماً عبارت IF NOT EXISTS را قبل از نام blog_db بنویس.',
    blocks: ['CREATE DATABASE', 'IF NOT EXISTS', 'blog_db', ';'],
    distractors: ['IF EXISTS', 'DROP DATABASE', 'CREATE TABLE'],
    explanation: 'اضافه کردن `IF NOT EXISTS` باعث می‌شود اجرای مجدد اسکریپت ساخت دیتابیس خطا ندهد.'
  },
  {
    id: 18,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'ساخت اولین جدول ساده (CREATE TABLE)',
    prompt: 'جدولی به نام `categories` بساز با دو ستون: `id` از نوع `INT` و `title` از نوع `VARCHAR(100)`.',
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
    id: 19,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'جدول با PRIMARY KEY و NOT NULL',
    prompt: 'جدول `users` را با ستون‌های `id` (`INT PRIMARY KEY`)، `name` (`VARCHAR(100) NOT NULL`) و `email` (`VARCHAR(150) NOT NULL`) بساز.',
    hint: 'CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL);',
    solution: 'CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL);',
    expectTable: 'users',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'name', types: ['VARCHAR(100)', 'TEXT'], notnull: true },
      { name: 'email', types: ['VARCHAR(150)', 'TEXT'], notnull: true }
    ],
    blocks: ['CREATE TABLE', 'users', '(', 'id INT PRIMARY KEY', ',', 'name VARCHAR(100) NOT NULL', ',', 'email VARCHAR(150) NOT NULL', ')', ';'],
    distractors: ['NULL', 'DROP TABLE', 'VARCHAR(50)']
  },
  {
    id: 20,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'ساخت جدول محصولات با DECIMAL',
    prompt: 'جدول `products` را با ستون‌های `id` (`INT PRIMARY KEY`)، `name` (`VARCHAR(120) NOT NULL`) و `price` (`DECIMAL(10, 2) NOT NULL`) بساز.',
    hint: 'دقت کن بین DECIMAL و پرانتزش فاصله نباشد: DECIMAL(10, 2)',
    solution: 'CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(120) NOT NULL, price DECIMAL(10, 2) NOT NULL);',
    expectTable: 'products',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'name', types: ['VARCHAR(120)', 'TEXT'], notnull: true },
      { name: 'price', types: ['DECIMAL(10,2)', 'DECIMAL(10, 2)', 'REAL'], notnull: true }
    ],
    blocks: ['CREATE TABLE', 'products', '(', 'id INT PRIMARY KEY', ',', 'name VARCHAR(120) NOT NULL', ',', 'price DECIMAL(10, 2) NOT NULL', ')', ';'],
    distractors: ['FLOAT', 'CREATE DATABASE', 'categories']
  },
  {
    id: 21,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'ساخت امن جدول با IF NOT EXISTS',
    prompt: 'جدول `tags` را به صورت امن (`IF NOT EXISTS`) با ستون‌های `id` (`INT PRIMARY KEY`) و `name` (`VARCHAR(50) NOT NULL`) بساز.',
    hint: 'CREATE TABLE IF NOT EXISTS tags (...);',
    setupSql: 'CREATE TABLE tags (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL);',
    currentSchema: 'جدول tags از قبل در دیتابیس وجود دارد! اگر بدون IF NOT EXISTS بسازی خطا می‌گیری.',
    solution: 'CREATE TABLE IF NOT EXISTS tags (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL);',
    expectTable: 'tags',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'name', types: ['VARCHAR(50)', 'TEXT'], notnull: true }
    ],
    requiredPattern: /if\s+not\s+exists/i,
    patternHint: 'حتماً از IF NOT EXISTS استفاده کن تا روی جدول موجود خطا ندهد.',
    blocks: ['CREATE TABLE', 'IF NOT EXISTS', 'tags', '(', 'id INT PRIMARY KEY', ',', 'name VARCHAR(50) NOT NULL', ')', ';'],
    distractors: ['IF EXISTS', 'DROP TABLE', 'TEXT']
  },
  {
    id: 22,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'جدول با قید UNIQUE و DEFAULT',
    prompt: 'جدول `students` را با ستون‌های `id` (`INT PRIMARY KEY`)، `national_code` (`CHAR(10) UNIQUE NOT NULL`) و `is_active` (`BOOLEAN DEFAULT 1`) بساز.',
    hint: 'CREATE TABLE students (id INT PRIMARY KEY, national_code CHAR(10) UNIQUE NOT NULL, is_active BOOLEAN DEFAULT 1);',
    solution: 'CREATE TABLE students (id INT PRIMARY KEY, national_code CHAR(10) UNIQUE NOT NULL, is_active BOOLEAN DEFAULT 1);',
    expectTable: 'students',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'national_code', types: ['CHAR(10)', 'VARCHAR(10)', 'TEXT'], notnull: true },
      { name: 'is_active', types: ['BOOLEAN', 'TINYINT(1)', 'INT'], defaultVal: '1' }
    ],
    expectUniqueColumn: 'national_code',
    blocks: ['CREATE TABLE', 'students', '(', 'id INT PRIMARY KEY', ',', 'national_code CHAR(10) UNIQUE NOT NULL', ',', 'is_active BOOLEAN DEFAULT 1', ')', ';'],
    distractors: ['DEFAULT 0', 'FLOAT', 'DROP TABLE']
  },
  {
    id: 23,
    lessonId: 4,
    type: 'mysql-syntax',
    title: 'ساخت جدول با AUTO_INCREMENT در MySQL',
    prompt: 'در MySQL جدول `posts` را بساز که `id` آن `INT PRIMARY KEY AUTO_INCREMENT` و `title` آن `VARCHAR(150) NOT NULL` باشد.',
    hint: 'CREATE TABLE posts (id INT PRIMARY KEY AUTO_INCREMENT, title VARCHAR(150) NOT NULL);',
    solution: 'CREATE TABLE posts (id INT PRIMARY KEY AUTO_INCREMENT, title VARCHAR(150) NOT NULL);',
    acceptedPatterns: [
      /^CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?`?posts`?\s*\(\s*`?id`?\s+(INT|INTEGER|BIGINT)(\s+UNSIGNED)?\s+((PRIMARY\s+KEY\s+AUTO_INCREMENT)|(AUTO_INCREMENT\s+PRIMARY\s+KEY))\s*,\s*`?title`?\s+VARCHAR\(150\)\s+NOT\s+NULL\s*\)$/i
    ],
    mismatchHint: 'دقت کن که id دارای PRIMARY KEY و AUTO_INCREMENT باشد و title از نوع VARCHAR(150) NOT NULL باشد.',
    blocks: ['CREATE TABLE', 'posts', '(', 'id INT', 'PRIMARY KEY', 'AUTO_INCREMENT', ',', 'title VARCHAR(150) NOT NULL', ')', ';'],
    distractors: ['AUTOINCREMENT', 'TEXT', 'DROP TABLE'],
    explanation: 'در MySQL کلیدواژه شمارنده خودکار `AUTO_INCREMENT` (با آندرلاین) است.'
  },
  {
    id: 24,
    lessonId: 4,
    type: 'sql-ddl',
    title: 'ساخت جدول سفارش‌ها (۴ ستون)',
    prompt: "جدول `orders` را با ستون‌های `id` (`INT PRIMARY KEY`)، `user_id` (`INT NOT NULL`)، `total_price` (`BIGINT NOT NULL`) و `status` (`VARCHAR(20) DEFAULT 'pending'`) بساز.",
    hint: "مقدار پیش‌فرض رشته‌ای داخل کوتیشن تکی قرار می‌گیرد: DEFAULT 'pending'",
    solution: "CREATE TABLE orders (id INT PRIMARY KEY, user_id INT NOT NULL, total_price BIGINT NOT NULL, status VARCHAR(20) DEFAULT 'pending');",
    expectTable: 'orders',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'user_id', types: ['INT', 'INTEGER'], notnull: true },
      { name: 'total_price', types: ['BIGINT', 'INT', 'INTEGER'], notnull: true },
      { name: 'status', types: ['VARCHAR(20)', 'TEXT'], defaultVal: 'pending' }
    ],
    blocks: ['CREATE TABLE', 'orders', '(', 'id INT PRIMARY KEY', ',', 'user_id INT NOT NULL', ',', 'total_price BIGINT NOT NULL', ',', "status VARCHAR(20) DEFAULT 'pending'", ')', ';'],
    distractors: ["DEFAULT 'paid'", 'VARCHAR(200)', 'ALTER TABLE']
  },

  // ===================== جلسه ۵: حذف DB و Table (25–30) =====================
  {
    id: 25,
    lessonId: 5,
    type: 'mysql-syntax',
    title: 'حذف دیتابیس (DROP DATABASE)',
    prompt: 'دیتابیس `old_shop` را به طور کامل حذف کن.',
    hint: 'ساختار: DROP DATABASE old_shop;',
    solution: 'DROP DATABASE old_shop;',
    acceptedPatterns: [/^DROP\s+(DATABASE|SCHEMA)\s+(IF\s+EXISTS\s+)?`?old_shop`?$/i],
    blocks: ['DROP DATABASE', 'old_shop', ';'],
    distractors: ['DELETE DATABASE', 'DROP TABLE', 'REMOVE'],
    explanation: 'دستور `DROP DATABASE` کل دیتابیس و تمام جدول‌های داخلش را غیرقابل‌برگشت پاک می‌کند.'
  },
  {
    id: 26,
    lessonId: 5,
    type: 'mysql-syntax',
    title: 'حذف امن دیتابیس با IF EXISTS',
    prompt: 'دیتابیس `temp_db` را با `IF EXISTS` حذف کن تا اگر وجود نداشت خطا ندهد.',
    hint: 'DROP DATABASE IF EXISTS temp_db;',
    solution: 'DROP DATABASE IF EXISTS temp_db;',
    acceptedPatterns: [/^DROP\s+(DATABASE|SCHEMA)\s+IF\s+EXISTS\s+`?temp_db`?$/i],
    mismatchHint: 'حتماً عبارت IF EXISTS را قبل از temp_db بنویس.',
    blocks: ['DROP DATABASE', 'IF EXISTS', 'temp_db', ';'],
    distractors: ['IF NOT EXISTS', 'DROP TABLE', 'DELETE'],
    explanation: 'همیشه در اسکریپت‌ها از `DROP DATABASE IF EXISTS` استفاده کن تا در نبود دیتابیس کرش نکند.'
  },
  {
    id: 27,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'حذف جدول (DROP TABLE)',
    prompt: 'جدول `temp_logs` را از دیتابیس حذف کن.',
    hint: 'DROP TABLE temp_logs;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY); CREATE TABLE temp_logs (id INT PRIMARY KEY, msg TEXT);',
    currentSchema: 'جدول‌های موجود: users , temp_logs',
    solution: 'DROP TABLE temp_logs;',
    expectTableAbsent: 'temp_logs',
    blocks: ['DROP TABLE', 'temp_logs', ';'],
    distractors: ['DELETE FROM', 'DROP DATABASE', 'users']
  },
  {
    id: 28,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'حذف امن جدول با IF EXISTS',
    prompt: 'جدول `cache_items` را به روش امن (با `IF EXISTS`) حذف کن.',
    hint: 'DROP TABLE IF EXISTS cache_items;',
    setupSql: 'CREATE TABLE products (id INT PRIMARY KEY); CREATE TABLE cache_items (k TEXT, v TEXT);',
    currentSchema: 'جدول‌های موجود: products , cache_items',
    solution: 'DROP TABLE IF EXISTS cache_items;',
    expectTableAbsent: 'cache_items',
    requiredPattern: /drop\s+table\s+if\s+exists/i,
    patternHint: 'جدول حذف شد ولی برای تمرین این درس حتماً از IF EXISTS استفاده کن.',
    blocks: ['DROP TABLE', 'IF EXISTS', 'cache_items', ';'],
    distractors: ['IF NOT EXISTS', 'products', 'ALTER TABLE']
  },
  {
    id: 29,
    lessonId: 5,
    type: 'sql-ddl',
    title: 'حذف جدول ناموجود بدون خطا!',
    prompt: 'جدول `ghost_table` اصلاً در دیتابیس وجود ندارد! دستوری بنویس که سعی کند آن را حذف کند اما هیچ خطایی ندهد.',
    hint: 'اگر فقط DROP TABLE ghost_table بزنی خطا می‌گیری؛ باید DROP TABLE IF EXISTS ghost_table; بنویسی!',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY);',
    currentSchema: 'جدول‌های موجود: users (جدول ghost_table وجود ندارد!)',
    solution: 'DROP TABLE IF EXISTS ghost_table;',
    expectTableAbsent: 'ghost_table',
    requiredPattern: /drop\s+table\s+if\s+exists/i,
    blocks: ['DROP TABLE', 'IF EXISTS', 'ghost_table', ';'],
    distractors: ['IF NOT EXISTS', 'DELETE TABLE', 'users']
  },
  {
    id: 30,
    lessonId: 5,
    type: 'quiz',
    title: 'تفاوت خطرناک DROP و حذف دیتا',
    prompt: 'وقتی دستور `DROP TABLE users;` را اجرا می‌کنیم چه اتفاقی می‌افتد؟',
    options: [
      'فقط سطرهای جدول پاک می‌شوند ولی خود جدول خالی باقی می‌ماند',
      'هم کل داده‌ها و هم خود ساختار جدول `users` به طور کامل از دیتابیس حذف می‌شوند',
      'فقط آخرین سطر جدول حذف می‌شود',
      'جدول به سطل زباله MySQL منتقل می‌شود و با Ctrl+Z برمی‌گردد'
    ],
    correctIndex: 1,
    explanation: '`DROP TABLE` ساختار و داده‌های جدول را کاملاً نابود می‌کند. قبل از اجرای آن روی سرور واقعی همیشه بکاپ داشته باش!'
  },

  // ===================== جلسه ۶: Charset و Collate (31–35) =====================
  {
    id: 31,
    lessonId: 6,
    type: 'quiz',
    title: 'تفاوت Charset و Collate',
    prompt: 'تفاوت دقیق بین `Charset` (Character Set) و `Collate` (Collation) در MySQL چیست؟',
    options: [
      'Charset مجموعه کاراکترها و نحوه رمزگذاری آن‌هاست؛ Collate قوانین مقایسه و مرتب‌سازی (Sorting) آن‌هاست',
      'Charset برای اعداد است و Collate برای تاریخ',
      'هر دو دقیقاً یک معنی دارند و هیچ تفاوتی ندارند',
      'Collate فقط رنگ فونت را در ترمینال تغییر می‌دهد'
    ],
    correctIndex: 0,
    explanation: 'Charset مشخص می‌کند چه کاراکترهایی (مثل حروف فارسی و ایموجی) قابل ذخیره‌اند و Collate مشخص می‌کند چطور با هم مقایسه و مرتب شوند.'
  },
  {
    id: 32,
    lessonId: 6,
    type: 'quiz',
    title: 'چرا utf8mb4 نه utf8؟',
    prompt: 'در MySQL چرا برای پروژه‌های فارسی و مدرن همیشه باید `utf8mb4` انتخاب کنیم نه `utf8` قدیمی؟',
    options: [
      'چون `utf8` قدیمی در MySQL فقط ۳ بایتی (utf8mb3) است و ایموجی‌ها و برخی کاراکترها را خراب می‌کند، اما `utf8mb4` کامل و ۴ بایتی است',
      'چون `utf8` حروف انگلیسی را پشتیبانی نمی‌کند',
      'چون `utf8mb4` فقط برای اعداد کار می‌کند',
      'چون `utf8mb4` رمزنگاری پسورد است'
    ],
    correctIndex: 0,
    explanation: 'همیشه در MySQL از `utf8mb4` استفاده کن تا هم فارسی، هم عربی و هم تمام ایموجی‌ها بدون تبدیل به `????` ذخیره شوند.'
  },
  {
    id: 33,
    lessonId: 6,
    type: 'quiz',
    title: 'معنی پسوند _ci در Collation',
    prompt: 'در نام Collation مانند `utf8mb4_unicode_ci`، پسوند `_ci` مخفف چیست؟',
    options: [
      'Case-Insensitive (عدم حساسیت به حروف بزرگ و کوچک؛ یعنی Ali و ali برابرند)',
      'Case-Important (حساس به حروف بزرگ و کوچک)',
      'Code-Index',
      'Character-Integer'
    ],
    correctIndex: 0,
    explanation: 'پسوند `_ci` یعنی Case-Insensitive، پسوند `_cs` یعنی Case-Sensitive و `_bin` مقایسه دقیق باینری انجام می‌دهد.'
  },
  {
    id: 34,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'ساخت دیتابیس با Charset و Collate فارسی',
    prompt: 'دیتابیس `persian_shop` را با `CHARACTER SET utf8mb4` و `COLLATE utf8mb4_unicode_ci` بساز.',
    hint: 'CREATE DATABASE persian_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    solution: 'CREATE DATABASE persian_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    acceptedPatterns: [
      /^CREATE\s+(DATABASE|SCHEMA)\s+(IF\s+NOT\s+EXISTS\s+)?`?persian_shop`?\s+(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4\s+(DEFAULT\s+)?COLLATE\s*=?\s*utf8mb4_unicode_ci$/i
    ],
    mismatchHint: 'دقت کن از CHARACTER SET utf8mb4 و COLLATE utf8mb4_unicode_ci استفاده کرده باشی.',
    blocks: ['CREATE DATABASE', 'persian_shop', 'CHARACTER SET', 'utf8mb4', 'COLLATE', 'utf8mb4_unicode_ci', ';'],
    distractors: ['latin1', 'utf8', 'ALTER DATABASE'],
    explanation: 'این بهترین و استانداردترین دستور برای شروع هر دیتابیس فارسی در MySQL است!'
  },
  {
    id: 35,
    lessonId: 6,
    type: 'mysql-syntax',
    title: 'تغییر Charset دیتابیس موجود (ALTER DATABASE)',
    prompt: 'تنظیمات دیتابیس موجود `shop_db` را به `CHARACTER SET utf8mb4` و `COLLATE utf8mb4_unicode_ci` تغییر بده.',
    hint: 'به جای CREATE DATABASE از ALTER DATABASE استفاده کن!',
    solution: 'ALTER DATABASE shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    acceptedPatterns: [
      /^ALTER\s+(DATABASE|SCHEMA)\s+`?shop_db`?\s+(DEFAULT\s+)?(CHARACTER\s+SET|CHARSET)\s*=?\s*utf8mb4\s+(DEFAULT\s+)?COLLATE\s*=?\s*utf8mb4_unicode_ci$/i
    ],
    blocks: ['ALTER DATABASE', 'shop_db', 'CHARACTER SET', 'utf8mb4', 'COLLATE', 'utf8mb4_unicode_ci', ';'],
    distractors: ['CREATE DATABASE', 'ALTER TABLE', 'latin1'],
    explanation: 'با `ALTER DATABASE` می‌توانی تنظیمات پیش‌فرض Charset و Collate یک دیتابیس از قبل ساخته‌شده را اصلاح کنی.'
  },

  // ===================== جلسه ۷: DataTypeهای MySQL (36–42) =====================
  {
    id: 36,
    lessonId: 7,
    type: 'quiz',
    title: 'بهینه‌ترین نوع عددی برای سن (age)',
    prompt: 'برای ذخیره سن کاربر (عددی بین ۰ تا ۱۲۰) کدام نوع داده در MySQL کمترین حافظه (فقط ۱ بایت) را مصرف می‌کند؟',
    options: [
      'BIGINT',
      'TINYINT UNSIGNED',
      'VARCHAR(100)',
      'DOUBLE'
    ],
    correctIndex: 1,
    explanation: '`TINYINT UNSIGNED` فقط ۱ بایت فضا می‌گیرد و اعداد ۰ تا ۲۵۵ را پوشش می‌دهد؛ برای سن عالی و بهینه است.'
  },
  {
    id: 37,
    lessonId: 7,
    type: 'quiz',
    title: 'ذخیره دقیق پول و قیمت اعشاری',
    prompt: 'چرا برای قیمت اعشاری (مثلاً `49.99` دلار) به جای `FLOAT` از `DECIMAL(10, 2)` استفاده می‌کنیم؟',
    options: [
      'چون `FLOAT` تقریبی است و ممکن است خطای گرد کردن مالی ایجاد کند، اما `DECIMAL` دقیق ذخیره می‌شود',
      'چون `FLOAT` فقط برای متن است',
      'چون `DECIMAL` نمی‌تواند اعشار نگه دارد',
      'چون `FLOAT` در MySQL حذف شده است'
    ],
    correctIndex: 0,
    explanation: 'در `DECIMAL(10, 2)` حداکثر ۱۰ رقم کل و دقیقاً ۲ رقم بعد از اعشار بدون هیچ خطای ممیز شناور ذخیره می‌شود.'
  },
  {
    id: 38,
    lessonId: 7,
    type: 'quiz',
    title: 'تفاوت CHAR و VARCHAR',
    prompt: 'کدام مثال کاربرد دقیق `CHAR(10)` در برابر `VARCHAR(100)` را درست نشان می‌دهد؟',
    options: [
      '`CHAR(10)` برای داده‌های طول ثابت مثل کد ملی یا کد پستی ۱۰ رقمی؛ `VARCHAR(100)` برای داده‌های طول متغیر مثل نام و ایمیل',
      '`VARCHAR` طول ثابت دارد و `CHAR` طول متغیر',
      '`CHAR(10)` می‌تواند ۵۰۰ کاراکتر ذخیره کند',
      'هیچ فرقی در نحوه مصرف فضا ندارند'
    ],
    correctIndex: 0,
    explanation: '`CHAR(n)` همیشه فضای ثابت n کاراکتر می‌گیرد (سریع برای طول ثابت)، ولی `VARCHAR(n)` به اندازه واقعی متن فضا مصرف می‌کند.'
  },
  {
    id: 39,
    lessonId: 7,
    type: 'quiz',
    title: 'انتخاب بین VARCHAR و TEXT',
    prompt: 'برای ذخیره متن کامل یک مقاله وبلاگی طولانی (چند هزار کلمه) کدام نوع داده مناسب‌تر است؟',
    options: [
      'CHAR(50)',
      'TINYINT',
      'TEXT (یا MEDIUMTEXT / LONGTEXT)',
      'BOOLEAN'
    ],
    correctIndex: 2,
    explanation: 'برای متن‌های کوتاه مثل نام، تیتر یا ایمیل از `VARCHAR` و برای متن‌های بلند مثل توضیحات کامل یا بدنه مقاله از `TEXT` استفاده می‌کنیم.'
  },
  {
    id: 40,
    lessonId: 7,
    type: 'quiz',
    title: 'کاربرد تایپ ENUM در MySQL',
    prompt: 'اگر ستون `status` سفارش فقط بتواند یکی از سه مقدار `pending`، `paid` یا `cancelled` را بگیرد، کدام DataType دقیقاً برای همین ساخته شده؟',
    options: [
      "ENUM('pending', 'paid', 'cancelled')",
      'INT',
      'BLOB',
      'DATETIME'
    ],
    correctIndex: 0,
    explanation: 'تایپ `ENUM` فقط اجازه ذخیره یک مقدار از لیست از پیش تعریف‌شده را می‌دهد و جلوی ورود مقادیر اشتباه را می‌گیرد.'
  },
  {
    id: 41,
    lessonId: 7,
    type: 'quiz',
    title: 'انواع داده تاریخ و زمان',
    prompt: 'برای ذخیره تاریخ تولد کاربر (فقط سال-ماه-روز مثل `1998-05-14` بدون ساعت) کدام نوع داده بهترین است؟',
    options: [
      'TIME',
      'DATE',
      'YEAR',
      'BIGINT'
    ],
    correctIndex: 1,
    explanation: '`DATE` فقط تاریخ (`YYYY-MM-DD`)، `TIME` فقط ساعت و `DATETIME` یا `TIMESTAMP` هر دو تاریخ و ساعت را نگه می‌دارند.'
  },
  {
    id: 42,
    lessonId: 7,
    type: 'sql-ddl',
    title: 'تمرین عملی ترکیب DataTypeها در یک جدول',
    prompt: 'جدول `employees` را با این ستون‌ها بساز: `id` (`INT PRIMARY KEY`)، `full_name` (`VARCHAR(100) NOT NULL`)، `age` (`TINYINT`)، `salary` (`DECIMAL(12, 2)`) و `is_active` (`BOOLEAN DEFAULT 1`).',
    hint: 'تمام ۵ ستون را با کاما از هم جدا کن و دقت کن full_name دارای NOT NULL و is_active دارای DEFAULT 1 باشد.',
    solution: 'CREATE TABLE employees (id INT PRIMARY KEY, full_name VARCHAR(100) NOT NULL, age TINYINT, salary DECIMAL(12, 2), is_active BOOLEAN DEFAULT 1);',
    expectTable: 'employees',
    expectColumns: [
      { name: 'id', types: ['INT', 'INTEGER'], pk: true },
      { name: 'full_name', types: ['VARCHAR(100)', 'TEXT'], notnull: true },
      { name: 'age', types: ['TINYINT', 'INT', 'INTEGER'] },
      { name: 'salary', types: ['DECIMAL(12,2)', 'DECIMAL(12, 2)', 'REAL'] },
      { name: 'is_active', types: ['BOOLEAN', 'TINYINT(1)', 'INT'], defaultVal: '1' }
    ],
    blocks: ['CREATE TABLE', 'employees', '(', 'id INT PRIMARY KEY', ',', 'full_name VARCHAR(100) NOT NULL', ',', 'age TINYINT', ',', 'salary DECIMAL(12, 2)', ',', 'is_active BOOLEAN DEFAULT 1', ')', ';'],
    distractors: ['FLOAT', 'CHAR(5)', 'DROP TABLE']
  },

  // ===================== جلسه ۸: کوئری Alter Table (43–50) =====================
  {
    id: 43,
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
    distractors: ['CREATE COLUMN', 'DROP COLUMN', 'products']
  },
  {
    id: 44,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'اضافه کردن ستون با DEFAULT',
    prompt: 'ستون `is_verified` با نوع `BOOLEAN` و مقدار پیش‌فرض `DEFAULT 0` به جدول `users` اضافه کن.',
    hint: 'ALTER TABLE users ADD COLUMN is_verified BOOLEAN DEFAULT 0;',
    setupSql: 'CREATE TABLE users (id INT PRIMARY KEY, email VARCHAR(120) NOT NULL);',
    currentSchema: 'جدول فعلی users: id (INT PK), email (VARCHAR(120))',
    solution: 'ALTER TABLE users ADD COLUMN is_verified BOOLEAN DEFAULT 0;',
    expectTable: 'users',
    expectColumns: [
      { name: 'id', pk: true },
      { name: 'email' },
      { name: 'is_verified', types: ['BOOLEAN', 'TINYINT(1)', 'INT'], defaultVal: '0' }
    ],
    requiredPattern: /alter\s+table\s+users\s+add/i,
    blocks: ['ALTER TABLE', 'users', 'ADD COLUMN', 'is_verified', 'BOOLEAN', 'DEFAULT 0', ';'],
    distractors: ['DEFAULT 1', 'DROP COLUMN', 'VARCHAR(10)']
  },
  {
    id: 45,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'حذف ستون از جدول (DROP COLUMN)',
    prompt: 'ستون قدیمی و اضافی `fax` را از جدول `users` حذف کن.',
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
    id: 46,
    lessonId: 8,
    type: 'sql-ddl',
    title: 'تغییر نام ستون (RENAME COLUMN)',
    prompt: 'نام ستون `uname` در جدول `users` را به `username` تغییر بده.',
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
    title: 'تغییر نام کل جدول (RENAME TO)',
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
    prompt: 'در MySQL نوع داده ستون `bio` در جدول `users` را به `TEXT NOT NULL` تغییر بده (با `MODIFY COLUMN`).',
    hint: 'ALTER TABLE users MODIFY COLUMN bio TEXT NOT NULL;',
    currentSchema: 'جدول فعلی users: id (INT PK), bio (VARCHAR(50))',
    solution: 'ALTER TABLE users MODIFY COLUMN bio TEXT NOT NULL;',
    acceptedPatterns: [
      /^ALTER\s+TABLE\s+`?users`?\s+MODIFY\s+(COLUMN\s+)?`?bio`?\s+TEXT\s+NOT\s+NULL$/i
    ],
    blocks: ['ALTER TABLE', 'users', 'MODIFY COLUMN', 'bio', 'TEXT', 'NOT NULL', ';'],
    distractors: ['ADD COLUMN', 'DROP COLUMN', 'VARCHAR(50)'],
    explanation: 'در MySQL وقتی فقط می‌خواهی نوع داده یا قیدهای یک ستون را عوض کنی (بدون تغییر نامش)، از `MODIFY COLUMN` استفاده می‌کنی.'
  },
  {
    id: 49,
    lessonId: 8,
    type: 'mysql-syntax',
    title: 'تغییر هم‌زمان نام و نوع ستون (CHANGE COLUMN)',
    prompt: 'در MySQL با `CHANGE COLUMN`، ستون `cost` در جدول `products` را هم به `price` تغییر نام بده و هم نوعش را به `BIGINT NOT NULL` عوض کن.',
    hint: 'ساختار CHANGE COLUMN: ALTER TABLE table CHANGE COLUMN old_name new_name NEW_TYPE;',
    currentSchema: 'جدول فعلی products: id (INT PK), cost (INT)',
    solution: 'ALTER TABLE products CHANGE COLUMN cost price BIGINT NOT NULL;',
    acceptedPatterns: [
      /^ALTER\s+TABLE\s+`?products`?\s+CHANGE\s+(COLUMN\s+)?`?cost`?\s+`?price`?\s+BIGINT\s+NOT\s+NULL$/i
    ],
    blocks: ['ALTER TABLE', 'products', 'CHANGE COLUMN', 'cost', 'price', 'BIGINT', 'NOT NULL', ';'],
    distractors: ['MODIFY COLUMN', 'RENAME COLUMN', 'INT'],
    explanation: 'تفاوت مهم در MySQL: `MODIFY` فقط نوع/قید را عوض می‌کند، ولی `CHANGE old_name new_name type` هم نام و هم نوع داده را هم‌زمان عوض می‌کند.'
  },
  {
    id: 50,
    lessonId: 8,
    type: 'mysql-syntax',
    title: 'تعیین جایگاه ستون جدید با AFTER در MySQL',
    prompt: 'در MySQL ستون `bio` از نوع `VARCHAR(255)` را به جدول `users` طوری اضافه کن که دقیقاً بعد از ستون `email` قرار بگیرد (`AFTER email`).',
    hint: 'ALTER TABLE users ADD COLUMN bio VARCHAR(255) AFTER email;',
    currentSchema: 'جدول فعلی users: id (INT PK), email (VARCHAR(120)), created_at (DATETIME)',
    solution: 'ALTER TABLE users ADD COLUMN bio VARCHAR(255) AFTER email;',
    acceptedPatterns: [
      /^ALTER\s+TABLE\s+`?users`?\s+ADD\s+(COLUMN\s+)?`?bio`?\s+VARCHAR\(255\)\s+AFTER\s+`?email`?$/i
    ],
    blocks: ['ALTER TABLE', 'users', 'ADD COLUMN', 'bio', 'VARCHAR(255)', 'AFTER', 'email', ';'],
    distractors: ['FIRST', 'BEFORE', 'MODIFY COLUMN'],
    explanation: 'در MySQL می‌توانی با `FIRST` ستون جدید را اول جدول و با `AFTER col_name` دقیقاً بعد از یک ستون مشخص اضافه کنی! تبریک — هر ۵۰ تمرین جلسات ۱ تا ۸ را کامل کردی! 🏆'
  }
];
