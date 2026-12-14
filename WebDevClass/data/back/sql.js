/* ==========================================================================
   SQL: lessons
   Based on the class notes (SQL lectures 30–32, SQL Server / T-SQL) and the
   free docs (Microsoft Learn T-SQL reference, W3Schools SQL), rewritten.
   Schema of a lesson: see data/_template.js
   ========================================================================== */
Course.subject({
  id: "sql",
  track: "back",
  title: { en: "SQL", ka: "SQL" },
  tagline: {
    en: "Tables, SELECT, filters, grouping, keys, JOINs: SQL Server (T-SQL).",
    ka: "ცხრილები, SELECT, ფილტრები, დაჯგუფება, გასაღებები, JOIN-ები: SQL Server (T-SQL)."
  },
  intro: {
    en: "SQL is the language of relational databases. Like in class, we use **SQL Server (T-SQL)** syntax and note where MySQL or PostgreSQL differ. Most examples use the same `products`, `customers` and `orders` tables, so you can run them one after another in SSMS.",
    ka: "SQL რელაციური მონაცემთა ბაზების ენაა. როგორც კლასში, ვიყენებთ **SQL Server-ის (T-SQL)** სინტაქსს და აღვნიშნავთ, სად განსხვავდება MySQL ან PostgreSQL. მაგალითების უმეტესობა ერთსა და იმავე `products`, `customers` და `orders` ცხრილებს იყენებს, ამიტომ SSMS-ში ერთმანეთის მიყოლებით შეგიძლია გაუშვა."
  },
  lessons: [

    /* ---------------------------------------------------- 1 */
    {
      id: "intro",
      title: { en: "What is SQL and a database", ka: "რა არის SQL და მონაცემთა ბაზა" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "database relational table row column SQL Server SSMS T-SQL comment case-insensitive",
      theory: {
        en: [
          "A **database** stores data in an organized way so it can be searched and changed quickly. A **relational** database keeps data in **tables**: each **column** is one property (name, price), each **row** is one record (one product).",
          "**SQL** (Structured Query Language) is the language we use to talk to the database: create tables, add, read, change and delete data. Different systems (SQL Server, MySQL, PostgreSQL, SQLite) share the same core SQL; each adds its own extras. SQL Server's dialect is called **T-SQL**.",
          "We write and run queries in **SSMS** (SQL Server Management Studio): select the query text and press F5 / Execute.",
          "Two things to remember from day one: SQL keywords are **case-insensitive** (`SELECT` = `select`), and a comment starts with `--` (or `/* … */` for several lines)."
        ],
        ka: [
          "**მონაცემთა ბაზა** მონაცემებს ორგანიზებულად ინახავს, რომ სწრაფად მოიძებნოს და შეიცვალოს. **რელაციური** ბაზა მონაცემებს **ცხრილებში** ინახავს: თითოეული **სვეტი** ერთი თვისებაა (სახელი, ფასი), თითოეული **სტრიქონი** — ერთი ჩანაწერი (ერთი პროდუქტი).",
          "**SQL** (Structured Query Language) ენაა, რომლითაც ბაზას ველაპარაკებით: ცხრილების შექმნა, მონაცემების დამატება, წაკითხვა, შეცვლა და წაშლა. სხვადასხვა სისტემა (SQL Server, MySQL, PostgreSQL, SQLite) ერთ ძირითად SQL-ს იზიარებს; თითოეული საკუთარ დამატებებს ამატებს. SQL Server-ის დიალექტს **T-SQL** ჰქვია.",
          "მოთხოვნებს **SSMS**-ში (SQL Server Management Studio) ვწერთ და ვუშვებთ: მონიშნე მოთხოვნის ტექსტი და დააჭირე F5 / Execute.",
          "პირველივე დღიდან დასამახსოვრებელი ორი რამ: SQL-ის საკვანძო სიტყვები **case-insensitive**-ია (`SELECT` = `select`), კომენტარი კი `--`-ით იწყება (ან `/* … */` რამდენიმე ხაზისთვის)."
        ]
      },
      code: {
        lang: "sql",
        src: `-- 1. create a database and switch to it
CREATE DATABASE ShopDb;
GO
USE ShopDb;

-- 2. a table: columns and their types
create table products (
    id int identity,
    productName varchar(150),
    category varchar(100),
    price decimal(10, 2),
    quantity int
);

/* 3. add a row and read everything back.
   Keywords can be written in any case. */
INSERT INTO products (productName, category, price, quantity)
VALUES ('iPhone 15', 'Phone', 899.99, 10);

select * from products;`
      },
      explain: [
        { l: "2-4", en: "Create a database, then make it the active one. `GO` ends a batch in SSMS.", ka: "ბაზის შექმნა და აქტიურად გახდომა. `GO` SSMS-ში batch-ს ასრულებს." },
        { l: "7-13", en: "A table: each line is a column with a name and a data type.", ka: "ცხრილი: თითოეული ხაზი სვეტია სახელითა და მონაცემის ტიპით." },
        { l: "15-16", en: "A multi-line comment.", ka: "მრავალხაზიანი კომენტარი." },
        { l: "17-18", en: "Add one row (record).", ka: "ერთი სტრიქონის (ჩანაწერის) დამატება." },
        { l: "20", en: "Read all columns of all rows.", ka: "ყველა სტრიქონის ყველა სვეტის წაკითხვა." }
      ],
      practice: [
        {
          task: { en: "In your own words: what are a table, a row and a column? Give a \"students\" example.", ka: "საკუთარი სიტყვებით: რა არის ცხრილი, სტრიქონი და სვეტი? მოიყვანე „students“-ის მაგალითი." },
          note: { en: "Table students; columns: id, firstName, age; a row: 1, 'Nino', 20.", ka: "ცხრილი students; სვეტები: id, firstName, age; სტრიქონი: 1, 'Nino', 20." }
        },
        {
          task: { en: "Create a database `SchoolDb` and switch to it.", ka: "შექმენი ბაზა `SchoolDb` და გადადი მასზე." },
          solution: { lang: "sql", src: `CREATE DATABASE SchoolDb;
GO
USE SchoolDb;` }
        },
        {
          task: { en: "Write a query with a one-line comment above it explaining what it does, and a multi-line comment with your name and date.", ka: "დაწერე მოთხოვნა, მის ზემოთ ერთხაზიანი კომენტარით, რომელიც ხსნის, რას აკეთებს, და მრავალხაზიანი კომენტარით შენი სახელითა და თარიღით." },
          solution: { lang: "sql", src: `/* Author: Nino
   Date: 14.12.2026 */
-- show every product
SELECT * FROM products;` }
        }
      ],
      tips: [
        { t: "do", en: "Write keywords in UPPERCASE and names in lowercase/camelCase: easier to read.", ka: "საკვანძო სიტყვები დიდი ასოებით დაწერე, სახელები პატარათი/camelCase-ით: უფრო ადვილად იკითხება." },
        { t: "dont", en: "Forgetting `USE ShopDb;` creates tables in the wrong database (often master).", ka: "`USE ShopDb;`-ის დავიწყება ცხრილებს არასწორ ბაზაში ქმნის (ხშირად master-ში)." },
        { t: "note", en: "In SSMS, F5 runs only the selected text if something is selected.", ka: "SSMS-ში F5 მხოლოდ მონიშნულ ტექსტს უშვებს, თუ რამე მონიშნულია." }
      ],
      quiz: [
        { q: { en: "In a table, one record is a…", ka: "ცხრილში ერთი ჩანაწერი არის…" }, a: [{ en: "row", ka: "სტრიქონი" }, { en: "column", ka: "სვეტი" }, { en: "database", ka: "ბაზა" }], c: 0, why: { en: "Columns are properties.", ka: "სვეტები თვისებებია." } },
        { q: { en: "How does a one-line comment start in SQL?", ka: "როგორ იწყება ერთხაზიანი კომენტარი SQL-ში?" }, a: ["--", "//", "#"], c: 0, why: { en: "Two dashes.", ka: "ორი ტირე." } },
        { q: { en: "Is `select` the same as `SELECT`?", ka: "`select` იგივეა, რაც `SELECT`?" }, a: [{ en: "Yes, keywords are case-insensitive", ka: "კი, საკვანძო სიტყვები case-insensitive-ია" }, { en: "No", ka: "არა" }], c: 0, why: { en: "Style only.", ka: "მხოლოდ სტილის საკითხია." } },
        { q: { en: "SQL Server's SQL dialect is called…", ka: "SQL Server-ის SQL დიალექტს ჰქვია…" }, a: ["T-SQL", "PL/SQL", "MySQL"], c: 0, why: { en: "Transact-SQL.", ka: "Transact-SQL." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_intro.asp" }, { t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/t-sql/language-reference" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "create-table",
      title: { en: "CREATE TABLE and data types", ka: "CREATE TABLE და მონაცემთა ტიპები" },
      from: { en: "Lectures 30, 31", ka: "ლექციები 30, 31" },
      keywords: "create table data types int varchar nvarchar decimal date bit datetime",
      theory: {
        en: [
          "`CREATE TABLE name ( column type, … );` creates a table. Every column needs a **data type** that says what can be stored in it.",
          "The types we use most:\n- `int`: whole numbers\n- `varchar(n)`: text up to n characters (Latin letters only)\n- `nvarchar(n)`: Unicode text: use it for **Georgian** (`N'ნინო'`)\n- `decimal(10,2)`: exact numbers: 10 digits in total, 2 after the point (money!)\n- `date` / `datetime`: a date / date and time\n- `bit`: 0 or 1 (true/false)",
          "`decimal(6,2)` allows at most 9999.99: four digits before the point and two after. Choose sizes that fit your real data.",
          "MySQL/PostgreSQL note: `nvarchar` isn't needed there (`varchar` is already Unicode with utf8mb4 / UTF-8), and `bit` is usually `boolean`."
        ],
        ka: [
          "`CREATE TABLE სახელი ( სვეტი ტიპი, … );` ცხრილს ქმნის. ყველა სვეტს სჭირდება **მონაცემის ტიპი**, რომელიც ამბობს, რისი შენახვა შეიძლება მასში.",
          "ყველაზე ხშირად გამოყენებული ტიპები:\n- `int`: მთელი რიცხვები\n- `varchar(n)`: ტექსტი n სიმბოლომდე (მხოლოდ ლათინური ასოები)\n- `nvarchar(n)`: Unicode ტექსტი: **ქართულისთვის** გამოიყენე (`N'ნინო'`)\n- `decimal(10,2)`: ზუსტი რიცხვები: სულ 10 ციფრი, 2 მძიმის შემდეგ (ფული!)\n- `date` / `datetime`: თარიღი / თარიღი და დრო\n- `bit`: 0 ან 1 (true/false)",
          "`decimal(6,2)` მაქსიმუმ 9999.99-ს იტევს: ოთხი ციფრი მძიმემდე და ორი მის შემდეგ. ზომები რეალურ მონაცემებს მოარგე.",
          "MySQL/PostgreSQL შენიშვნა: იქ `nvarchar` არ გჭირდება (`varchar` utf8mb4 / UTF-8-ით უკვე Unicode-ია), `bit` კი ჩვეულებრივ `boolean`-ია."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE TABLE customers (
    customerId int,
    firstName nvarchar(50),       -- Georgian names
    lastName nvarchar(50),
    city nvarchar(50),
    email nvarchar(100),
    registrationDate date,
    isActive bit                  -- 1 = active, 0 = not
);

CREATE TABLE payments (
    paymentId int,
    amount decimal(6, 2),         -- max 9999.99
    paidAt datetime
);

INSERT INTO customers
VALUES (1, N'ნინო', N'ბერიძე', N'თბილისი', 'nino@mail.ge', '2026-01-15', 1);

INSERT INTO payments VALUES (1, 249.50, '2026-03-01 14:30');
-- INSERT INTO payments VALUES (2, 12000, GETDATE());  -- ❌ too big for decimal(6,2)`
      },
      explain: [
        { l: "3-6", en: "nvarchar so Georgian text is stored correctly.", ka: "nvarchar, რომ ქართული ტექსტი სწორად შეინახოს." },
        { l: "7-8", en: "A date without time, and a yes/no flag.", ka: "თარიღი დროის გარეშე და კი/არა ნიშანი." },
        { l: "13", en: "decimal(6,2): money with exactly two decimals.", ka: "decimal(6,2): ფული ზუსტად ორი ათწილადით." },
        { l: "17-18", en: "`N'…'` marks a Unicode string literal.", ka: "`N'…'` Unicode სტრინგს აღნიშნავს." },
        { l: "21", en: "12000 has 5 digits before the point: arithmetic overflow error.", ka: "12000-ს მძიმემდე 5 ციფრი აქვს: arithmetic overflow შეცდომა." }
      ],
      practice: [
        {
          task: { en: "Create a table `students` with id, firstName (Georgian), age, gpa (like 3.75) and enrolledOn (date).", ka: "შექმენი ცხრილი `students`: id, firstName (ქართული), age, gpa (მაგ. 3.75) და enrolledOn (თარიღი)." },
          solution: { lang: "sql", src: `CREATE TABLE students (
    id int,
    firstName nvarchar(50),
    age int,
    gpa decimal(3, 2),
    enrolledOn date
);` }
        },
        {
          task: { en: "Which type would you choose for: (a) a phone number like 599123456, (b) a product's weight in kg with 3 decimals, (c) \"is the order paid\"?", ka: "რომელ ტიპს აირჩევდი: (ა) ტელეფონის ნომრისთვის, როგორიცაა 599123456, (ბ) პროდუქტის წონისთვის კგ-ში 3 ათწილადით, (გ) „შეკვეთა გადახდილია?“" },
          note: { en: "(a) varchar(20): it's text, not a number you calculate with (leading zeros, +995). (b) decimal(8,3). (c) bit.", ka: "(ა) varchar(20): ეს ტექსტია და არა რიცხვი, რომლითაც ითვლი (წინა ნულები, +995). (ბ) decimal(8,3). (გ) bit." }
        },
        {
          task: { en: "Create `books` (title nvarchar, pages int, price up to 999.99, publishedYear int, inStock bit) and insert one Georgian book.", ka: "შექმენი `books` (title nvarchar, pages int, price 999.99-მდე, publishedYear int, inStock bit) და ჩასვი ერთი ქართული წიგნი." },
          solution: { lang: "sql", src: `CREATE TABLE books (
    title nvarchar(200),
    pages int,
    price decimal(5, 2),
    publishedYear int,
    inStock bit
);
INSERT INTO books VALUES (N'ვეფხისტყაოსანი', 300, 25.00, 1200, 1);` }
        }
      ],
      tips: [
        { t: "do", en: "Use nvarchar + N'…' for any column that may hold Georgian text.", ka: "nvarchar + N'…' გამოიყენე ნებისმიერი სვეტისთვის, რომელშიც შეიძლება ქართული ტექსტი იყოს." },
        { t: "dont", en: "Never use float for money: rounding errors. Use decimal.", ka: "ფულისთვის float არასდროს გამოიყენო: დამრგვალების შეცდომები. decimal გამოიყენე." },
        { t: "note", en: "Dates are written as text in 'YYYY-MM-DD' format: '2026-01-15'.", ka: "თარიღები ტექსტად იწერება 'YYYY-MM-DD' ფორმატით: '2026-01-15'." }
      ],
      quiz: [
        { q: { en: "Which type stores Georgian text correctly in SQL Server?", ka: "რომელი ტიპი ინახავს ქართულ ტექსტს სწორად SQL Server-ში?" }, a: ["nvarchar", "varchar", "int"], c: 0, why: { en: "n = Unicode.", ka: "n = Unicode." } },
        { q: { en: "Max value of decimal(6,2)?", ka: "decimal(6,2)-ის მაქსიმალური მნიშვნელობა?" }, a: ["9999.99", "999999.99", "6.2"], c: 0, why: { en: "6 digits total, 2 after the point.", ka: "სულ 6 ციფრი, 2 მძიმის შემდეგ." } },
        { q: { en: "Best type for a true/false column?", ka: "საუკეთესო ტიპი true/false სვეტისთვის?" }, a: ["bit", "varchar(5)", "date"], c: 0, why: { en: "0 or 1.", ka: "0 ან 1." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_datatypes.asp" }, { t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/t-sql/data-types/data-types-transact-sql" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "identity-pk",
      title: { en: "identity and primary key", ka: "identity და primary key" },
      from: { en: "Lectures 30, 31", ka: "ლექციები 30, 31" },
      keywords: "identity auto increment primary key unique id identity_insert",
      theory: {
        en: [
          "`identity(1,1)` makes SQL Server fill a column **automatically**: start at 1, add 1 each time. You don't write the id in INSERT; the database gives it. (MySQL: `AUTO_INCREMENT`, PostgreSQL: `SERIAL` / `GENERATED … AS IDENTITY`.)",
          "A **primary key** (PK) uniquely identifies each row: no two rows can share it, and it can't be NULL. Every table should have one, usually the id: `customerId int identity primary key`.",
          "If a row is deleted, its identity number is **not reused**; ids can have gaps, and that's fine.",
          "To insert a specific id by hand (e.g. restoring data), turn it on temporarily: `SET IDENTITY_INSERT customers ON;` … insert with an explicit column list … `SET IDENTITY_INSERT customers OFF;`."
        ],
        ka: [
          "`identity(1,1)` SQL Server-ს სვეტს **ავტომატურად** ავსებინებს: იწყებს 1-დან და ყოველ ჯერზე 1-ს უმატებს. INSERT-ში id-ს არ წერ; მას ბაზა ანიჭებს. (MySQL: `AUTO_INCREMENT`, PostgreSQL: `SERIAL` / `GENERATED … AS IDENTITY`.)",
          "**Primary key** (PK) თითოეულ სტრიქონს უნიკალურად ამოიცნობს: ორ სტრიქონს ერთი და იგივე არ შეიძლება ჰქონდეს და NULL ვერ იქნება. ყველა ცხრილს უნდა ჰქონდეს, ჩვეულებრივ id: `customerId int identity primary key`.",
          "თუ სტრიქონი წაიშალა, მისი identity ნომერი **ხელახლა არ გამოიყენება**; id-ებს შეიძლება ხვრელები ჰქონდეს და ეს ნორმალურია.",
          "კონკრეტული id-ის ხელით ჩასასმელად (მაგ. მონაცემების აღდგენისას) დროებით ჩართე: `SET IDENTITY_INSERT customers ON;` … ჩასმა სვეტების მკაფიო სიით … `SET IDENTITY_INSERT customers OFF;`."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE TABLE customers (
    customerId int identity(1, 1) primary key,
    firstName nvarchar(50),
    city nvarchar(50)
);

-- no id in the insert: the database assigns 1, 2, 3
INSERT INTO customers (firstName, city)
VALUES (N'ნინო', N'თბილისი'),
       (N'საბა', N'ბათუმი'),
       (N'ანა', N'ქუთაისი');

DELETE FROM customers WHERE customerId = 3;
INSERT INTO customers (firstName, city) VALUES (N'ლუკა', N'რუსთავი');  -- gets id 4, not 3

-- inserting a specific id by hand
SET IDENTITY_INSERT customers ON;
INSERT INTO customers (customerId, firstName, city) VALUES (3, N'ანა', N'ქუთაისი');
SET IDENTITY_INSERT customers OFF;

-- INSERT INTO customers (customerId, firstName) VALUES (1, N'გიო');  -- ❌ duplicate primary key`
      },
      explain: [
        { l: "2", en: "Auto-numbered, unique, not null: the table's identifier.", ka: "ავტომატურად დანომრილი, უნიკალური, not null: ცხრილის იდენტიფიკატორი." },
        { l: "8-11", en: "Insert several rows at once; ids come automatically.", ka: "რამდენიმე სტრიქონის ერთდროულად ჩასმა; id-ები ავტომატურად ენიჭება." },
        { l: "13-14", en: "Deleted id 3 is not reused: the next one is 4.", ka: "წაშლილი id 3 ხელახლა არ გამოიყენება: შემდეგი 4-ია." },
        { l: "17-19", en: "IDENTITY_INSERT ON lets you write the id yourself; turn it OFF after.", ka: "IDENTITY_INSERT ON id-ის ხელით ჩაწერის საშუალებას იძლევა; შემდეგ OFF გამორთე." },
        { l: "21", en: "A primary key can't repeat.", ka: "primary key ვერ განმეორდება." }
      ],
      practice: [
        {
          task: { en: "Create `categories` with an auto-increment primary key and a name.", ka: "შექმენი `categories` ავტომატურად მზარდი primary key-ით და სახელით." },
          solution: { lang: "sql", src: `CREATE TABLE categories (
    categoryId int identity(1, 1) primary key,
    name nvarchar(100)
);` }
        },
        {
          task: { en: "Create `tickets` whose ids start at 1000 and go up by 1.", ka: "შექმენი `tickets`, რომლის id-ები 1000-დან იწყება და 1-ით იზრდება." },
          solution: { lang: "sql", src: `CREATE TABLE tickets (
    ticketId int identity(1000, 1) primary key,
    title nvarchar(200)
);` }
        },
        {
          task: { en: "Restore a deleted customer with id 2 using IDENTITY_INSERT, then check that new inserts still auto-number.", ka: "IDENTITY_INSERT-ით აღადგინე წაშლილი მომხმარებელი id 2-ით, შემდეგ შეამოწმე, რომ ახალი ჩანაწერები ისევ ავტომატურად ინომრება." },
          solution: { lang: "sql", src: `SET IDENTITY_INSERT customers ON;
INSERT INTO customers (customerId, firstName, city) VALUES (2, N'საბა', N'ბათუმი');
SET IDENTITY_INSERT customers OFF;

INSERT INTO customers (firstName, city) VALUES (N'მარიამი', N'გორი');
SELECT * FROM customers;` }
        }
      ],
      tips: [
        { t: "do", en: "Give every table a primary key, usually `id int identity primary key`.", ka: "ყველა ცხრილს primary key მიეცი, ჩვეულებრივ `id int identity primary key`." },
        { t: "dont", en: "Don't try to \"fix\" gaps in ids: they're harmless and other tables may point to them.", ka: "id-ებში ხვრელების „გასწორებას“ ნუ ეცდები: უვნებელია და სხვა ცხრილები შეიძლება მათზე მიუთითებდნენ." },
        { t: "note", en: "Only one table per session can have IDENTITY_INSERT ON at a time.", ka: "ერთ სესიაში ერთდროულად მხოლოდ ერთ ცხრილს შეიძლება ჰქონდეს IDENTITY_INSERT ON." }
      ],
      quiz: [
        { q: { en: "What does `identity(1,1)` do?", ka: "რას აკეთებს `identity(1,1)`?" }, a: [{ en: "Auto-numbers rows from 1, step 1", ka: "სტრიქონებს ავტომატურად ნომრავს 1-დან, ბიჯით 1" }, { en: "Makes the column unique only", ka: "მხოლოდ უნიკალურს ხდის სვეტს" }], c: 0, why: { en: "(seed, increment).", ka: "(საწყისი, ბიჯი)." } },
        { q: { en: "Can a primary key contain NULL or duplicates?", ka: "შეიძლება primary key შეიცავდეს NULL-ს ან დუბლიკატებს?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "It must identify each row.", ka: "თითოეული სტრიქონი უნდა ამოიცნოს." } },
        { q: { en: "After deleting id 5, the next insert gets…", ka: "id 5-ის წაშლის შემდეგ შემდეგი ჩანაწერი იღებს…" }, a: [{ en: "the next number (not 5)", ka: "შემდეგ ნომერს (არა 5-ს)" }, { en: "5 again", ka: "ისევ 5-ს" }], c: 0, why: { en: "Identity values aren't reused.", ka: "identity მნიშვნელობები ხელახლა არ გამოიყენება." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_primarykey.asp" }, { t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql-identity-property" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "insert",
      title: { en: "INSERT", ka: "INSERT" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "insert into values multiple rows column list default",
      theory: {
        en: [
          "`INSERT INTO table (col1, col2, …) VALUES (v1, v2, …);` adds a row. The values must follow the **same order** as the listed columns.",
          "Several rows in one statement: separate the value groups with commas: `VALUES (…), (…), (…);`.",
          "Text and dates go in **single quotes** `'…'` (Georgian: `N'…'`); numbers don't. Columns you skip get their **default** value or NULL; an identity column must be skipped.",
          "You can omit the column list (`INSERT INTO products VALUES (…)`), but then you must give every non-identity column in table order. Writing the list is safer."
        ],
        ka: [
          "`INSERT INTO ცხრილი (col1, col2, …) VALUES (v1, v2, …);` სტრიქონს ამატებს. მნიშვნელობები ჩამოთვლილი სვეტების **იმავე თანმიმდევრობით** უნდა იყოს.",
          "რამდენიმე სტრიქონი ერთ ბრძანებაში: მნიშვნელობების ჯგუფები მძიმით გამოყავი: `VALUES (…), (…), (…);`.",
          "ტექსტი და თარიღი **ერთმაგ ბრჭყალებში** `'…'` (ქართული: `N'…'`); რიცხვები — არა. გამოტოვებული სვეტები **default** მნიშვნელობას ან NULL-ს იღებს; identity სვეტი უნდა გამოტოვო.",
          "სვეტების სიის გამოტოვება შეიძლება (`INSERT INTO products VALUES (…)`), მაგრამ მაშინ ყველა არა-identity სვეტი ცხრილის თანმიმდევრობით უნდა მიუთითო. სიის დაწერა უფრო უსაფრთხოა."
        ]
      },
      code: {
        lang: "sql",
        src: `INSERT INTO products (productName, category, price, quantity)
VALUES ('iPhone 15', 'Phone', 899.99, 10),
       ('Samsung S24', 'Phone', 799.00, 15),
       ('MacBook Air', 'Laptop', 1299.00, 5),
       ('Dell XPS 13', 'Laptop', 1099.50, 0),
       ('AirPods Pro', 'Audio', 249.00, 30),
       ('Sony WH-1000XM5', 'Audio', 349.99, 12),
       ('iPad Air', 'Tablet', 599.00, 8),
       ('USB-C Cable', 'Accessory', 19.99, 100),
       ('Smart Watch', 'Wearable', 199.00, 0),
       ('Speaker Mini', 'Audio', 45.00, 25);

-- only some columns: the rest become NULL (or their default)
INSERT INTO products (productName, price)
VALUES ('Mystery Box', 9.99);

SELECT * FROM products;`
      },
      explain: [
        { l: "1", en: "The column list; id is skipped because it's identity.", ka: "სვეტების სია; id გამოტოვებულია, რადგან identity-ა." },
        { l: "2-11", en: "Ten rows in one INSERT, each group in parentheses.", ka: "ათი სტრიქონი ერთ INSERT-ში, თითოეული ჯგუფი ფრჩხილებში." },
        { l: "14-15", en: "category and quantity aren't given → NULL.", ka: "category და quantity არ არის მითითებული → NULL." }
      ],
      practice: [
        {
          task: { en: "Insert one product: 'Keyboard', 'Accessory', 59.90, 20.", ka: "ჩასვი ერთი პროდუქტი: 'Keyboard', 'Accessory', 59.90, 20." },
          solution: { lang: "sql", src: `INSERT INTO products (productName, category, price, quantity)
VALUES ('Keyboard', 'Accessory', 59.90, 20);` }
        },
        {
          task: { en: "Insert three Georgian cities into a `cities (cityId identity, name nvarchar(50))` table in one statement.", ka: "ერთი ბრძანებით ჩასვი სამი ქართული ქალაქი ცხრილში `cities (cityId identity, name nvarchar(50))`." },
          solution: { lang: "sql", src: `INSERT INTO cities (name)
VALUES (N'თბილისი'), (N'ბათუმი'), (N'ქუთაისი');` }
        },
        {
          task: { en: "Find the error: `INSERT INTO products (productName, price) VALUES (19.99, 'Mouse');`", ka: "იპოვე შეცდომა: `INSERT INTO products (productName, price) VALUES (19.99, 'Mouse');`" },
          solution: { lang: "sql", src: `INSERT INTO products (productName, price) VALUES ('Mouse', 19.99);` },
          note: { en: "The values were in the wrong order: SQL can't convert 'Mouse' to decimal.", ka: "მნიშვნელობები არასწორი თანმიმდევრობით იყო: SQL 'Mouse'-ს decimal-ად ვერ გარდაქმნის." }
        }
      ],
      tips: [
        { t: "do", en: "Always write the column list: the insert keeps working if columns are added later.", ka: "სვეტების სია ყოველთვის დაწერე: ჩასმა იმუშავებს, თუ მოგვიანებით სვეტები დაემატება." },
        { t: "dont", en: "Double quotes \"…\" are for names, not text values: use single quotes.", ka: "ორმაგი ბრჭყალები \"…\" სახელებისთვისაა და არა ტექსტური მნიშვნელობებისთვის: ერთმაგი ბრჭყალები გამოიყენე." },
        { t: "note", en: "An apostrophe inside text is doubled: 'Levi''s'.", ka: "აპოსტროფი ტექსტში ორმაგდება: 'Levi''s'." }
      ],
      quiz: [
        { q: { en: "How do you insert 3 rows in one statement?", ka: "როგორ ჩავსვათ 3 სტრიქონი ერთ ბრძანებაში?" }, a: ["VALUES (…), (…), (…)", "3 × VALUES", "INSERT ALL"], c: 0, why: { en: "Comma-separated groups.", ka: "მძიმით გამოყოფილი ჯგუფები." } },
        { q: { en: "Text values are written in…", ka: "ტექსტური მნიშვნელობები იწერება…" }, a: [{ en: "single quotes", ka: "ერთმაგ ბრჭყალებში" }, { en: "double quotes", ka: "ორმაგ ბრჭყალებში" }], c: 0, why: { en: "'Phone'.", ka: "'Phone'." } },
        { q: { en: "A column you don't list gets…", ka: "სვეტი, რომელიც არ ჩამოთვალე, იღებს…" }, a: [{ en: "its default or NULL", ka: "default-ს ან NULL-ს" }, { en: "0 always", ka: "ყოველთვის 0-ს" }], c: 0, why: { en: "Unless it's NOT NULL without a default (error).", ka: "თუ NOT NULL-ია default-ის გარეშე — შეცდომა." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_insert.asp" }]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: "select",
      title: { en: "SELECT and aliases", ka: "SELECT და alias-ები" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "select * columns alias as from",
      theory: {
        en: [
          "`SELECT` reads data. `SELECT * FROM products;` returns **all columns**; `SELECT productName, price FROM products;` returns only the columns you list, in that order.",
          "An **alias** gives a column (or a calculation) a new name in the result: `price AS [Price in GEL]`. `AS` is optional; square brackets allow spaces.",
          "SELECT never changes the data; it only shows it. You can also select calculations and constants: `SELECT productName, price * 2.7 AS priceGel`.",
          "In real projects prefer listing columns over `*`: you get only what you need, and the query doesn't break when columns change."
        ],
        ka: [
          "`SELECT` მონაცემებს კითხულობს. `SELECT * FROM products;` **ყველა სვეტს** აბრუნებს; `SELECT productName, price FROM products;` მხოლოდ ჩამოთვლილ სვეტებს, იმავე თანმიმდევრობით.",
          "**Alias** სვეტს (ან გამოთვლას) შედეგში ახალ სახელს აძლევს: `price AS [Price in GEL]`. `AS` არჩევითია; კვადრატული ფრჩხილები სფეისებს უშვებს.",
          "SELECT მონაცემებს არასდროს ცვლის; მხოლოდ აჩვენებს. გამოთვლებისა და მუდმივების არჩევაც შეიძლება: `SELECT productName, price * 2.7 AS priceGel`.",
          "რეალურ პროექტებში `*`-ს სვეტების ჩამოთვლა ამჯობინე: მხოლოდ საჭიროს იღებ და მოთხოვნა სვეტების შეცვლისას არ ტყდება."
        ]
      },
      code: {
        lang: "sql",
        src: `-- all columns
SELECT * FROM products;

-- only some columns, in my order
SELECT productName, price
FROM products;

-- aliases
SELECT productName AS name,
       price AS [Price in USD],
       quantity stock                -- AS is optional
FROM products;

-- a calculation with an alias
SELECT productName,
       price,
       price * 2.7 AS priceGel
FROM products;`
      },
      explain: [
        { l: "2", en: "* = every column.", ka: "* = ყველა სვეტი." },
        { l: "5-6", en: "List only the columns you need.", ka: "ჩამოთვალე მხოლოდ საჭირო სვეტები." },
        { l: "9-12", en: "Rename columns in the result; [ ] allows spaces.", ka: "სვეტების გადარქმევა შედეგში; [ ] სფეისებს უშვებს." },
        { l: "15-18", en: "A calculated column that doesn't exist in the table.", ka: "გამოთვლილი სვეტი, რომელიც ცხრილში არ არსებობს." }
      ],
      practice: [
        {
          task: { en: "Show only the name and category of every product.", ka: "აჩვენე ყველა პროდუქტის მხოლოდ სახელი და კატეგორია." },
          solution: { lang: "sql", src: `SELECT productName, category FROM products;` }
        },
        {
          task: { en: "Show name as \"Product\" and quantity as \"In stock\".", ka: "აჩვენე სახელი როგორც „Product“ და რაოდენობა როგორც „In stock“." },
          solution: { lang: "sql", src: `SELECT productName AS Product, quantity AS [In stock] FROM products;` }
        },
        {
          task: { en: "Show each product's name, price and the price with 18% VAT (alias priceWithVat).", ka: "აჩვენე თითოეული პროდუქტის სახელი, ფასი და ფასი 18% დღგ-ით (alias priceWithVat)." },
          solution: { lang: "sql", src: `SELECT productName, price, price * 1.18 AS priceWithVat
FROM products;` }
        }
      ],
      tips: [
        { t: "do", en: "Use aliases to give calculated columns readable names.", ka: "გამოთვლილ სვეტებს alias-ებით წაკითხვადი სახელები მიეცი." },
        { t: "dont", en: "Don't use `SELECT *` in application code: list the columns.", ka: "აპლიკაციის კოდში `SELECT *` ნუ გამოიყენებ: სვეტები ჩამოთვალე." },
        { t: "note", en: "For names with spaces, MySQL uses backticks instead of [ ]; PostgreSQL uses double quotes.", ka: "სფეისიანი სახელებისთვის MySQL [ ]-ის ნაცვლად backtick-ებს იყენებს; PostgreSQL — ორმაგ ბრჭყალებს." }
      ],
      quiz: [
        { q: { en: "What does `SELECT *` return?", ka: "რას აბრუნებს `SELECT *`?" }, a: [{ en: "All columns", ka: "ყველა სვეტს" }, { en: "All tables", ka: "ყველა ცხრილს" }, { en: "The first row", ka: "პირველ სტრიქონს" }], c: 0, why: { en: "* = every column.", ka: "* = ყველა სვეტი." } },
        { q: { en: "What is an alias?", ka: "რა არის alias?" }, a: [{ en: "A temporary name in the result", ka: "დროებითი სახელი შედეგში" }, { en: "A renamed table column forever", ka: "სამუდამოდ გადარქმეული სვეტი" }], c: 0, why: { en: "The table isn't changed.", ka: "ცხრილი არ იცვლება." } },
        { q: { en: "Does SELECT change data?", ka: "ცვლის SELECT მონაცემებს?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "It only reads.", ka: "მხოლოდ კითხულობს." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_select.asp" }, { t: "W3Schools: aliases", u: "https://www.w3schools.com/sql/sql_alias.asp" }]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: "where",
      title: { en: "WHERE and comparison operators", ka: "WHERE და შედარების ოპერატორები" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "where filter = > < >= <= <> != comparison case-insensitive",
      theory: {
        en: [
          "`WHERE` **filters** rows: only rows where the condition is true are returned. `SELECT * FROM products WHERE price > 100;`",
          "Comparison operators: `=` equal (one sign, not two!), `>`, `<`, `>=`, `<=`, and `<>` not equal (`!=` also works in SQL Server).",
          "Text comparison is **case-insensitive** by default in SQL Server: `category = 'phone'` also finds 'Phone'. (PostgreSQL is case-sensitive.)",
          "WHERE works the same way in UPDATE and DELETE: it decides which rows are affected."
        ],
        ka: [
          "`WHERE` სტრიქონებს **ფილტრავს**: ბრუნდება მხოლოდ ის სტრიქონები, სადაც პირობა ჭეშმარიტია. `SELECT * FROM products WHERE price > 100;`",
          "შედარების ოპერატორები: `=` ტოლია (ერთი ნიშანი, არა ორი!), `>`, `<`, `>=`, `<=` და `<>` არ უდრის (`!=` SQL Server-შიც მუშაობს).",
          "ტექსტის შედარება SQL Server-ში ნაგულისხმევად **case-insensitive**-ია: `category = 'phone'` 'Phone'-საც პოულობს. (PostgreSQL case-sensitive-ია.)",
          "WHERE ასევე მუშაობს UPDATE-სა და DELETE-ში: წყვეტს, რომელ სტრიქონებს შეეხება."
        ]
      },
      code: {
        lang: "sql",
        src: `-- products more expensive than 100
SELECT * FROM products WHERE price > 100;

-- exact match (case-insensitive: finds 'Phone')
SELECT productName, price FROM products WHERE category = 'phone';

-- out of stock
SELECT productName FROM products WHERE quantity = 0;

-- not equal
SELECT productName, category FROM products WHERE category <> 'Audio';

-- cheap items: 50 or less
SELECT productName, price FROM products WHERE price <= 50;`
      },
      explain: [
        { l: "2", en: "Keep only rows whose price is above 100.", ka: "მხოლოდ 100-ზე მაღალი ფასის სტრიქონები რჩება." },
        { l: "5", en: "One `=` for comparison; 'phone' matches 'Phone'.", ka: "შედარებისთვის ერთი `=`; 'phone' 'Phone'-ს ემთხვევა." },
        { l: "8", en: "Numbers are compared without quotes.", ka: "რიცხვები ბრჭყალების გარეშე შედარდება." },
        { l: "11", en: "`<>` = everything except Audio.", ka: "`<>` = ყველაფერი Audio-ს გარდა." }
      ],
      practice: [
        {
          task: { en: "Show the laptops.", ka: "აჩვენე ლეპტოპები." },
          solution: { lang: "sql", src: `SELECT * FROM products WHERE category = 'Laptop';` }
        },
        {
          task: { en: "Show the names of products with at least 20 items in stock.", ka: "აჩვენე იმ პროდუქტების სახელები, რომლებიც მარაგში მინიმუმ 20 ცალია." },
          solution: { lang: "sql", src: `SELECT productName FROM products WHERE quantity >= 20;` }
        },
        {
          task: { en: "Show products whose total stock value (price × quantity) is over 5000.", ka: "აჩვენე პროდუქტები, რომელთა მარაგის ჯამური ღირებულება (ფასი × რაოდენობა) 5000-ს აღემატება." },
          solution: { lang: "sql", src: `SELECT productName, price * quantity AS stockValue
FROM products
WHERE price * quantity > 5000;` },
          note: { en: "You can't use the alias stockValue in WHERE: WHERE runs before SELECT (see \"Query execution order\").", ka: "WHERE-ში alias stockValue-ს ვერ გამოიყენებ: WHERE SELECT-მდე სრულდება (იხ. „მოთხოვნის შესრულების თანმიმდევრობა“)." }
        }
      ],
      tips: [
        { t: "do", en: "Run a SELECT with your WHERE before using the same WHERE in UPDATE or DELETE.", ka: "UPDATE-ში ან DELETE-ში იმავე WHERE-ის გამოყენებამდე ჯერ SELECT გაუშვი ამ WHERE-ით." },
        { t: "dont", en: "`==` is not SQL: comparison uses a single `=`.", ka: "`==` SQL არ არის: შედარება ერთი `=`-ით ხდება." },
        { t: "note", en: "`= NULL` never works: use IS NULL (see the NULL lesson).", ka: "`= NULL` არასდროს მუშაობს: IS NULL გამოიყენე (იხ. NULL-ის გაკვეთილი)." }
      ],
      quiz: [
        { q: { en: "Which operator means \"not equal\"?", ka: "რომელი ოპერატორი ნიშნავს „არ უდრის“?" }, a: ["<>", "=!", "=="], c: 0, why: { en: "<> (or != in SQL Server).", ka: "<> (ან != SQL Server-ში)." } },
        { q: { en: "In SQL Server, does `'phone' = 'Phone'`?", ka: "SQL Server-ში `'phone' = 'Phone'`?" }, a: [{ en: "Yes (case-insensitive by default)", ka: "კი (ნაგულისხმევად case-insensitive)" }, { en: "No", ka: "არა" }], c: 0, why: { en: "Default collation ignores case.", ka: "ნაგულისხმევი collation ასოების ზომას არ ითვალისწინებს." } },
        { q: { en: "WHERE is used to…", ka: "WHERE გამოიყენება…" }, a: [{ en: "filter rows", ka: "სტრიქონების გასაფილტრად" }, { en: "sort rows", ka: "სტრიქონების დასალაგებლად" }], c: 0, why: { en: "ORDER BY sorts.", ka: "ORDER BY ალაგებს." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_where.asp" }]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: "and-or",
      title: { en: "AND, OR, NOT, BETWEEN, IN", ka: "AND, OR, NOT, BETWEEN, IN" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "and or not between in parentheses multiple conditions",
      theory: {
        en: [
          "Combine conditions:\n- `AND`: **both** must be true\n- `OR`: **at least one** must be true\n- `NOT`: reverses a condition",
          "`AND` is evaluated before `OR`, so use **parentheses** when you mix them: `(category = 'Phone' OR category = 'Tablet') AND price < 700`.",
          "`BETWEEN 50 AND 500` checks a range and **includes** both ends (≥ 50 and ≤ 500).",
          "`IN ('Phone', 'Laptop', 'Tablet')` is a short way to write several `OR … =` checks. `NOT IN` and `NOT BETWEEN` reverse them."
        ],
        ka: [
          "პირობების გაერთიანება:\n- `AND`: **ორივე** უნდა იყოს ჭეშმარიტი\n- `OR`: **ერთი მაინც** უნდა იყოს ჭეშმარიტი\n- `NOT`: პირობას აბრუნებს",
          "`AND` `OR`-ზე ადრე გამოითვლება, ამიტომ მათი შერევისას **ფრჩხილები** გამოიყენე: `(category = 'Phone' OR category = 'Tablet') AND price < 700`.",
          "`BETWEEN 50 AND 500` დიაპაზონს ამოწმებს და ორივე ბოლოს **მოიცავს** (≥ 50 და ≤ 500).",
          "`IN ('Phone', 'Laptop', 'Tablet')` რამდენიმე `OR … =` შემოწმების მოკლე ჩანაწერია. `NOT IN` და `NOT BETWEEN` მათ აბრუნებს."
        ]
      },
      code: {
        lang: "sql",
        src: `-- both conditions
SELECT * FROM products
WHERE category = 'Phone' AND price > 850;

-- at least one
SELECT * FROM products
WHERE category = 'Audio' OR quantity = 0;

-- parentheses matter when mixing AND and OR
SELECT * FROM products
WHERE (category = 'Phone' OR category = 'Tablet') AND price < 700;

-- range, both ends included
SELECT productName, price FROM products
WHERE price BETWEEN 50 AND 500;

-- list of values
SELECT productName, category FROM products
WHERE category IN ('Phone', 'Laptop', 'Tablet');

SELECT productName FROM products
WHERE category NOT IN ('Accessory', 'Audio');`
      },
      explain: [
        { l: "3", en: "Phones AND above 850: only iPhone 15.", ka: "ტელეფონები და 850-ზე მეტი: მხოლოდ iPhone 15." },
        { l: "7", en: "Any Audio product, plus anything out of stock.", ka: "ნებისმიერი Audio პროდუქტი და ყველაფერი, რაც მარაგში არ არის." },
        { l: "11", en: "Without parentheses, AND would bind only to Tablet.", ka: "ფრჩხილების გარეშე AND მხოლოდ Tablet-ს მიებმებოდა." },
        { l: "15", en: "50 and 500 themselves are included.", ka: "თავად 50 და 500 შედის." },
        { l: "19", en: "Same as three OR conditions.", ka: "იგივეა, რაც სამი OR პირობა." }
      ],
      practice: [
        {
          task: { en: "Show Audio products cheaper than 300.", ka: "აჩვენე 300-ზე იაფი Audio პროდუქტები." },
          solution: { lang: "sql", src: `SELECT * FROM products WHERE category = 'Audio' AND price < 300;` }
        },
        {
          task: { en: "Show products whose quantity is between 5 and 15.", ka: "აჩვენე პროდუქტები, რომელთა რაოდენობა 5-სა და 15-ს შორისაა." },
          solution: { lang: "sql", src: `SELECT productName, quantity FROM products WHERE quantity BETWEEN 5 AND 15;` }
        },
        {
          task: { en: "Show Phones or Laptops that are in stock and cost under 1200.", ka: "აჩვენე ტელეფონები ან ლეპტოპები, რომლებიც მარაგშია და 1200-ზე ნაკლები ღირს." },
          solution: { lang: "sql", src: `SELECT * FROM products
WHERE category IN ('Phone', 'Laptop')
  AND quantity > 0
  AND price < 1200;` }
        }
      ],
      tips: [
        { t: "do", en: "Put parentheses around OR groups when they're mixed with AND.", ka: "OR ჯგუფებს ფრჩხილებში მოაქციე, როცა AND-თან ერთადაა." },
        { t: "dont", en: "`BETWEEN 500 AND 50` (larger first) returns nothing.", ka: "`BETWEEN 500 AND 50` (დიდი პირველი) არაფერს აბრუნებს." },
        { t: "note", en: "With dates, BETWEEN '2026-01-01' AND '2026-01-31' includes both days.", ka: "თარიღებთან BETWEEN '2026-01-01' AND '2026-01-31' ორივე დღეს მოიცავს." }
      ],
      quiz: [
        { q: { en: "Is 500 included in `BETWEEN 50 AND 500`?", ka: "შედის 500 `BETWEEN 50 AND 500`-ში?" }, a: [{ en: "Yes", ka: "კი" }, { en: "No", ka: "არა" }], c: 0, why: { en: "Both ends are inclusive.", ka: "ორივე ბოლო შედის." } },
        { q: { en: "Which runs first without parentheses?", ka: "რომელი სრულდება პირველი ფრჩხილების გარეშე?" }, a: ["AND", "OR"], c: 0, why: { en: "AND has higher precedence.", ka: "AND-ს უფრო მაღალი პრიორიტეტი აქვს." } },
        { q: { en: "`category IN ('A','B')` equals…", ka: "`category IN ('A','B')` უდრის…" }, a: ["category = 'A' OR category = 'B'", "category = 'A' AND category = 'B'"], c: 0, why: { en: "Any value from the list.", ka: "სიიდან ნებისმიერი მნიშვნელობა." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_and.asp" }, { t: "W3Schools: IN", u: "https://www.w3schools.com/sql/sql_in.asp" }]
    },

    /* ---------------------------------------------------- 8 */
    {
      id: "like",
      title: { en: "LIKE", ka: "LIKE" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "like wildcard % _ starts with ends with contains pattern",
      theory: {
        en: [
          "`LIKE` searches text by a **pattern**. Wildcards:\n- `%`: any number of characters (even zero)\n- `_`: exactly one character",
          "- `'s%'`: starts with s\n- `'%s'`: ends with s\n- `'%s%'`: contains s anywhere\n- `'_a%'`: a is the second letter",
          "In SQL Server LIKE is case-insensitive by default. `NOT LIKE` finds the rows that don't match.",
          "A pattern starting with `%` can't use an index, so it's slower on huge tables; fine for learning and small data."
        ],
        ka: [
          "`LIKE` ტექსტს **შაბლონით** ეძებს. Wildcard-ები:\n- `%`: ნებისმიერი რაოდენობის სიმბოლო (ნულიც)\n- `_`: ზუსტად ერთი სიმბოლო",
          "- `'s%'`: იწყება s-ით\n- `'%s'`: მთავრდება s-ით\n- `'%s%'`: სადმე შეიცავს s-ს\n- `'_a%'`: a მეორე ასოა",
          "SQL Server-ში LIKE ნაგულისხმევად case-insensitive-ია. `NOT LIKE` იმ სტრიქონებს პოულობს, რომლებიც არ ემთხვევა.",
          "`%`-ით დაწყებული შაბლონი ინდექსს ვერ იყენებს, ამიტომ უზარმაზარ ცხრილებზე უფრო ნელია; სასწავლად და პატარა მონაცემებისთვის ნორმალურია."
        ]
      },
      code: {
        lang: "sql",
        src: `-- starts with 's' (Samsung, Sony, Speaker, Smart Watch)
SELECT productName FROM products WHERE productName LIKE 's%';

-- ends with 'air' (MacBook Air, iPad Air)
SELECT productName FROM products WHERE productName LIKE '%air';

-- contains 'air' anywhere (MacBook Air, AirPods Pro, iPad Air)
SELECT productName FROM products WHERE productName LIKE '%air%';

-- second letter is 'p' (iPhone, iPad)
SELECT productName FROM products WHERE productName LIKE '_p%';

-- doesn't contain a digit
SELECT productName FROM products WHERE productName NOT LIKE '%[0-9]%';`
      },
      explain: [
        { l: "2", en: "s, then anything.", ka: "s, შემდეგ ნებისმიერი რამ." },
        { l: "5", en: "Anything, then air at the very end.", ka: "ნებისმიერი რამ, შემდეგ air ბოლოში." },
        { l: "8", en: "% on both sides = contains.", ka: "% ორივე მხარეს = შეიცავს." },
        { l: "11", en: "`_` stands for exactly one character.", ka: "`_` ზუსტად ერთ სიმბოლოს ნიშნავს." },
        { l: "14", en: "SQL Server extra: [0-9] = any one digit.", ka: "SQL Server-ის დამატება: [0-9] = ნებისმიერი ერთი ციფრი." }
      ],
      practice: [
        {
          task: { en: "Find products whose name starts with \"i\".", ka: "იპოვე პროდუქტები, რომელთა სახელი „i“-თი იწყება." },
          solution: { lang: "sql", src: `SELECT productName FROM products WHERE productName LIKE 'i%';` }
        },
        {
          task: { en: "Find customers whose email ends with \"@gmail.com\".", ka: "იპოვე მომხმარებლები, რომელთა ელფოსტა „@gmail.com“-ით მთავრდება." },
          solution: { lang: "sql", src: `SELECT * FROM customers WHERE email LIKE '%@gmail.com';` }
        },
        {
          task: { en: "Find products with \"pro\" in the name that are NOT in the Audio category.", ka: "იპოვე პროდუქტები, რომელთა სახელში „pro“ წერია და Audio კატეგორიაში არ არის." },
          solution: { lang: "sql", src: `SELECT productName, category FROM products
WHERE productName LIKE '%pro%' AND category <> 'Audio';` }
        }
      ],
      tips: [
        { t: "do", en: "Use `LIKE '%text%'` for a simple search box.", ka: "მარტივი საძიებო ველისთვის `LIKE '%text%'` გამოიყენე." },
        { t: "dont", en: "`LIKE 's'` without % means exactly \"s\": it's just `=`.", ka: "`LIKE 's'` %-ის გარეშე ზუსტად „s“-ს ნიშნავს: ეს უბრალოდ `=`-ია." },
        { t: "note", en: "Georgian patterns need N: `LIKE N'%თბილ%'`.", ka: "ქართულ შაბლონებს N სჭირდება: `LIKE N'%თბილ%'`." }
      ],
      quiz: [
        { q: { en: "`LIKE '%s'` finds names that…", ka: "`LIKE '%s'` პოულობს სახელებს, რომლებიც…" }, a: [{ en: "end with s", ka: "s-ით მთავრდება" }, { en: "start with s", ka: "s-ით იწყება" }, { en: "contain s", ka: "s-ს შეიცავს" }], c: 0, why: { en: "% is before s.", ka: "% s-ის წინაა." } },
        { q: { en: "What does `_` match?", ka: "რას ემთხვევა `_`?" }, a: [{ en: "exactly one character", ka: "ზუსტად ერთ სიმბოლოს" }, { en: "any number of characters", ka: "ნებისმიერი რაოდენობის სიმბოლოს" }], c: 0, why: { en: "% is any number.", ka: "% ნებისმიერი რაოდენობაა." } },
        { q: { en: "\"Contains air\" is…", ka: "„შეიცავს air-ს“ არის…" }, a: ["LIKE '%air%'", "LIKE 'air%'", "LIKE '_air_'"], c: 0, why: { en: "% on both sides.", ka: "% ორივე მხარეს." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_like.asp" }]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: "order-top",
      title: { en: "ORDER BY and TOP", ka: "ORDER BY და TOP" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "order by asc desc top limit offset fetch sort multiple columns",
      theory: {
        en: [
          "`ORDER BY column` sorts the result: `ASC` ascending (the default) or `DESC` descending. Without ORDER BY the row order is **not guaranteed**.",
          "Several columns: `ORDER BY category ASC, price DESC`: first by category, and inside each category by price from high to low.",
          "`SELECT TOP 3 * FROM products ORDER BY price DESC;` returns the 3 most expensive products (like LINQ's `OrderByDescending().Take(3)`). TOP is almost always combined with ORDER BY.",
          "Other systems: MySQL/PostgreSQL write `… ORDER BY price DESC LIMIT 3`. SQL Server also supports paging: `OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY`."
        ],
        ka: [
          "`ORDER BY სვეტი` შედეგს ალაგებს: `ASC` ზრდადობით (ნაგულისხმევი) ან `DESC` კლებადობით. ORDER BY-ის გარეშე სტრიქონების თანმიმდევრობა **გარანტირებული არ არის**.",
          "რამდენიმე სვეტი: `ORDER BY category ASC, price DESC`: ჯერ კატეგორიით, ხოლო თითოეული კატეგორიის შიგნით ფასით მაღლიდან დაბლა.",
          "`SELECT TOP 3 * FROM products ORDER BY price DESC;` 3 ყველაზე ძვირ პროდუქტს აბრუნებს (LINQ-ის `OrderByDescending().Take(3)`-ის მსგავსად). TOP თითქმის ყოველთვის ORDER BY-სთან ერთად გამოიყენება.",
          "სხვა სისტემები: MySQL/PostgreSQL-ში იწერება `… ORDER BY price DESC LIMIT 3`. SQL Server გვერდებად დაყოფასაც უჭერს მხარს: `OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY`."
        ]
      },
      code: {
        lang: "sql",
        src: `-- cheapest first (ASC is the default)
SELECT productName, price FROM products ORDER BY price;

-- most expensive first
SELECT productName, price FROM products ORDER BY price DESC;

-- by category A→Z, then price high→low inside each category
SELECT category, productName, price
FROM products
ORDER BY category ASC, price DESC;

-- the 3 most expensive products
SELECT TOP 3 productName, price
FROM products
ORDER BY price DESC;

-- paging: skip 3, take the next 3
SELECT productName, price
FROM products
ORDER BY price
OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY;`
      },
      explain: [
        { l: "2", en: "Ascending by price.", ka: "ფასით ზრდადობით." },
        { l: "5", en: "DESC reverses the order.", ka: "DESC თანმიმდევრობას აბრუნებს." },
        { l: "8-10", en: "Second sort column breaks ties within the first.", ka: "მეორე სვეტი პირველის შიგნით თანაბრებს ალაგებს." },
        { l: "13-15", en: "Sort first, then keep the top 3.", ka: "ჯერ დალაგება, შემდეგ ზედა 3-ის დატოვება." },
        { l: "18-21", en: "Page 2 of size 3 (rows 4–6).", ka: "3-ელემენტიანი მე-2 გვერდი (სტრიქონები 4–6)." }
      ],
      practice: [
        {
          task: { en: "List products alphabetically by name.", ka: "პროდუქტები სახელით ანბანურად ჩამოთვალე." },
          solution: { lang: "sql", src: `SELECT * FROM products ORDER BY productName;` }
        },
        {
          task: { en: "Show the 5 products with the most items in stock.", ka: "აჩვენე 5 პროდუქტი, რომელიც მარაგში ყველაზე მეტია." },
          solution: { lang: "sql", src: `SELECT TOP 5 productName, quantity FROM products ORDER BY quantity DESC;` }
        },
        {
          task: { en: "Show the cheapest product that is in stock (just one row).", ka: "აჩვენე ყველაზე იაფი პროდუქტი, რომელიც მარაგშია (მხოლოდ ერთი სტრიქონი)." },
          solution: { lang: "sql", src: `SELECT TOP 1 productName, price
FROM products
WHERE quantity > 0
ORDER BY price ASC;` }
        }
      ],
      tips: [
        { t: "do", en: "Always add ORDER BY when the order matters, even if the data \"looks\" sorted.", ka: "ყოველთვის დაამატე ORDER BY, როცა თანმიმდევრობას მნიშვნელობა აქვს, თუნდაც მონაცემები დალაგებულად „გამოიყურებოდეს“." },
        { t: "dont", en: "TOP without ORDER BY returns random-ish rows.", ka: "TOP ORDER BY-ის გარეშე შემთხვევით სტრიქონებს აბრუნებს." },
        { t: "note", en: "ORDER BY is the only clause that can use SELECT aliases (it runs last).", ka: "ORDER BY ერთადერთია, რომელსაც SELECT-ის alias-ების გამოყენება შეუძლია (ბოლოს სრულდება)." }
      ],
      quiz: [
        { q: { en: "The default sort direction is…", ka: "ნაგულისხმევი დალაგების მიმართულებაა…" }, a: ["ASC", "DESC"], c: 0, why: { en: "Ascending.", ka: "ზრდადობით." } },
        { q: { en: "Top 3 most expensive in SQL Server?", ka: "ტოპ 3 ყველაზე ძვირი SQL Server-ში?" }, a: ["SELECT TOP 3 … ORDER BY price DESC", "SELECT … LIMIT 3", "SELECT FIRST 3 …"], c: 0, why: { en: "LIMIT is MySQL/PostgreSQL.", ka: "LIMIT MySQL/PostgreSQL-ისაა." } },
        { q: { en: "`ORDER BY category, price DESC` sorts by price…", ka: "`ORDER BY category, price DESC` ფასით ალაგებს…" }, a: [{ en: "inside each category", ka: "თითოეული კატეგორიის შიგნით" }, { en: "first, before category", ka: "პირველ რიგში, კატეგორიამდე" }], c: 0, why: { en: "The first column has priority.", ka: "პირველ სვეტს აქვს პრიორიტეტი." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_orderby.asp" }, { t: "W3Schools: TOP", u: "https://www.w3schools.com/sql/sql_top.asp" }]
    },

    /* ---------------------------------------------------- 10 */
    {
      id: "distinct",
      title: { en: "DISTINCT", ka: "DISTINCT" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "distinct unique values duplicates count distinct",
      theory: {
        en: [
          "`SELECT DISTINCT category FROM products;` returns each value **only once**: the list of unique categories, without repeats.",
          "With several columns, DISTINCT removes rows where the **whole combination** repeats: `SELECT DISTINCT category, quantity` keeps ('Audio', 30) and ('Audio', 12) as two rows.",
          "`COUNT(DISTINCT category)` counts how many different values there are."
        ],
        ka: [
          "`SELECT DISTINCT category FROM products;` თითოეულ მნიშვნელობას **მხოლოდ ერთხელ** აბრუნებს: უნიკალური კატეგორიების სია, გამეორებების გარეშე.",
          "რამდენიმე სვეტთან DISTINCT შლის სტრიქონებს, სადაც **მთელი კომბინაცია** მეორდება: `SELECT DISTINCT category, quantity` ('Audio', 30)-ს და ('Audio', 12)-ს ორ სტრიქონად ტოვებს.",
          "`COUNT(DISTINCT category)` ითვლის, რამდენი განსხვავებული მნიშვნელობაა."
        ]
      },
      code: {
        lang: "sql",
        src: `-- every category, with repeats
SELECT category FROM products;

-- each category once
SELECT DISTINCT category FROM products;

-- unique combinations, sorted
SELECT DISTINCT category, quantity
FROM products
ORDER BY category;

-- how many different categories?
SELECT COUNT(DISTINCT category) AS categoryCount FROM products;`
      },
      explain: [
        { l: "2", en: "Without DISTINCT, Phone appears twice, Audio three times…", ka: "DISTINCT-ის გარეშე Phone ორჯერ ჩანს, Audio სამჯერ…" },
        { l: "5", en: "Duplicates removed.", ka: "დუბლიკატები მოშორებულია." },
        { l: "8-10", en: "Uniqueness is checked on both columns together.", ka: "უნიკალურობა ორივე სვეტზე ერთად მოწმდება." },
        { l: "13", en: "Count unique values only (NULL isn't counted).", ka: "მხოლოდ უნიკალური მნიშვნელობების დათვლა (NULL არ ითვლება)." }
      ],
      practice: [
        {
          task: { en: "List the cities your customers live in, each once.", ka: "ჩამოთვალე ქალაქები, სადაც მომხმარებლები ცხოვრობენ, თითოეული ერთხელ." },
          solution: { lang: "sql", src: `SELECT DISTINCT city FROM customers;` }
        },
        {
          task: { en: "How many different prices are there?", ka: "რამდენი განსხვავებული ფასია?" },
          solution: { lang: "sql", src: `SELECT COUNT(DISTINCT price) FROM products;` }
        },
        {
          task: { en: "List unique categories of products that cost more than 100, sorted Z→A.", ka: "ჩამოთვალე 100-ზე ძვირი პროდუქტების უნიკალური კატეგორიები, დალაგებული Z→A." },
          solution: { lang: "sql", src: `SELECT DISTINCT category
FROM products
WHERE price > 100
ORDER BY category DESC;` }
        }
      ],
      tips: [
        { t: "do", en: "Use DISTINCT to fill dropdown lists (all categories, all cities).", ka: "DISTINCT გამოიყენე ჩამოსაშლელი სიების შესავსებად (ყველა კატეგორია, ყველა ქალაქი)." },
        { t: "dont", en: "Don't add DISTINCT to \"fix\" duplicate rows from a wrong JOIN: fix the JOIN.", ka: "DISTINCT არასწორი JOIN-ის დუბლიკატების „გასასწორებლად“ ნუ დაამატებ: JOIN გაასწორე." },
        { t: "note", en: "DISTINCT treats all NULLs as one value.", ka: "DISTINCT ყველა NULL-ს ერთ მნიშვნელობად თვლის." }
      ],
      quiz: [
        { q: { en: "What does DISTINCT do?", ka: "რას აკეთებს DISTINCT?" }, a: [{ en: "Removes duplicate rows from the result", ka: "შედეგიდან დუბლიკატ სტრიქონებს შლის" }, { en: "Deletes duplicates from the table", ka: "ცხრილიდან დუბლიკატებს შლის" }], c: 0, why: { en: "Only the result; the table is unchanged.", ka: "მხოლოდ შედეგიდან; ცხრილი არ იცვლება." } },
        { q: { en: "With `DISTINCT a, b`, uniqueness is checked on…", ka: "`DISTINCT a, b`-ით უნიკალურობა მოწმდება…" }, a: [{ en: "the pair (a, b)", ka: "წყვილზე (a, b)" }, { en: "only a", ka: "მხოლოდ a-ზე" }], c: 0, why: { en: "The whole row.", ka: "მთელ სტრიქონზე." } },
        { q: { en: "How do you count unique categories?", ka: "როგორ დავთვალოთ უნიკალური კატეგორიები?" }, a: ["COUNT(DISTINCT category)", "DISTINCT COUNT(category)", "COUNT(category)"], c: 0, why: { en: "DISTINCT inside COUNT.", ka: "DISTINCT COUNT-ის შიგნით." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_distinct.asp" }]
    },

    /* ---------------------------------------------------- 11 */
    {
      id: "aggregates",
      title: { en: "Aggregate functions", ka: "Aggregate ფუნქციები" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "count sum avg min max aggregate alias count(*) count(column)",
      theory: {
        en: [
          "**Aggregate functions** turn many rows into **one value**:\n- `COUNT(*)`: number of rows\n- `SUM(col)`: total\n- `AVG(col)`: average\n- `MIN(col)` / `MAX(col)`: smallest / largest",
          "Give the result a name with an alias: `SELECT AVG(price) AS avgPrice FROM products;`. You can combine them with WHERE: the filter runs first, then the aggregate is calculated only over the remaining rows.",
          "`COUNT(*)` counts all rows; `COUNT(column)` counts only rows where that column is **not NULL**. Aggregates ignore NULLs (except COUNT(*)).",
          "Same idea as LINQ's `Count()`, `Sum()`, `Average()`, `Min()`, `Max()`."
        ],
        ka: [
          "**Aggregate ფუნქციები** ბევრ სტრიქონს **ერთ მნიშვნელობად** აქცევს:\n- `COUNT(*)`: სტრიქონების რაოდენობა\n- `SUM(col)`: ჯამი\n- `AVG(col)`: საშუალო\n- `MIN(col)` / `MAX(col)`: უმცირესი / უდიდესი",
          "შედეგს alias-ით სახელი მიეცი: `SELECT AVG(price) AS avgPrice FROM products;`. WHERE-სთან ერთადაც შეიძლება: ჯერ ფილტრი სრულდება, შემდეგ aggregate მხოლოდ დარჩენილ სტრიქონებზე ითვლება.",
          "`COUNT(*)` ყველა სტრიქონს ითვლის; `COUNT(column)` მხოლოდ იმ სტრიქონებს, სადაც ეს სვეტი **NULL არ არის**. Aggregate-ები NULL-ს უგულებელყოფს (COUNT(*)-ის გარდა).",
          "იგივე იდეაა, რაც LINQ-ის `Count()`, `Sum()`, `Average()`, `Min()`, `Max()`."
        ]
      },
      code: {
        lang: "sql",
        src: `SELECT COUNT(*) AS productCount FROM products;

SELECT SUM(quantity)  AS totalItems,
       AVG(price)     AS avgPrice,
       MIN(price)     AS cheapest,
       MAX(price)     AS mostExpensive
FROM products;

-- only phones: WHERE first, then the aggregate
SELECT COUNT(*) AS phones, AVG(price) AS avgPhonePrice
FROM products
WHERE category = 'Phone';

-- COUNT(*) vs COUNT(column)
SELECT COUNT(*)        AS allRows,
       COUNT(category) AS rowsWithCategory   -- Mystery Box (NULL) isn't counted
FROM products;

-- total value of the whole stock
SELECT SUM(price * quantity) AS stockValue FROM products;`
      },
      explain: [
        { l: "1", en: "How many rows the table has.", ka: "რამდენი სტრიქონი აქვს ცხრილს." },
        { l: "3-7", en: "Four aggregates in one query, each with an alias.", ka: "ოთხი aggregate ერთ მოთხოვნაში, თითოეული alias-ით." },
        { l: "10-12", en: "The aggregate is calculated only over phones.", ka: "aggregate მხოლოდ ტელეფონებზე ითვლება." },
        { l: "15-17", en: "COUNT(column) skips NULLs, so it can be smaller than COUNT(*).", ka: "COUNT(column) NULL-ებს გამოტოვებს, ამიტომ შეიძლება COUNT(*)-ზე ნაკლები იყოს." },
        { l: "20", en: "Aggregates work on calculations too.", ka: "aggregate-ები გამოთვლებზეც მუშაობს." }
      ],
      practice: [
        {
          task: { en: "What is the highest price in the Audio category?", ka: "რა არის Audio კატეგორიის უმაღლესი ფასი?" },
          solution: { lang: "sql", src: `SELECT MAX(price) AS maxAudio FROM products WHERE category = 'Audio';` }
        },
        {
          task: { en: "How many products are out of stock?", ka: "რამდენი პროდუქტი არ არის მარაგში?" },
          solution: { lang: "sql", src: `SELECT COUNT(*) AS outOfStock FROM products WHERE quantity = 0;` }
        },
        {
          task: { en: "In one query show: number of products under 100, their total quantity and their average price rounded to 2 decimals.", ka: "ერთ მოთხოვნაში აჩვენე: 100-ზე იაფი პროდუქტების რაოდენობა, მათი ჯამური რაოდენობა და საშუალო ფასი 2 ათწილადამდე დამრგვალებული." },
          solution: { lang: "sql", src: `SELECT COUNT(*) AS cheapCount,
       SUM(quantity) AS cheapItems,
       ROUND(AVG(price), 2) AS avgCheapPrice
FROM products
WHERE price < 100;` }
        }
      ],
      tips: [
        { t: "do", en: "Always alias aggregates: otherwise the column has no name.", ka: "aggregate-ებს ყოველთვის alias მიეცი: თორემ სვეტს სახელი არ ექნება." },
        { t: "dont", en: "`SELECT productName, MAX(price) FROM products` fails: mixing normal columns with aggregates needs GROUP BY.", ka: "`SELECT productName, MAX(price) FROM products` შეცდომაა: ჩვეულებრივი სვეტების aggregate-ებთან შერევას GROUP BY სჭირდება." },
        { t: "note", en: "AVG of an int column returns an int in SQL Server: use AVG(price * 1.0) for decimals.", ka: "int სვეტის AVG SQL Server-ში int-ს აბრუნებს: ათწილადებისთვის AVG(price * 1.0) გამოიყენე." }
      ],
      quiz: [
        { q: { en: "Which counts every row, even with NULLs?", ka: "რომელი ითვლის ყველა სტრიქონს, NULL-ებითაც?" }, a: ["COUNT(*)", "COUNT(category)", "SUM(*)"], c: 0, why: { en: "COUNT(col) skips NULL.", ka: "COUNT(col) NULL-ს გამოტოვებს." } },
        { q: { en: "WHERE + aggregate: which runs first?", ka: "WHERE + aggregate: რომელი სრულდება პირველი?" }, a: ["WHERE", { en: "the aggregate", ka: "aggregate" }], c: 0, why: { en: "Rows are filtered, then aggregated.", ka: "სტრიქონები იფილტრება, შემდეგ ერთიანდება." } },
        { q: { en: "Average price?", ka: "საშუალო ფასი?" }, a: ["AVG(price)", "MEAN(price)", "AVERAGE(price)"], c: 0, why: { en: "AVG in SQL.", ka: "SQL-ში AVG." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_aggregate_functions.asp" }]
    },

    /* ---------------------------------------------------- 12 */
    {
      id: "group-having",
      title: { en: "GROUP BY and HAVING", ka: "GROUP BY და HAVING" },
      from: { en: "Lectures 30, 31", ka: "ლექციები 30, 31" },
      keywords: "group by having count per category aggregate filter groups",
      theory: {
        en: [
          "`GROUP BY category` splits rows into groups by category; an aggregate is then calculated **per group**: `SELECT category, COUNT(*) FROM products GROUP BY category;` gives the number of products in each category.",
          "Rule: every column in SELECT that isn't inside an aggregate **must be in GROUP BY**. Otherwise SQL doesn't know which value to show for the group.",
          "`HAVING` filters **groups** (after grouping), while `WHERE` filters **rows** (before grouping). `HAVING COUNT(*) > 2` keeps only categories with more than 2 products.",
          "Same as LINQ's `GroupBy(b => b.Language)` + `g.Count()`."
        ],
        ka: [
          "`GROUP BY category` სტრიქონებს კატეგორიით ჯგუფებად ყოფს; შემდეგ aggregate **თითოეული ჯგუფისთვის** ითვლება: `SELECT category, COUNT(*) FROM products GROUP BY category;` თითოეულ კატეგორიაში პროდუქტების რაოდენობას იძლევა.",
          "წესი: SELECT-ის ყველა სვეტი, რომელიც aggregate-ის შიგნით არ არის, **GROUP BY-ში უნდა იყოს**. თორემ SQL-მა არ იცის, ჯგუფისთვის რომელი მნიშვნელობა აჩვენოს.",
          "`HAVING` **ჯგუფებს** ფილტრავს (დაჯგუფების შემდეგ), `WHERE` კი **სტრიქონებს** (დაჯგუფებამდე). `HAVING COUNT(*) > 2` მხოლოდ იმ კატეგორიებს ტოვებს, სადაც 2-ზე მეტი პროდუქტია.",
          "იგივეა, რაც LINQ-ის `GroupBy(b => b.Language)` + `g.Count()`."
        ]
      },
      code: {
        lang: "sql",
        src: `-- how many products per category
SELECT category, COUNT(*) AS productCount
FROM products
GROUP BY category;

-- several aggregates per group
SELECT category,
       COUNT(*)      AS items,
       AVG(price)    AS avgPrice,
       SUM(quantity) AS inStock
FROM products
GROUP BY category
ORDER BY avgPrice DESC;

-- only categories with more than 2 products
SELECT category, COUNT(*) AS productCount
FROM products
GROUP BY category
HAVING COUNT(*) > 2;

-- WHERE (rows) + HAVING (groups) together
SELECT category, SUM(quantity) AS inStock
FROM products
WHERE price > 20
GROUP BY category
HAVING SUM(quantity) >= 10;`
      },
      explain: [
        { l: "2-4", en: "One result row per category with its count.", ka: "თითო სტრიქონი თითოეული კატეგორიისთვის, რაოდენობით." },
        { l: "7-13", en: "Many aggregates per group, sorted by an alias.", ka: "ბევრი aggregate თითო ჯგუფზე, alias-ით დალაგებული." },
        { l: "19", en: "HAVING filters after grouping, on the aggregate.", ka: "HAVING დაჯგუფების შემდეგ, aggregate-ით ფილტრავს." },
        { l: "24", en: "WHERE removes cheap rows before grouping.", ka: "WHERE იაფ სტრიქონებს დაჯგუფებამდე შლის." },
        { l: "26", en: "HAVING removes small groups after grouping.", ka: "HAVING პატარა ჯგუფებს დაჯგუფების შემდეგ შლის." }
      ],
      practice: [
        {
          task: { en: "Show the most expensive price in each category.", ka: "აჩვენე თითოეული კატეგორიის უმაღლესი ფასი." },
          solution: { lang: "sql", src: `SELECT category, MAX(price) AS maxPrice
FROM products
GROUP BY category;` }
        },
        {
          task: { en: "Count customers per city, most first.", ka: "დათვალე მომხმარებლები ქალაქების მიხედვით, ყველაზე მეტი პირველი." },
          solution: { lang: "sql", src: `SELECT city, COUNT(*) AS customers
FROM customers
GROUP BY city
ORDER BY customers DESC;` }
        },
        {
          task: { en: "Show categories whose total stock value (price × quantity) is over 10 000.", ka: "აჩვენე კატეგორიები, რომელთა მარაგის ჯამური ღირებულება (ფასი × რაოდენობა) 10 000-ს აღემატება." },
          solution: { lang: "sql", src: `SELECT category, SUM(price * quantity) AS stockValue
FROM products
GROUP BY category
HAVING SUM(price * quantity) > 10000;` }
        }
      ],
      tips: [
        { t: "do", en: "Filter rows with WHERE whenever you can: fewer rows to group = faster.", ka: "სტრიქონები WHERE-ით გაფილტრე, როცა შეგიძლია: ნაკლები სტრიქონი = უფრო სწრაფი დაჯგუფება." },
        { t: "dont", en: "`WHERE COUNT(*) > 2` is an error: aggregates go in HAVING.", ka: "`WHERE COUNT(*) > 2` შეცდომაა: aggregate-ები HAVING-ში იწერება." },
        { t: "note", en: "Error \"column is invalid in the select list…\" means a column is missing from GROUP BY.", ka: "შეცდომა „column is invalid in the select list…“ ნიშნავს, რომ სვეტი GROUP BY-ში აკლია." }
      ],
      quiz: [
        { q: { en: "HAVING filters…", ka: "HAVING ფილტრავს…" }, a: [{ en: "groups, after GROUP BY", ka: "ჯგუფებს, GROUP BY-ის შემდეგ" }, { en: "rows, before grouping", ka: "სტრიქონებს, დაჯგუფებამდე" }], c: 0, why: { en: "WHERE filters rows.", ka: "WHERE სტრიქონებს ფილტრავს." } },
        { q: { en: "`SELECT category, city, COUNT(*) … GROUP BY category` fails because…", ka: "`SELECT category, city, COUNT(*) … GROUP BY category` შეცდომაა, რადგან…" }, a: [{ en: "city isn't in GROUP BY or an aggregate", ka: "city არც GROUP BY-შია და არც aggregate-ში" }, { en: "COUNT(*) is wrong", ka: "COUNT(*) არასწორია" }], c: 0, why: { en: "Every plain column must be grouped.", ka: "ყველა ჩვეულებრივი სვეტი უნდა დაჯგუფდეს." } },
        { q: { en: "Where does `COUNT(*) > 2` go?", ka: "სად იწერება `COUNT(*) > 2`?" }, a: ["HAVING", "WHERE", "ORDER BY"], c: 0, why: { en: "Conditions on aggregates.", ka: "aggregate-ების პირობები." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_groupby.asp" }, { t: "W3Schools: HAVING", u: "https://www.w3schools.com/sql/sql_having.asp" }]
    },

    /* ---------------------------------------------------- 13 */
    {
      id: "null",
      title: { en: "NULL, IS NULL, COALESCE", ka: "NULL, IS NULL, COALESCE" },
      from: { en: "Lectures 31, 32", ka: "ლექციები 31, 32" },
      keywords: "null is null is not null coalesce isnull missing value unknown",
      theory: {
        en: [
          "`NULL` means \"**no value / unknown**\". It isn't 0 and it isn't an empty string ''.",
          "Any comparison with NULL gives \"unknown\", so `WHERE category = NULL` **never** finds anything. Use `IS NULL` / `IS NOT NULL`.",
          "Calculations with NULL return NULL: `price * NULL` = NULL. That's why sums of empty groups (e.g. a customer with no orders) come out NULL.",
          "`COALESCE(a, b, …)` returns the **first non-NULL** value: `COALESCE(SUM(amount), 0)` shows 0 instead of NULL. SQL Server also has `ISNULL(a, b)` with two arguments."
        ],
        ka: [
          "`NULL` ნიშნავს „**მნიშვნელობა არ არის / უცნობია**“. ეს არც 0-ია და არც ცარიელი სტრინგი ''.",
          "NULL-თან ნებისმიერი შედარება „უცნობს“ იძლევა, ამიტომ `WHERE category = NULL` **არასდროს** არაფერს პოულობს. გამოიყენე `IS NULL` / `IS NOT NULL`.",
          "გამოთვლები NULL-ით NULL-ს აბრუნებს: `price * NULL` = NULL. ამიტომაა ცარიელი ჯგუფების ჯამები (მაგ. მომხმარებელი შეკვეთების გარეშე) NULL.",
          "`COALESCE(a, b, …)` **პირველ არა-NULL** მნიშვნელობას აბრუნებს: `COALESCE(SUM(amount), 0)` NULL-ის ნაცვლად 0-ს აჩვენებს. SQL Server-ს ასევე აქვს `ISNULL(a, b)` ორი არგუმენტით."
        ]
      },
      code: {
        lang: "sql",
        src: `-- ❌ always empty: nothing "equals" unknown
SELECT * FROM products WHERE category = NULL;

-- ✅ products without a category
SELECT * FROM products WHERE category IS NULL;

-- ✅ products that have a category
SELECT * FROM products WHERE category IS NOT NULL;

-- replace NULL with a readable value
SELECT productName,
       COALESCE(category, 'Uncategorized') AS category,
       COALESCE(quantity, 0) AS quantity
FROM products;

-- NULL in calculations
SELECT productName, price * quantity AS stockValue   -- NULL for Mystery Box
FROM products;

-- fill missing data
UPDATE products SET category = 'Other' WHERE category IS NULL;`
      },
      explain: [
        { l: "2", en: "`= NULL` never matches: a classic mistake.", ka: "`= NULL` არასდროს ემთხვევა: კლასიკური შეცდომა." },
        { l: "5", en: "IS NULL is the correct test.", ka: "IS NULL სწორი შემოწმებაა." },
        { l: "11-14", en: "COALESCE shows a fallback when the value is NULL.", ka: "COALESCE სარეზერვო მნიშვნელობას აჩვენებს, როცა მნიშვნელობა NULL-ია." },
        { l: "17-18", en: "quantity is NULL → the product is NULL too.", ka: "quantity NULL-ია → ნამრავლიც NULL-ია." },
        { l: "21", en: "Use IS NULL in UPDATE's WHERE as well.", ka: "UPDATE-ის WHERE-შიც IS NULL გამოიყენე." }
      ],
      practice: [
        {
          task: { en: "Find customers without an email.", ka: "იპოვე მომხმარებლები ელფოსტის გარეშე." },
          solution: { lang: "sql", src: `SELECT * FROM customers WHERE email IS NULL;` }
        },
        {
          task: { en: "Show every customer's city, or \"unknown\" when it's NULL.", ka: "აჩვენე ყველა მომხმარებლის ქალაქი, ან „unknown“, თუ NULL-ია." },
          solution: { lang: "sql", src: `SELECT firstName, COALESCE(city, N'unknown') AS city FROM customers;` }
        },
        {
          task: { en: "Count how many products have a NULL quantity and how many don't, in one query.", ka: "ერთ მოთხოვნაში დათვალე, რამდენ პროდუქტს აქვს NULL რაოდენობა და რამდენს არა." },
          solution: { lang: "sql", src: `SELECT COUNT(*) - COUNT(quantity) AS withoutQuantity,
       COUNT(quantity) AS withQuantity
FROM products;` },
          note: { en: "COUNT(quantity) skips NULLs, so the difference is the NULL count.", ka: "COUNT(quantity) NULL-ებს გამოტოვებს, ამიტომ სხვაობა NULL-ების რაოდენობაა." }
        }
      ],
      tips: [
        { t: "do", en: "Wrap SUM/AVG of a LEFT JOIN in COALESCE(…, 0).", ka: "LEFT JOIN-ის SUM/AVG COALESCE(…, 0)-ში მოაქციე." },
        { t: "dont", en: "`= NULL` / `<> NULL` never work.", ka: "`= NULL` / `<> NULL` არასდროს მუშაობს." },
        { t: "note", en: "Decide per column: is \"unknown\" allowed? If not, make it NOT NULL (see Constraints).", ka: "თითოეული სვეტისთვის გადაწყვიტე: „უცნობი“ დაშვებულია? თუ არა, NOT NULL გახადე (იხ. შეზღუდვები)." }
      ],
      quiz: [
        { q: { en: "How do you find rows where city is missing?", ka: "როგორ ვიპოვოთ სტრიქონები, სადაც city აკლია?" }, a: ["WHERE city IS NULL", "WHERE city = NULL", "WHERE city = ''"], c: 0, why: { en: "= NULL never matches.", ka: "= NULL არასდროს ემთხვევა." } },
        { q: { en: "`COALESCE(NULL, NULL, 5, 7)` = ?", ka: "`COALESCE(NULL, NULL, 5, 7)` = ?" }, a: ["5", "7", "NULL"], c: 0, why: { en: "First non-NULL.", ka: "პირველი არა-NULL." } },
        { q: { en: "`10 + NULL` = ?", ka: "`10 + NULL` = ?" }, a: ["NULL", "10", "0"], c: 0, why: { en: "Unknown stays unknown.", ka: "უცნობი უცნობად რჩება." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_null_values.asp" }, { t: "Microsoft Learn: COALESCE", u: "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/coalesce-transact-sql" }]
    },

    /* ---------------------------------------------------- 14 */
    {
      id: "computed-case",
      title: { en: "Calculated columns and CASE", ka: "გამოთვლილი სვეტები და CASE" },
      from: { en: "Lectures 30, 31", ka: "ლექციები 30, 31" },
      keywords: "calculated column computed expression case when then else end label",
      theory: {
        en: [
          "A SELECT can contain **calculations**: `price * quantity AS totalValue`. The column exists only in the result; the table isn't changed.",
          "`CASE` is SQL's if/else: it returns a value depending on conditions:\n`CASE WHEN amount < 100 THEN 'Low' WHEN amount BETWEEN 100 AND 500 THEN 'Medium' ELSE 'High' END AS PriceLevel`",
          "Conditions are checked **top to bottom**; the first true one wins. `ELSE` is optional: without it, rows that match nothing get NULL. Always end with `END`.",
          "CASE can be used in SELECT, ORDER BY, and inside aggregates: `SUM(CASE WHEN quantity = 0 THEN 1 ELSE 0 END)` counts out-of-stock products."
        ],
        ka: [
          "SELECT შეიძლება შეიცავდეს **გამოთვლებს**: `price * quantity AS totalValue`. სვეტი მხოლოდ შედეგში არსებობს; ცხრილი არ იცვლება.",
          "`CASE` SQL-ის if/else-ია: პირობების მიხედვით მნიშვნელობას აბრუნებს:\n`CASE WHEN amount < 100 THEN 'Low' WHEN amount BETWEEN 100 AND 500 THEN 'Medium' ELSE 'High' END AS PriceLevel`",
          "პირობები მოწმდება **ზემოდან ქვემოთ**; პირველი ჭეშმარიტი იმარჯვებს. `ELSE` არჩევითია: მის გარეშე სტრიქონები, რომლებიც არაფერს ემთხვევა, NULL-ს იღებს. ყოველთვის `END`-ით დაასრულე.",
          "CASE შეიძლება გამოიყენო SELECT-ში, ORDER BY-ში და aggregate-ების შიგნით: `SUM(CASE WHEN quantity = 0 THEN 1 ELSE 0 END)` მარაგში არარსებულ პროდუქტებს ითვლის."
        ]
      },
      code: {
        lang: "sql",
        src: `-- calculated column
SELECT productName, price, quantity,
       price * quantity AS totalValue
FROM products;

-- CASE: a label for each row
SELECT productName, price,
       CASE
           WHEN price < 100 THEN 'Low'
           WHEN price BETWEEN 100 AND 500 THEN 'Medium'
           WHEN price > 500 THEN 'High'
       END AS PriceLevel
FROM products;

-- CASE with ELSE, for stock status
SELECT productName,
       CASE WHEN quantity = 0 THEN 'Out of stock'
            WHEN quantity < 10 THEN 'Few left'
            ELSE 'In stock'
       END AS stockStatus
FROM products;

-- CASE inside an aggregate
SELECT SUM(CASE WHEN quantity = 0 THEN 1 ELSE 0 END) AS outOfStockCount
FROM products;`
      },
      explain: [
        { l: "3", en: "A new column calculated from two others.", ka: "ორი სხვა სვეტიდან გამოთვლილი ახალი სვეტი." },
        { l: "8-12", en: "Top-to-bottom checks; END closes CASE; the alias names the column.", ka: "შემოწმება ზემოდან ქვემოთ; END ხურავს CASE-ს; alias სვეტს ასახელებს." },
        { l: "17-20", en: "ELSE catches everything else.", ka: "ELSE ყველაფერ დანარჩენს იჭერს." },
        { l: "24", en: "Turn each row into 1 or 0, then sum.", ka: "თითოეული სტრიქონი 1-ად ან 0-ად იქცევა, შემდეგ ჯამდება." }
      ],
      practice: [
        {
          task: { en: "Show each product with its price after a 10% discount.", ka: "აჩვენე თითოეული პროდუქტი ფასით 10%-იანი ფასდაკლების შემდეგ." },
          solution: { lang: "sql", src: `SELECT productName, price, price * 0.9 AS discounted FROM products;` }
        },
        {
          task: { en: "Label products as 'Mobile' for Phone/Tablet and 'Other' for everything else.", ka: "პროდუქტებს მიანიჭე 'Mobile' Phone/Tablet-ისთვის და 'Other' დანარჩენისთვის." },
          solution: { lang: "sql", src: `SELECT productName,
       CASE WHEN category IN ('Phone', 'Tablet') THEN 'Mobile' ELSE 'Other' END AS type
FROM products;` }
        },
        {
          task: { en: "Count products per PriceLevel (Low/Medium/High).", ka: "დათვალე პროდუქტები PriceLevel-ის მიხედვით (Low/Medium/High)." },
          solution: { lang: "sql", src: `SELECT CASE WHEN price < 100 THEN 'Low'
            WHEN price <= 500 THEN 'Medium'
            ELSE 'High' END AS PriceLevel,
       COUNT(*) AS products
FROM products
GROUP BY CASE WHEN price < 100 THEN 'Low'
              WHEN price <= 500 THEN 'Medium'
              ELSE 'High' END;` },
          note: { en: "GROUP BY can't see the alias, so the CASE is repeated.", ka: "GROUP BY alias-ს ვერ ხედავს, ამიტომ CASE მეორდება." }
        }
      ],
      tips: [
        { t: "do", en: "Order WHEN branches from most specific to most general.", ka: "WHEN განშტოებები ყველაზე კონკრეტულიდან ყველაზე ზოგადისკენ დაალაგე." },
        { t: "dont", en: "Forgetting END gives a syntax error.", ka: "END-ის დავიწყება სინტაქსურ შეცდომას იძლევა." },
        { t: "note", en: "CASE in SQL ≈ the ternary `? :` in C# (b.Year < 1950 ? \"Classic\" : \"Modern\").", ka: "CASE SQL-ში ≈ C#-ის ternary `? :` (b.Year < 1950 ? \"Classic\" : \"Modern\")." }
      ],
      quiz: [
        { q: { en: "A row matches no WHEN and there's no ELSE. Result?", ka: "სტრიქონი არც ერთ WHEN-ს არ ემთხვევა და ELSE არ არის. შედეგი?" }, a: ["NULL", { en: "an error", ka: "შეცდომა" }, "0"], c: 0, why: { en: "ELSE defaults to NULL.", ka: "ELSE-ის ნაცვლად NULL." } },
        { q: { en: "If two WHENs are true, which is used?", ka: "თუ ორი WHEN ჭეშმარიტია, რომელი გამოიყენება?" }, a: [{ en: "The first one", ka: "პირველი" }, { en: "The last one", ka: "ბოლო" }], c: 0, why: { en: "Top to bottom.", ka: "ზემოდან ქვემოთ." } },
        { q: { en: "Does `price * quantity AS total` add a column to the table?", ka: "`price * quantity AS total` ცხრილს სვეტს ამატებს?" }, a: [{ en: "No, only to the result", ka: "არა, მხოლოდ შედეგს" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "SELECT doesn't change tables.", ka: "SELECT ცხრილებს არ ცვლის." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_case.asp" }]
    },

    /* ---------------------------------------------------- 15 */
    {
      id: "update",
      title: { en: "UPDATE", ka: "UPDATE" },
      from: { en: "Lectures 30, 31, 32", ka: "ლექციები 30, 31, 32" },
      keywords: "update set where change rows stock price increase",
      theory: {
        en: [
          "`UPDATE table SET column = value WHERE condition;` changes existing rows. Several columns at once: `SET price = 899, quantity = 20`.",
          "The new value can be based on the old one: `SET price = price * 1.10` (+10%), `SET stock = stock - 12`.",
          "⚠️ **Without WHERE, every row changes!** `UPDATE products SET price = 0;` sets the price of the whole table to 0.",
          "Safe habit: first run a `SELECT` with the same WHERE and check exactly which rows it returns, then turn it into an UPDATE."
        ],
        ka: [
          "`UPDATE ცხრილი SET სვეტი = მნიშვნელობა WHERE პირობა;` არსებულ სტრიქონებს ცვლის. რამდენიმე სვეტი ერთდროულად: `SET price = 899, quantity = 20`.",
          "ახალი მნიშვნელობა შეიძლება ძველს ეყრდნობოდეს: `SET price = price * 1.10` (+10%), `SET stock = stock - 12`.",
          "⚠️ **WHERE-ის გარეშე ყველა სტრიქონი იცვლება!** `UPDATE products SET price = 0;` მთელ ცხრილს ფასს 0-ზე აყენებს.",
          "უსაფრთხო ჩვევა: ჯერ იმავე WHERE-ით `SELECT` გაუშვი და ზუსტად შეამოწმე, რომელ სტრიქონებს აბრუნებს, შემდეგ UPDATE-ად გადააკეთე."
        ]
      },
      code: {
        lang: "sql",
        src: `-- 1. check first
SELECT productName, price FROM products WHERE category = 'Phone';

-- 2. then update the same rows: phones +10%
UPDATE products
SET price = price * 1.10
WHERE category = 'Phone';

-- several columns, one row
UPDATE products
SET price = 1199.00, quantity = 7
WHERE productName = 'MacBook Air';

-- relative change: 12 bottles sold
UPDATE products
SET quantity = quantity - 12
WHERE id = 7;

-- order statuses
UPDATE orders SET status = 'Shipped' WHERE status = 'New';

-- ❌ DANGER: no WHERE → every product becomes 0
-- UPDATE products SET price = 0;`
      },
      explain: [
        { l: "2", en: "See which rows will be affected.", ka: "ნახე, რომელ სტრიქონებს შეეხება." },
        { l: "5-7", en: "Same WHERE, now changing the price based on the old price.", ka: "იგივე WHERE, ახლა ფასი ძველის მიხედვით იცვლება." },
        { l: "10-12", en: "Two columns, comma-separated.", ka: "ორი სვეტი, მძიმით გამოყოფილი." },
        { l: "15-17", en: "Subtract from the current value; filter by the primary key.", ka: "მიმდინარე მნიშვნელობიდან გამოკლება; ფილტრი primary key-ით." },
        { l: "23", en: "Without WHERE the whole table is changed.", ka: "WHERE-ის გარეშე მთელი ცხრილი იცვლება." }
      ],
      practice: [
        {
          task: { en: "Set the quantity of 'Smart Watch' to 25.", ka: "'Smart Watch'-ის რაოდენობა 25-ზე დააყენე." },
          solution: { lang: "sql", src: `UPDATE products SET quantity = 25 WHERE productName = 'Smart Watch';` }
        },
        {
          task: { en: "Give all Audio products a 15% discount.", ka: "ყველა Audio პროდუქტს 15%-იანი ფასდაკლება გაუკეთე." },
          solution: { lang: "sql", src: `UPDATE products SET price = price * 0.85 WHERE category = 'Audio';` }
        },
        {
          task: { en: "Customers who registered before 2025 and have no email: mark them inactive (isActive = 0).", ka: "2025-მდე დარეგისტრირებული მომხმარებლები ელფოსტის გარეშე: მონიშნე არააქტიურად (isActive = 0)." },
          solution: { lang: "sql", src: `SELECT * FROM customers
WHERE registrationDate < '2025-01-01' AND email IS NULL;   -- check

UPDATE customers
SET isActive = 0
WHERE registrationDate < '2025-01-01' AND email IS NULL;` }
        }
      ],
      tips: [
        { t: "do", en: "Write the WHERE first, then go back and write UPDATE … SET.", ka: "ჯერ WHERE დაწერე, შემდეგ დაბრუნდი და UPDATE … SET დაწერე." },
        { t: "dont", en: "Never run an UPDATE without WHERE unless you really mean \"all rows\".", ka: "UPDATE WHERE-ის გარეშე არასდროს გაუშვა, თუ ნამდვილად „ყველა სტრიქონს“ არ გულისხმობ." },
        { t: "note", en: "SSMS shows \"(n rows affected)\": check that n is what you expected.", ka: "SSMS აჩვენებს „(n rows affected)“: შეამოწმე, რომ n მოსალოდნელია." }
      ],
      quiz: [
        { q: { en: "What happens with `UPDATE products SET price = 0;`?", ka: "რა ხდება `UPDATE products SET price = 0;`-ით?" }, a: [{ en: "Every row's price becomes 0", ka: "ყველა სტრიქონის ფასი 0 ხდება" }, { en: "An error", ka: "შეცდომა" }, { en: "Nothing", ka: "არაფერი" }], c: 0, why: { en: "No WHERE = all rows.", ka: "WHERE-ის გარეშე = ყველა სტრიქონი." } },
        { q: { en: "+10% to price?", ka: "+10% ფასზე?" }, a: ["SET price = price * 1.10", "SET price + 10%", "SET price = 10%"], c: 0, why: { en: "Based on the old value.", ka: "ძველ მნიშვნელობაზე დაყრდნობით." } },
        { q: { en: "How do you change two columns?", ka: "როგორ შევცვალოთ ორი სვეტი?" }, a: ["SET a = 1, b = 2", "SET a = 1 AND b = 2", "SET a = 1; SET b = 2"], c: 0, why: { en: "Comma-separated.", ka: "მძიმით." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_update.asp" }]
    },

    /* ---------------------------------------------------- 16 */
    {
      id: "delete",
      title: { en: "DELETE", ka: "DELETE" },
      from: { en: "Lectures 30, 31, 32", ka: "ლექციები 30, 31, 32" },
      keywords: "delete from where truncate remove rows foreign key order",
      theory: {
        en: [
          "`DELETE FROM table WHERE condition;` removes rows. As with UPDATE: **without WHERE every row is deleted**.",
          "Check first: run `SELECT * FROM products WHERE quantity = 0;`, look at the rows, then change `SELECT *` to `DELETE`.",
          "With foreign keys (next lessons), you can't delete a parent row that children still point to: delete the **children first** (orders), then the parent (customer). A customer without orders can be deleted directly.",
          "`TRUNCATE TABLE products;` empties the whole table quickly and resets identity; DELETE keeps the identity counter."
        ],
        ka: [
          "`DELETE FROM ცხრილი WHERE პირობა;` სტრიქონებს შლის. როგორც UPDATE-ში: **WHERE-ის გარეშე ყველა სტრიქონი იშლება**.",
          "ჯერ შეამოწმე: გაუშვი `SELECT * FROM products WHERE quantity = 0;`, ნახე სტრიქონები, შემდეგ `SELECT *` შეცვალე `DELETE`-ით.",
          "foreign key-ებთან (შემდეგი გაკვეთილები) ვერ წაშლი მშობელ სტრიქონს, რომელზეც შვილები ჯერ კიდევ მიუთითებენ: ჯერ **შვილები** წაშალე (orders), შემდეგ მშობელი (customer). მომხმარებელი შეკვეთების გარეშე პირდაპირ იშლება.",
          "`TRUNCATE TABLE products;` მთელ ცხრილს სწრაფად ასუფთავებს და identity-ს ანულებს; DELETE identity-ს მთვლელს ინარჩუნებს."
        ]
      },
      code: {
        lang: "sql",
        src: `-- 1. look first
SELECT * FROM products WHERE quantity = 0;

-- 2. same WHERE, now delete
DELETE FROM products WHERE quantity = 0;

-- cancelled orders
DELETE FROM orders WHERE status = 'Cancelled';

-- deleting a customer who has orders: children first, then the parent
DELETE FROM orders WHERE customer_id = 3;
DELETE FROM customers WHERE customer_id = 3;

-- a customer without orders can be deleted directly
DELETE FROM customers WHERE customer_id = 6;

-- ❌ DANGER: no WHERE → the table is emptied
-- DELETE FROM products;

-- empty a table completely and reset identity
-- TRUNCATE TABLE products;`
      },
      explain: [
        { l: "2", en: "Preview the rows that would be removed.", ka: "იმ სტრიქონების გადახედვა, რომლებიც წაიშლება." },
        { l: "5", en: "Delete exactly those rows.", ka: "ზუსტად ამ სტრიქონების წაშლა." },
        { l: "11-12", en: "Orders reference the customer, so they go first.", ka: "შეკვეთები მომხმარებელს მიუთითებენ, ამიტომ ისინი პირველი იშლება." },
        { l: "15", en: "No child rows: no foreign key error.", ka: "შვილი სტრიქონები არ არის: foreign key შეცდომა არ არის." },
        { l: "18", en: "Without WHERE every row is gone.", ka: "WHERE-ის გარეშე ყველა სტრიქონი ქრება." }
      ],
      practice: [
        {
          task: { en: "Delete the product called 'Mystery Box'.", ka: "წაშალე პროდუქტი 'Mystery Box'." },
          solution: { lang: "sql", src: `DELETE FROM products WHERE productName = 'Mystery Box';` }
        },
        {
          task: { en: "Delete all inactive customers who registered before 2024 (check with SELECT first).", ka: "წაშალე ყველა არააქტიური მომხმარებელი, რომელიც 2024-მდე დარეგისტრირდა (ჯერ SELECT-ით შეამოწმე)." },
          solution: { lang: "sql", src: `SELECT * FROM customers WHERE isActive = 0 AND registrationDate < '2024-01-01';
DELETE FROM customers WHERE isActive = 0 AND registrationDate < '2024-01-01';` }
        },
        {
          task: { en: "You get \"The DELETE statement conflicted with the REFERENCE constraint\" when deleting customer 2. Why, and how do you fix it?", ka: "მომხმარებელ 2-ის წაშლისას მიიღე „The DELETE statement conflicted with the REFERENCE constraint“. რატომ და როგორ გაასწორებ?" },
          solution: { lang: "sql", src: `DELETE FROM orders WHERE customer_id = 2;
DELETE FROM customers WHERE customer_id = 2;` },
          note: { en: "Orders still point to customer 2; delete (or reassign) them first.", ka: "შეკვეთები ჯერ კიდევ მომხმარებელ 2-ზე მიუთითებენ; ჯერ ისინი წაშალე (ან სხვას მიაკუთვნე)." }
        }
      ],
      tips: [
        { t: "do", en: "SELECT → check → DELETE. Every time.", ka: "SELECT → შემოწმება → DELETE. ყოველ ჯერზე." },
        { t: "dont", en: "There's no \"undo\" in SQL by default: a wrong DELETE is permanent (unless inside a transaction).", ka: "SQL-ში ნაგულისხმევად „undo“ არ არის: არასწორი DELETE სამუდამოა (თუ ტრანზაქციაში არ არის)." },
        { t: "note", en: "Order: insert parents first; delete children first.", ka: "თანმიმდევრობა: ჯერ მშობლების ჩასმა; ჯერ შვილების წაშლა." }
      ],
      quiz: [
        { q: { en: "`DELETE FROM products;` deletes…", ka: "`DELETE FROM products;` შლის…" }, a: [{ en: "all rows", ka: "ყველა სტრიქონს" }, { en: "the table itself", ka: "თავად ცხრილს" }, { en: "nothing", ka: "არაფერს" }], c: 0, why: { en: "DROP TABLE removes the table.", ka: "ცხრილს DROP TABLE შლის." } },
        { q: { en: "A customer has orders (FK). What do you delete first?", ka: "მომხმარებელს შეკვეთები აქვს (FK). რას შლი პირველს?" }, a: [{ en: "The orders", ka: "შეკვეთებს" }, { en: "The customer", ka: "მომხმარებელს" }], c: 0, why: { en: "Children before parents.", ka: "შვილები მშობლებამდე." } },
        { q: { en: "Which resets the identity counter?", ka: "რომელი ანულებს identity მთვლელს?" }, a: ["TRUNCATE TABLE", "DELETE FROM"], c: 0, why: { en: "DELETE keeps it.", ka: "DELETE ინარჩუნებს." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_delete.asp" }]
    },

    /* ---------------------------------------------------- 17 */
    {
      id: "insert-select",
      title: { en: "INSERT ... SELECT", ka: "INSERT ... SELECT" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "insert into select copy rows from another table select into",
      theory: {
        en: [
          "`INSERT INTO target (cols) SELECT … FROM source WHERE …;` copies the **result of a query** into a table. No VALUES: the SELECT supplies the rows.",
          "The SELECT's columns must match the target columns in **number, order and type**. You can add constants too: `SELECT DISTINCT category, 'product category'`.",
          "Typical uses: fill a lookup table (all distinct categories), archive old rows, copy a filtered subset (expensive products) into another table.",
          "SQL Server shortcut: `SELECT … INTO newTable FROM …` creates the new table and fills it in one step."
        ],
        ka: [
          "`INSERT INTO target (cols) SELECT … FROM source WHERE …;` **მოთხოვნის შედეგს** ცხრილში აკოპირებს. VALUES არ არის: სტრიქონებს SELECT აწვდის.",
          "SELECT-ის სვეტები სამიზნე სვეტებს **რაოდენობით, თანმიმდევრობითა და ტიპით** უნდა ემთხვეოდეს. მუდმივების დამატებაც შეიძლება: `SELECT DISTINCT category, 'product category'`.",
          "ტიპური გამოყენება: საცნობარო ცხრილის შევსება (ყველა უნიკალური კატეგორია), ძველი სტრიქონების დაარქივება, გაფილტრული ნაწილის (ძვირი პროდუქტები) სხვა ცხრილში კოპირება.",
          "SQL Server-ის მალსახმობი: `SELECT … INTO newTable FROM …` ახალ ცხრილს ქმნის და ერთი ნაბიჯით ავსებს."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE TABLE categories (
    id int identity primary key,
    name varchar(100),
    description varchar(200)
);

-- every distinct category, plus a constant description
INSERT INTO categories (name, description)
SELECT DISTINCT category, 'product category'
FROM products
WHERE category IS NOT NULL;

CREATE TABLE expensiveProducts (
    productName varchar(150),
    price decimal(10, 2)
);

-- copy only the rows that match
INSERT INTO expensiveProducts (productName, price)
SELECT productName, price
FROM products
WHERE price > 500;

-- SQL Server: create + fill in one step
SELECT productName, quantity
INTO outOfStock
FROM products
WHERE quantity = 0;`
      },
      explain: [
        { l: "8-11", en: "The SELECT supplies the rows; 'product category' is the same for each.", ka: "სტრიქონებს SELECT აწვდის; 'product category' ყველასთვის ერთნაირია." },
        { l: "19-22", en: "Copy only products over 500.", ka: "მხოლოდ 500-ზე ძვირი პროდუქტების კოპირება." },
        { l: "25-28", en: "SELECT INTO creates outOfStock automatically.", ka: "SELECT INTO outOfStock-ს ავტომატურად ქმნის." }
      ],
      practice: [
        {
          task: { en: "Copy all phones into an existing table `phones (productName, price)`.", ka: "ყველა ტელეფონი არსებულ ცხრილში `phones (productName, price)` დააკოპირე." },
          solution: { lang: "sql", src: `INSERT INTO phones (productName, price)
SELECT productName, price FROM products WHERE category = 'Phone';` }
        },
        {
          task: { en: "Create `cityList` with SELECT INTO containing each distinct customer city.", ka: "SELECT INTO-თი შექმენი `cityList`, რომელიც მომხმარებლების თითოეულ უნიკალურ ქალაქს შეიცავს." },
          solution: { lang: "sql", src: `SELECT DISTINCT city INTO cityList FROM customers;` }
        },
        {
          task: { en: "Archive orders older than 2025 into `ordersArchive` (same columns), then delete them from `orders`.", ka: "2025-ზე ძველი შეკვეთები `ordersArchive`-ში (იგივე სვეტები) დაარქივე, შემდეგ `orders`-იდან წაშალე." },
          solution: { lang: "sql", src: `INSERT INTO ordersArchive (orderId, customerId, orderDate, amount, status)
SELECT orderId, customerId, orderDate, amount, status
FROM orders
WHERE orderDate < '2025-01-01';

DELETE FROM orders WHERE orderDate < '2025-01-01';` },
          note: { en: "If ordersArchive.orderId is identity, turn IDENTITY_INSERT on first, or don't make it identity.", ka: "თუ ordersArchive.orderId identity-ა, ჯერ IDENTITY_INSERT ჩართე, ან identity ნუ გახდი." }
        }
      ],
      tips: [
        { t: "do", en: "Always list the target columns explicitly.", ka: "სამიზნე სვეტები ყოველთვის მკაფიოდ ჩამოთვალე." },
        { t: "dont", en: "Don't write VALUES together with SELECT.", ka: "VALUES SELECT-თან ერთად ნუ დაწერ." },
        { t: "note", en: "SELECT INTO fails if the target table already exists.", ka: "SELECT INTO შეცდომას იძლევა, თუ სამიზნე ცხრილი უკვე არსებობს." }
      ],
      quiz: [
        { q: { en: "INSERT … SELECT gets its rows from…", ka: "INSERT … SELECT სტრიქონებს იღებს…" }, a: [{ en: "a query result", ka: "მოთხოვნის შედეგიდან" }, { en: "VALUES", ka: "VALUES-იდან" }], c: 0, why: { en: "No VALUES needed.", ka: "VALUES არ სჭირდება." } },
        { q: { en: "The SELECT's columns must match the target's…", ka: "SELECT-ის სვეტები სამიზნეს უნდა ემთხვეოდეს…" }, a: [{ en: "count, order and type", ka: "რაოდენობით, თანმიმდევრობითა და ტიპით" }, { en: "names only", ka: "მხოლოდ სახელებით" }], c: 0, why: { en: "Matched by position.", ka: "პოზიციით ემთხვევა." } },
        { q: { en: "Which creates a new table from a query?", ka: "რომელი ქმნის ახალ ცხრილს მოთხოვნიდან?" }, a: ["SELECT … INTO newTable", "INSERT INTO … SELECT"], c: 0, why: { en: "INSERT needs an existing table.", ka: "INSERT-ს არსებული ცხრილი სჭირდება." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_insert_into_select.asp" }]
    },

    /* ---------------------------------------------------- 18 */
    {
      id: "constraints",
      title: { en: "Constraints", ka: "შეზღუდვები (Constraints)" },
      from: { en: "Lecture 31", ka: "ლექცია 31" },
      keywords: "constraint not null unique default check getdate primary key data integrity",
      theory: {
        en: [
          "**Constraints** are rules the database enforces on every INSERT/UPDATE, so wrong data can't get in:\n- `PRIMARY KEY`: unique + not null identifier\n- `NOT NULL`: the value is required\n- `UNIQUE`: no duplicates (e.g. email)\n- `DEFAULT value`: used when no value is given\n- `CHECK (condition)`: the value must satisfy a rule, e.g. `CHECK (amount > 0)`\n- `FOREIGN KEY`: a link to another table (next lesson)",
          "`DEFAULT GETDATE()` fills the current date automatically; `DEFAULT 1` for `isActive bit` makes new customers active.",
          "If a constraint is violated, the statement fails with an error and nothing is changed. That's the database protecting itself, like encapsulation protects an object in C#."
        ],
        ka: [
          "**Constraints** წესებია, რომლებსაც ბაზა ყოველ INSERT/UPDATE-ზე ამოწმებს, რომ არასწორი მონაცემი ვერ შევიდეს:\n- `PRIMARY KEY`: უნიკალური + not null იდენტიფიკატორი\n- `NOT NULL`: მნიშვნელობა სავალდებულოა\n- `UNIQUE`: დუბლიკატები არ შეიძლება (მაგ. ელფოსტა)\n- `DEFAULT value`: გამოიყენება, როცა მნიშვნელობა არ არის მითითებული\n- `CHECK (პირობა)`: მნიშვნელობა წესს უნდა აკმაყოფილებდეს, მაგ. `CHECK (amount > 0)`\n- `FOREIGN KEY`: კავშირი სხვა ცხრილთან (შემდეგი გაკვეთილი)",
          "`DEFAULT GETDATE()` მიმდინარე თარიღს ავტომატურად წერს; `DEFAULT 1` `isActive bit`-ისთვის ახალ მომხმარებლებს აქტიურს ხდის.",
          "თუ შეზღუდვა ირღვევა, ბრძანება შეცდომით სრულდება და არაფერი იცვლება. ეს ბაზა საკუთარ თავს იცავს, ისევე როგორც ენკაფსულაცია იცავს ობიექტს C#-ში."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE TABLE customers (
    customerId int identity primary key,
    firstName nvarchar(50) not null,
    lastName nvarchar(50) not null,
    city nvarchar(50),
    email nvarchar(100) unique,
    registrationDate date default getdate(),
    isActive bit default 1
);

INSERT INTO customers (firstName, lastName, city, email)
VALUES (N'ნინო', N'ბერიძე', N'თბილისი', 'nino@mail.ge');
-- registrationDate = today, isActive = 1 automatically

-- ❌ NOT NULL: lastName is missing
-- INSERT INTO customers (firstName) VALUES (N'საბა');

-- ❌ UNIQUE: same email again
-- INSERT INTO customers (firstName, lastName, email) VALUES (N'ანა', N'კაპანაძე', 'nino@mail.ge');

CREATE TABLE payments (
    paymentId int identity primary key,
    amount decimal(10, 2) check (amount > 0),
    status nvarchar(20) default 'New'
);
-- ❌ CHECK: INSERT INTO payments (amount) VALUES (-5);`
      },
      explain: [
        { l: "3-4", en: "Names are required.", ka: "სახელები სავალდებულოა." },
        { l: "6", en: "Two customers can't share an email.", ka: "ორ მომხმარებელს ერთი ელფოსტა არ შეიძლება ჰქონდეს." },
        { l: "7-8", en: "Defaults: today's date and active.", ka: "ნაგულისხმევები: დღევანდელი თარიღი და აქტიური." },
        { l: "11-13", en: "We skip the defaulted columns; the database fills them.", ka: "ნაგულისხმევიან სვეტებს ვტოვებთ; ბაზა ავსებს." },
        { l: "23-24", en: "CHECK rejects zero or negative amounts; status defaults to 'New'.", ka: "CHECK ნულოვან ან უარყოფით თანხას უარყოფს; status-ის ნაგულისხმევი 'New'-ა." }
      ],
      practice: [
        {
          task: { en: "Create `employees`: id (PK identity), fullName required, email unique, salary > 0, hiredOn defaults to today.", ka: "შექმენი `employees`: id (PK identity), fullName სავალდებულო, email უნიკალური, salary > 0, hiredOn ნაგულისხმევად დღეს." },
          solution: { lang: "sql", src: `CREATE TABLE employees (
    id int identity primary key,
    fullName nvarchar(100) not null,
    email nvarchar(100) unique,
    salary decimal(10, 2) check (salary > 0),
    hiredOn date default getdate()
);` }
        },
        {
          task: { en: "Add a CHECK so a product's quantity can't be negative.", ka: "დაამატე CHECK, რომ პროდუქტის რაოდენობა უარყოფითი ვერ იყოს." },
          solution: { lang: "sql", src: `ALTER TABLE products ADD CONSTRAINT CK_products_quantity CHECK (quantity >= 0);` }
        },
        {
          task: { en: "Create `users` where age must be between 18 and 100 and role is one of 'user', 'admin' (default 'user').", ka: "შექმენი `users`, სადაც age 18-სა და 100-ს შორის უნდა იყოს, role კი 'user'-ი ან 'admin'-ი (ნაგულისხმევად 'user')." },
          solution: { lang: "sql", src: `CREATE TABLE users (
    id int identity primary key,
    userName nvarchar(50) not null unique,
    age int check (age between 18 and 100),
    role varchar(10) default 'user' check (role in ('user', 'admin'))
);` }
        }
      ],
      tips: [
        { t: "do", en: "Put rules in the database too, not only in C#/Angular: data stays correct whatever app writes it.", ka: "წესები ბაზაშიც ჩადე, და არა მხოლოდ C#/Angular-ში: მონაცემები სწორი რჩება, რომელი აპლიკაციაც არ უნდა წერდეს." },
        { t: "dont", en: "UNIQUE on a nullable column in SQL Server allows only ONE NULL.", ka: "UNIQUE nullable სვეტზე SQL Server-ში მხოლოდ ერთ NULL-ს უშვებს." },
        { t: "note", en: "Named constraints (CONSTRAINT CK_name CHECK …) give clearer error messages and are easier to drop.", ka: "დასახელებული შეზღუდვები (CONSTRAINT CK_name CHECK …) უფრო გასაგებ შეცდომებს იძლევა და ადვილად იშლება." }
      ],
      quiz: [
        { q: { en: "Which constraint prevents duplicate emails?", ka: "რომელი შეზღუდვა კრძალავს ელფოსტის დუბლიკატებს?" }, a: ["UNIQUE", "NOT NULL", "DEFAULT"], c: 0, why: { en: "UNIQUE = no repeats.", ka: "UNIQUE = გამეორება არ შეიძლება." } },
        { q: { en: "`DEFAULT getdate()` means…", ka: "`DEFAULT getdate()` ნიშნავს…" }, a: [{ en: "today's date if none is given", ka: "დღევანდელ თარიღს, თუ სხვა არ არის მითითებული" }, { en: "the date can't change", ka: "თარიღი ვერ შეიცვლება" }], c: 0, why: { en: "Used only when the value is omitted.", ka: "გამოიყენება მხოლოდ მნიშვნელობის გამოტოვებისას." } },
        { q: { en: "What does `CHECK (amount > 0)` do on `amount = -5`?", ka: "რას აკეთებს `CHECK (amount > 0)` `amount = -5`-ზე?" }, a: [{ en: "Rejects the row with an error", ka: "სტრიქონს შეცდომით უარყოფს" }, { en: "Stores 0", ka: "0-ს ინახავს" }], c: 0, why: { en: "The insert fails.", ka: "ჩასმა ვერ ხერხდება." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_constraints.asp" }]
    },

    /* ---------------------------------------------------- 19 */
    {
      id: "foreign-key",
      title: { en: "FOREIGN KEY and one-to-many", ka: "FOREIGN KEY და one-to-many" },
      from: { en: "Lectures 31, 32", ka: "ლექციები 31, 32" },
      keywords: "foreign key references one-to-many parent child relationship referential integrity",
      theory: {
        en: [
          "A **foreign key** is a column that points to the primary key of another table: `customerId int foreign key references customers(customerId)`. This links the two tables.",
          "**One-to-many**: one customer can have many orders, but every order belongs to one customer. The foreign key always goes in the \"many\" side (orders).",
          "The database checks the link: you can't create an order for a customer that doesn't exist, and you can't delete a customer while orders still point to them. This is called **referential integrity**.",
          "Order of work: create the parent table first (customers), then the child (orders); insert parents first; delete children first."
        ],
        ka: [
          "**Foreign key** სვეტია, რომელიც სხვა ცხრილის primary key-ზე მიუთითებს: `customerId int foreign key references customers(customerId)`. ეს ორ ცხრილს აკავშირებს.",
          "**One-to-many**: ერთ მომხმარებელს შეიძლება ბევრი შეკვეთა ჰქონდეს, მაგრამ თითოეული შეკვეთა ერთ მომხმარებელს ეკუთვნის. foreign key ყოველთვის „ბევრის“ მხარესაა (orders).",
          "ბაზა კავშირს ამოწმებს: ვერ შექმნი შეკვეთას არარსებული მომხმარებლისთვის და ვერ წაშლი მომხმარებელს, სანამ შეკვეთები მასზე მიუთითებს. ამას **referential integrity** ჰქვია.",
          "მუშაობის თანმიმდევრობა: ჯერ მშობელი ცხრილი შექმენი (customers), შემდეგ შვილი (orders); ჯერ მშობლები ჩასვი; ჯერ შვილები წაშალე."
        ]
      },
      code: {
        lang: "sql",
        src: `-- parent
CREATE TABLE customers (
    customerId int identity primary key,
    firstName nvarchar(50) not null,
    city nvarchar(50)
);

-- child: many orders → one customer
CREATE TABLE orders (
    orderId int identity primary key,
    customerId int foreign key references customers(customerId),
    orderDate date not null,
    amount decimal(10, 2) check (amount > 0),
    category nvarchar(50),
    status nvarchar(20) default 'New'
);

INSERT INTO customers (firstName, city)
VALUES (N'ნინო', N'თბილისი'), (N'საბა', N'ბათუმი'), (N'მარიამი', N'ქუთაისი');

INSERT INTO orders (customerId, orderDate, amount, category)
VALUES (1, '2026-03-01', 120.00, N'ტექნიკა'),
       (1, '2026-03-05', 45.50,  N'წიგნები'),
       (2, '2026-03-07', 780.00, N'ტექნიკა');
-- Mariam (3) has no orders yet: that's allowed

-- ❌ customer 99 doesn't exist
-- INSERT INTO orders (customerId, orderDate, amount) VALUES (99, '2026-03-08', 10);`
      },
      explain: [
        { l: "2-6", en: "The parent table must exist first.", ka: "მშობელი ცხრილი პირველი უნდა არსებობდეს." },
        { l: "11", en: "The foreign key: each order points to one customer.", ka: "foreign key: თითოეული შეკვეთა ერთ მომხმარებელზე მიუთითებს." },
        { l: "18-19", en: "Insert parents first.", ka: "ჯერ მშობლების ჩასმა." },
        { l: "21-24", en: "Customer 1 has two orders: one-to-many.", ka: "მომხმარებელ 1-ს ორი შეკვეთა აქვს: one-to-many." },
        { l: "28", en: "The foreign key blocks orders for unknown customers.", ka: "foreign key უცნობი მომხმარებლების შეკვეთებს ბლოკავს." }
      ],
      practice: [
        {
          task: { en: "Create `teachers` and `courses`, where each course has one teacher.", ka: "შექმენი `teachers` და `courses`, სადაც თითოეულ კურსს ერთი მასწავლებელი ჰყავს." },
          solution: { lang: "sql", src: `CREATE TABLE teachers (
    teacherId int identity primary key,
    fullName nvarchar(100) not null
);
CREATE TABLE courses (
    courseId int identity primary key,
    title nvarchar(100) not null,
    teacherId int foreign key references teachers(teacherId)
);` }
        },
        {
          task: { en: "In a blog, which table gets the foreign key: posts or comments?", ka: "ბლოგში რომელ ცხრილს ეკუთვნის foreign key: posts-ს თუ comments-ს?" },
          note: { en: "comments (postId → posts): one post has many comments.", ka: "comments (postId → posts): ერთ პოსტს ბევრი კომენტარი აქვს." }
        },
        {
          task: { en: "Add a foreign key to an existing `orders.productId` column pointing to `products(id)`, with a name.", ka: "არსებულ სვეტს `orders.productId` დაამატე სახელიანი foreign key, რომელიც `products(id)`-ზე მიუთითებს." },
          solution: { lang: "sql", src: `ALTER TABLE orders
ADD CONSTRAINT FK_orders_products
FOREIGN KEY (productId) REFERENCES products(id);` }
        }
      ],
      tips: [
        { t: "do", en: "Name FK columns after the key they point to: customerId → customers.customerId.", ka: "FK სვეტები იმ გასაღების სახელით დაარქვი, რომელზეც მიუთითებენ: customerId → customers.customerId." },
        { t: "dont", en: "Don't store the customer's name in orders: store only the id and JOIN when needed.", ka: "შეკვეთებში მომხმარებლის სახელს ნუ შეინახავ: მხოლოდ id შეინახე და საჭიროებისას JOIN გააკეთე." },
        { t: "note", en: "`ON DELETE CASCADE` on a foreign key deletes children automatically with the parent: use with care.", ka: "`ON DELETE CASCADE` foreign key-ზე მშობელთან ერთად შვილებს ავტომატურად შლის: ფრთხილად გამოიყენე." }
      ],
      quiz: [
        { q: { en: "In customers–orders, where is the foreign key?", ka: "customers–orders-ში სად არის foreign key?" }, a: [{ en: "In orders", ka: "orders-ში" }, { en: "In customers", ka: "customers-ში" }], c: 0, why: { en: "On the \"many\" side.", ka: "„ბევრის“ მხარეს." } },
        { q: { en: "Can you insert an order for a customer that doesn't exist?", ka: "შეიძლება არარსებული მომხმარებლის შეკვეთის ჩასმა?" }, a: [{ en: "No, the FK blocks it", ka: "არა, FK ბლოკავს" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Referential integrity.", ka: "Referential integrity." } },
        { q: { en: "Which table do you create first?", ka: "რომელ ცხრილს ქმნი პირველს?" }, a: [{ en: "The parent (customers)", ka: "მშობელს (customers)" }, { en: "The child (orders)", ka: "შვილს (orders)" }], c: 0, why: { en: "The FK needs an existing target.", ka: "FK-ს არსებული სამიზნე სჭირდება." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_foreignkey.asp" }]
    },

    /* ---------------------------------------------------- 20 */
    {
      id: "many-to-many",
      title: { en: "Many-to-many relationships", ka: "Many-to-many კავშირი" },
      from: { en: "Lecture 32", ka: "ლექცია 32" },
      keywords: "many-to-many junction table intermediate table bridge two foreign keys",
      theory: {
        en: [
          "**Many-to-many**: a customer can buy many products, and a product can be bought by many customers. Two tables alone can't express this.",
          "The solution is an **intermediate (junction) table** with **two foreign keys**, one to each side. In class: `orders` with `customer_id` → customers and `product_id` → products, plus its own data (quantity, order_date).",
          "Each row of the junction table is one link (\"customer 1 bought product 7, 3 pieces, on this date\"). Many-to-many = two one-to-many relationships.",
          "Other examples: students ↔ courses (enrollments), movies ↔ actors (castings), posts ↔ tags (post_tags)."
        ],
        ka: [
          "**Many-to-many**: მომხმარებელს შეუძლია ბევრი პროდუქტის ყიდვა, პროდუქტს კი ბევრი მომხმარებელი ყიდულობს. მხოლოდ ორი ცხრილით ამის გამოხატვა შეუძლებელია.",
          "გამოსავალია **შუალედური (junction) ცხრილი** **ორი foreign key-ით**, თითო თითოეულ მხარეს. კლასში: `orders` `customer_id` → customers და `product_id` → products, პლუს საკუთარი მონაცემები (quantity, order_date).",
          "შუალედური ცხრილის თითოეული სტრიქონი ერთი კავშირია („მომხმარებელმა 1 იყიდა პროდუქტი 7, 3 ცალი, ამ თარიღში“). Many-to-many = ორი one-to-many კავშირი.",
          "სხვა მაგალითები: students ↔ courses (enrollments), movies ↔ actors (castings), posts ↔ tags (post_tags)."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE TABLE customers (
    customer_id int identity primary key,
    full_name nvarchar(100) not null,
    city nvarchar(50)
);

CREATE TABLE products (
    product_id int identity primary key,
    product_name nvarchar(100) not null,
    category nvarchar(50),
    price decimal(6, 2),
    stock int
);

-- the junction table: two foreign keys
CREATE TABLE orders (
    order_id int identity primary key,
    customer_id int foreign key references customers(customer_id),
    product_id int foreign key references products(product_id),
    quantity int check (quantity > 0),
    order_date date default getdate()
);

INSERT INTO customers (full_name, city)
VALUES (N'ნინო ბერიძე', N'თბილისი'), (N'გიორგი მაისურაძე', N'ბათუმი');

INSERT INTO products (product_name, category, price, stock)
VALUES (N'საფერავი', N'ღვინო', 25.00, 50), (N'ბორჯომი', N'წყალი', 2.50, 200);

INSERT INTO orders (customer_id, product_id, quantity)
VALUES (1, 1, 2),   -- Nino: Saperavi
       (1, 2, 6),   -- Nino: Borjomi
       (2, 1, 1);   -- Giorgi: Saperavi`
      },
      explain: [
        { l: "1-5", en: "One side of the relationship.", ka: "კავშირის ერთი მხარე." },
        { l: "7-13", en: "The other side; decimal(6,2) allows up to 9999.99.", ka: "მეორე მხარე; decimal(6,2) 9999.99-მდე იტევს." },
        { l: "18-19", en: "Two foreign keys, one for each side.", ka: "ორი foreign key, თითო თითოეული მხარისთვის." },
        { l: "20-21", en: "The link can carry its own data.", ka: "კავშირს საკუთარი მონაცემები შეიძლება ჰქონდეს." },
        { l: "31-33", en: "Nino bought two products; Saperavi was bought by two customers.", ka: "ნინომ ორი პროდუქტი იყიდა; საფერავი ორმა მომხმარებელმა იყიდა." }
      ],
      practice: [
        {
          task: { en: "Design students ↔ courses: which tables and columns do you need?", ka: "დააპროექტე students ↔ courses: რა ცხრილები და სვეტები გჭირდება?" },
          note: { en: "students(studentId PK, name), courses(courseId PK, title), enrollments(enrollmentId PK, studentId FK, courseId FK, enrolledOn).", ka: "students(studentId PK, name), courses(courseId PK, title), enrollments(enrollmentId PK, studentId FK, courseId FK, enrolledOn)." }
        },
        {
          task: { en: "Write the CREATE TABLE for `enrollments`.", ka: "დაწერე CREATE TABLE `enrollments`-ისთვის." },
          solution: { lang: "sql", src: `CREATE TABLE enrollments (
    enrollmentId int identity primary key,
    studentId int foreign key references students(studentId),
    courseId int foreign key references courses(courseId),
    enrolledOn date default getdate()
);` }
        },
        {
          task: { en: "Prevent the same student from enrolling in the same course twice.", ka: "აკრძალე, რომ ერთი და იგივე სტუდენტი ერთ კურსზე ორჯერ ჩაეწეროს." },
          solution: { lang: "sql", src: `ALTER TABLE enrollments
ADD CONSTRAINT UQ_enrollments UNIQUE (studentId, courseId);` },
          note: { en: "A UNIQUE constraint on the pair of columns.", ka: "UNIQUE შეზღუდვა სვეტების წყვილზე." }
        }
      ],
      tips: [
        { t: "do", en: "Name junction tables after what the link means (orders, enrollments), or both sides (post_tags).", ka: "შუალედურ ცხრილებს ის სახელი დაარქვი, რასაც კავშირი ნიშნავს (orders, enrollments), ან ორივე მხარის (post_tags)." },
        { t: "dont", en: "Don't store a comma-separated list of ids in one column (\"1,4,7\"): use a junction table.", ka: "ერთ სვეტში id-ების მძიმით გამოყოფილ სიას (\"1,4,7\") ნუ შეინახავ: შუალედური ცხრილი გამოიყენე." },
        { t: "note", en: "In C#/Entity Framework this becomes List<Product> in Customer and List<Customer> in Product.", ka: "C#/Entity Framework-ში ეს ხდება List<Product> Customer-ში და List<Customer> Product-ში." }
      ],
      quiz: [
        { q: { en: "How is many-to-many built?", ka: "როგორ იგება many-to-many?" }, a: [{ en: "A junction table with two foreign keys", ka: "შუალედური ცხრილი ორი foreign key-ით" }, { en: "A foreign key in both main tables", ka: "foreign key ორივე მთავარ ცხრილში" }], c: 0, why: { en: "Two one-to-many links.", ka: "ორი one-to-many კავშირი." } },
        { q: { en: "Which is many-to-many?", ka: "რომელია many-to-many?" }, a: [{ en: "students ↔ courses", ka: "students ↔ courses" }, { en: "country → capital", ka: "ქვეყანა → დედაქალაქი" }, { en: "customer → orders", ka: "customer → orders" }], c: 0, why: { en: "Both sides can have many.", ka: "ორივე მხარეს შეიძლება ბევრი იყოს." } },
        { q: { en: "Can the junction table have extra columns (quantity, date)?", ka: "შეიძლება შუალედურ ცხრილს დამატებითი სვეტები ჰქონდეს (quantity, date)?" }, a: [{ en: "Yes", ka: "კი" }, { en: "No", ka: "არა" }], c: 0, why: { en: "Data about the link itself.", ka: "მონაცემები თავად კავშირზე." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/relational-databases/tables/create-foreign-key-relationships" }]
    },

    /* ---------------------------------------------------- 21 */
    {
      id: "inner-join",
      title: { en: "INNER JOIN", ka: "INNER JOIN" },
      from: { en: "Lecture 31", ka: "ლექცია 31" },
      keywords: "inner join on combine tables matching rows foreign key",
      theory: {
        en: [
          "Data is split across tables (customers, orders). A **JOIN** puts it back together in one result by matching rows: `FROM orders INNER JOIN customers ON orders.customerId = customers.customerId`.",
          "`ON` says **how** rows match, usually foreign key = primary key.",
          "`INNER JOIN` returns only rows that have a match on **both** sides: orders with their customer. A customer without orders (Mariam) does **not** appear.",
          "When both tables have a column with the same name, write `table.column` to say which one you mean. `JOIN` alone means INNER JOIN."
        ],
        ka: [
          "მონაცემები ცხრილებშია გადანაწილებული (customers, orders). **JOIN** მათ ერთ შედეგში აერთიანებს სტრიქონების დამთხვევით: `FROM orders INNER JOIN customers ON orders.customerId = customers.customerId`.",
          "`ON` ამბობს, **როგორ** ემთხვევა სტრიქონები, ჩვეულებრივ foreign key = primary key.",
          "`INNER JOIN` მხოლოდ იმ სტრიქონებს აბრუნებს, რომლებსაც დამთხვევა **ორივე** მხარეს აქვთ: შეკვეთები თავიანთი მომხმარებლით. მომხმარებელი შეკვეთების გარეშე (მარიამი) **არ** ჩანს.",
          "როცა ორივე ცხრილს ერთნაირი სახელის სვეტი აქვს, დაწერე `ცხრილი.სვეტი`, რომ გაიგოს, რომელს გულისხმობ. მხოლოდ `JOIN` INNER JOIN-ს ნიშნავს."
        ]
      },
      code: {
        lang: "sql",
        src: `-- each order with the customer's name and city
SELECT orders.orderId,
       customers.firstName,
       customers.city,
       orders.amount,
       orders.status
FROM orders
INNER JOIN customers
    ON orders.customerId = customers.customerId;

-- JOIN + WHERE + ORDER BY
SELECT customers.firstName, orders.orderDate, orders.amount
FROM orders
JOIN customers ON orders.customerId = customers.customerId
WHERE orders.amount > 100
ORDER BY orders.amount DESC;

-- JOIN + GROUP BY: total spent per customer (only those with orders)
SELECT customers.firstName, SUM(orders.amount) AS totalSpent
FROM orders
JOIN customers ON orders.customerId = customers.customerId
GROUP BY customers.firstName;`
      },
      explain: [
        { l: "2-6", en: "Columns from both tables, prefixed with the table name.", ka: "სვეტები ორივე ცხრილიდან, ცხრილის სახელის პრეფიქსით." },
        { l: "7-9", en: "Match each order with its customer through the foreign key.", ka: "თითოეული შეკვეთის მისი მომხმარებლით დამთხვევა foreign key-ით." },
        { l: "14-16", en: "`JOIN` = INNER JOIN; filter and sort as usual.", ka: "`JOIN` = INNER JOIN; ფილტრი და დალაგება ჩვეულებრივ." },
        { l: "19-22", en: "Group the joined rows by customer.", ka: "გაერთიანებული სტრიქონების მომხმარებლით დაჯგუფება." }
      ],
      practice: [
        {
          task: { en: "Show every order's date together with the customer's first name.", ka: "აჩვენე თითოეული შეკვეთის თარიღი მომხმარებლის სახელთან ერთად." },
          solution: { lang: "sql", src: `SELECT customers.firstName, orders.orderDate
FROM orders
JOIN customers ON orders.customerId = customers.customerId;` }
        },
        {
          task: { en: "Show orders from customers who live in Tbilisi.", ka: "აჩვენე თბილისში მცხოვრები მომხმარებლების შეკვეთები." },
          solution: { lang: "sql", src: `SELECT orders.*
FROM orders
JOIN customers ON orders.customerId = customers.customerId
WHERE customers.city = N'თბილისი';` }
        },
        {
          task: { en: "Count orders and sum amounts per city, biggest total first.", ka: "დათვალე შეკვეთები და დააჯამე თანხები ქალაქების მიხედვით, ყველაზე დიდი ჯამი პირველი." },
          solution: { lang: "sql", src: `SELECT customers.city,
       COUNT(*) AS orderCount,
       SUM(orders.amount) AS total
FROM orders
JOIN customers ON orders.customerId = customers.customerId
GROUP BY customers.city
ORDER BY total DESC;` }
        }
      ],
      tips: [
        { t: "do", en: "Join on keys (FK = PK), not on names or other text.", ka: "JOIN გასაღებებით გააკეთე (FK = PK) და არა სახელებით ან სხვა ტექსტით." },
        { t: "dont", en: "Forgetting ON (or a wrong ON) multiplies rows: every order × every customer.", ka: "ON-ის დავიწყება (ან არასწორი ON) სტრიქონებს ამრავლებს: ყველა შეკვეთა × ყველა მომხმარებელი." },
        { t: "note", en: "\"Ambiguous column name\" = the column exists in both tables: add the table prefix.", ka: "„Ambiguous column name“ = სვეტი ორივე ცხრილშია: ცხრილის პრეფიქსი დაამატე." }
      ],
      quiz: [
        { q: { en: "INNER JOIN returns…", ka: "INNER JOIN აბრუნებს…" }, a: [{ en: "only rows matched on both sides", ka: "მხოლოდ ორივე მხარეს დამთხვეულ სტრიქონებს" }, { en: "all rows of the left table", ka: "მარცხენა ცხრილის ყველა სტრიქონს" }], c: 0, why: { en: "No match = not shown.", ka: "დამთხვევის გარეშე = არ ჩანს." } },
        { q: { en: "What goes after ON?", ka: "რა იწერება ON-ის შემდეგ?" }, a: [{ en: "The matching condition", ka: "დამთხვევის პირობა" }, { en: "The table name", ka: "ცხრილის სახელი" }], c: 0, why: { en: "Usually FK = PK.", ka: "ჩვეულებრივ FK = PK." } },
        { q: { en: "Will a customer with no orders appear in an INNER JOIN?", ka: "გამოჩნდება INNER JOIN-ში მომხმარებელი შეკვეთების გარეშე?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Use LEFT JOIN for that.", ka: "ამისთვის LEFT JOIN გამოიყენე." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_join_inner.asp" }]
    },

    /* ---------------------------------------------------- 22 */
    {
      id: "left-join",
      title: { en: "LEFT, RIGHT and FULL JOIN", ka: "LEFT, RIGHT და FULL JOIN" },
      from: { en: "Lecture 31", ka: "ლექცია 31" },
      keywords: "left join right join full outer join null count coalesce totalOrders totalSpent",
      theory: {
        en: [
          "`LEFT JOIN` returns **all rows from the left table** (the one after FROM), plus matches from the right. Where there's no match, the right side's columns are **NULL**.",
          "Classic use: \"each customer with their number of orders, including customers with 0 orders\". Use `COUNT(orders.orderId)`, not `COUNT(*)`: COUNT(column) skips NULLs, so Mariam gets 0; COUNT(*) would count her one NULL row as 1.",
          "Sums need `COALESCE(SUM(orders.amount), 0)`, otherwise customers without orders show NULL. And remember: every non-aggregate column must be in GROUP BY.",
          "`RIGHT JOIN` is the mirror image (all rows from the right table); `FULL JOIN` keeps all rows from both sides. In practice LEFT JOIN is used most."
        ],
        ka: [
          "`LEFT JOIN` **მარცხენა ცხრილის ყველა სტრიქონს** აბრუნებს (FROM-ის შემდეგ მოცემულს) და მარჯვენადან დამთხვეულებს. სადაც დამთხვევა არ არის, მარჯვენა მხარის სვეტები **NULL**-ია.",
          "კლასიკური გამოყენება: „თითოეული მომხმარებელი შეკვეთების რაოდენობით, მათ შორის 0 შეკვეთის მქონეებიც“. გამოიყენე `COUNT(orders.orderId)` და არა `COUNT(*)`: COUNT(column) NULL-ებს გამოტოვებს, ამიტომ მარიამი 0-ს იღებს; COUNT(*) მის ერთ NULL სტრიქონს 1-ად დათვლიდა.",
          "ჯამებს `COALESCE(SUM(orders.amount), 0)` სჭირდება, თორემ შეკვეთების გარეშე მომხმარებლები NULL-ს აჩვენებენ. და დაიმახსოვრე: ყველა არა-aggregate სვეტი GROUP BY-ში უნდა იყოს.",
          "`RIGHT JOIN` სარკისებური ასახვაა (მარჯვენა ცხრილის ყველა სტრიქონი); `FULL JOIN` ორივე მხარის ყველა სტრიქონს ინარჩუნებს. პრაქტიკაში ყველაზე ხშირად LEFT JOIN გამოიყენება."
        ]
      },
      code: {
        lang: "sql",
        src: `-- every customer, even without orders (orderId = NULL)
SELECT customers.firstName, orders.orderId, orders.amount
FROM customers
LEFT JOIN orders ON customers.customerId = orders.customerId;

-- number of orders per customer: Mariam gets 0
SELECT customers.customerId,
       customers.firstName,
       COUNT(orders.orderId) AS totalOrders
FROM customers
LEFT JOIN orders ON customers.customerId = orders.customerId
GROUP BY customers.customerId, customers.firstName;

-- total spent, 0 instead of NULL, biggest spender first
SELECT customers.firstName,
       COALESCE(SUM(orders.amount), 0) AS totalSpent
FROM customers
LEFT JOIN orders ON customers.customerId = orders.customerId
GROUP BY customers.customerId, customers.firstName
ORDER BY totalSpent DESC;

-- all rows from both sides
SELECT customers.firstName, orders.orderId
FROM customers
FULL JOIN orders ON customers.customerId = orders.customerId;`
      },
      explain: [
        { l: "3-4", en: "customers is the left table: all customers are kept.", ka: "customers მარცხენა ცხრილია: ყველა მომხმარებელი რჩება." },
        { l: "9", en: "COUNT(column) ignores the NULL row → 0 for Mariam.", ka: "COUNT(column) NULL სტრიქონს უგულებელყოფს → მარიამისთვის 0." },
        { l: "12", en: "Every plain column from SELECT is in GROUP BY.", ka: "SELECT-ის ყველა ჩვეულებრივი სვეტი GROUP BY-შია." },
        { l: "16", en: "SUM of nothing is NULL; COALESCE turns it into 0.", ka: "არაფრის SUM NULL-ია; COALESCE მას 0-ად აქცევს." },
        { l: "23-25", en: "FULL JOIN: unmatched rows from both tables too.", ka: "FULL JOIN: ორივე ცხრილის დაუმთხვეველი სტრიქონებიც." }
      ],
      practice: [
        {
          task: { en: "List all products with how many times each was ordered (0 if never).", ka: "ჩამოთვალე ყველა პროდუქტი იმით, რამდენჯერ შეუკვეთეს (0, თუ არასდროს)." },
          solution: { lang: "sql", src: `SELECT p.product_name, COUNT(o.order_id) AS timesOrdered
FROM products p
LEFT JOIN orders o ON p.product_id = o.product_id
GROUP BY p.product_id, p.product_name;` }
        },
        {
          task: { en: "Why does `COUNT(*)` give 1 instead of 0 for a customer without orders?", ka: "რატომ იძლევა `COUNT(*)` 1-ს 0-ის ნაცვლად მომხმარებლისთვის შეკვეთების გარეშე?" },
          note: { en: "LEFT JOIN still produces one row for that customer (with NULL order columns), and COUNT(*) counts rows.", ka: "LEFT JOIN ამ მომხმარებლისთვის მაინც ერთ სტრიქონს ქმნის (NULL შეკვეთის სვეტებით), COUNT(*) კი სტრიქონებს ითვლის." }
        },
        {
          task: { en: "Show each customer's average order amount with 2 decimals, 0 for those without orders.", ka: "აჩვენე თითოეული მომხმარებლის შეკვეთის საშუალო თანხა 2 ათწილადით, 0 შეკვეთების გარეშე მყოფებისთვის." },
          solution: { lang: "sql", src: `SELECT c.firstName,
       ROUND(COALESCE(AVG(o.amount), 0), 2) AS avgOrder
FROM customers c
LEFT JOIN orders o ON c.customerId = o.customerId
GROUP BY c.customerId, c.firstName;` }
        }
      ],
      tips: [
        { t: "do", en: "With LEFT JOIN + aggregates: COUNT(rightTable.id) and COALESCE(SUM(…), 0).", ka: "LEFT JOIN + aggregate-ებთან: COUNT(rightTable.id) და COALESCE(SUM(…), 0)." },
        { t: "dont", en: "A WHERE on a right-table column (WHERE orders.amount > 0) removes the NULL rows and turns the LEFT JOIN back into an INNER JOIN. Put such conditions in ON.", ka: "WHERE მარჯვენა ცხრილის სვეტზე (WHERE orders.amount > 0) NULL სტრიქონებს შლის და LEFT JOIN-ს ისევ INNER JOIN-ად აქცევს. ასეთი პირობები ON-ში ჩაწერე." },
        { t: "note", en: "Table order matters for LEFT JOIN: the table after FROM is the one that's kept whole.", ka: "LEFT JOIN-ისთვის ცხრილების თანმიმდევრობას მნიშვნელობა აქვს: FROM-ის შემდეგი ცხრილი სრულად ნარჩუნდება." }
      ],
      quiz: [
        { q: { en: "LEFT JOIN keeps all rows from…", ka: "LEFT JOIN ინარჩუნებს ყველა სტრიქონს…" }, a: [{ en: "the table after FROM", ka: "FROM-ის შემდეგი ცხრილიდან" }, { en: "the table after JOIN", ka: "JOIN-ის შემდეგი ცხრილიდან" }], c: 0, why: { en: "That's the left table.", ka: "ეს მარცხენა ცხრილია." } },
        { q: { en: "Unmatched right-side columns are…", ka: "დაუმთხვეველი მარჯვენა სვეტები არის…" }, a: ["NULL", "0", { en: "removed", ka: "წაშლილი" }], c: 0, why: { en: "No data = NULL.", ka: "მონაცემის გარეშე = NULL." } },
        { q: { en: "Orders per customer including zeros: count…", ka: "შეკვეთები მომხმარებელზე ნულების ჩათვლით: დათვალე…" }, a: ["COUNT(orders.orderId)", "COUNT(*)"], c: 0, why: { en: "COUNT(*) would give 1.", ka: "COUNT(*) 1-ს მისცემდა." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_join_left.asp" }, { t: "W3Schools: joins", u: "https://www.w3schools.com/sql/sql_join.asp" }]
    },

    /* ---------------------------------------------------- 23 */
    {
      id: "multi-join",
      title: { en: "Joining three tables, table aliases", ka: "სამი ცხრილის JOIN, ცხრილის alias" },
      from: { en: "Lecture 32", ka: "ლექცია 32" },
      keywords: "multiple joins three tables table alias o c p total quantity price",
      theory: {
        en: [
          "A **table alias** is a short name for a table inside a query: `FROM orders o JOIN customers c ON …`. Then write `o.quantity`, `c.full_name`: shorter and easier to read.",
          "To join three tables, add JOINs one after another: orders is in the middle, so join customers through `o.customer_id` and products through `o.product_id`.",
          "Then you can calculate across tables: `o.quantity * p.price AS total`, filter (`WHERE c.city = N'თბილისი' AND p.category = N'ღვინო'`) and group (`SUM(o.quantity * p.price) AS total_spent`)."
        ],
        ka: [
          "**ცხრილის alias** ცხრილის მოკლე სახელია მოთხოვნის შიგნით: `FROM orders o JOIN customers c ON …`. შემდეგ წერ `o.quantity`, `c.full_name`: უფრო მოკლე და წაკითხვადი.",
          "სამი ცხრილის შესაერთებლად JOIN-ები ერთმანეთის მიყოლებით დაამატე: orders შუაშია, ამიტომ customers-ს `o.customer_id`-ით უერთებ, products-ს კი `o.product_id`-ით.",
          "შემდეგ ცხრილებს შორის გამოთვლა შეგიძლია: `o.quantity * p.price AS total`, ფილტრი (`WHERE c.city = N'თბილისი' AND p.category = N'ღვინო'`) და დაჯგუფება (`SUM(o.quantity * p.price) AS total_spent`)."
        ]
      },
      code: {
        lang: "sql",
        src: `-- who bought what, how many, and the line total
SELECT c.full_name,
       p.product_name,
       o.quantity,
       p.price,
       o.quantity * p.price AS total,
       o.order_date
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p  ON o.product_id = p.product_id
ORDER BY o.order_date;

-- how much each customer spent in total
SELECT c.full_name,
       SUM(o.quantity * p.price) AS total_spent
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p  ON o.product_id = p.product_id
GROUP BY c.customer_id, c.full_name
ORDER BY total_spent DESC;

-- wine bought by customers from Tbilisi
SELECT c.full_name, p.product_name, o.quantity
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p  ON o.product_id = p.product_id
WHERE c.city = N'თბილისი' AND p.category = N'ღვინო';`
      },
      explain: [
        { l: "6", en: "A calculation using columns from two different tables.", ka: "გამოთვლა ორი სხვადასხვა ცხრილის სვეტებით." },
        { l: "8-10", en: "Aliases o, c, p; orders is joined to both other tables.", ka: "alias-ები o, c, p; orders ორივე სხვა ცხრილს უერთდება." },
        { l: "14-20", en: "Group the joined rows to get one total per customer.", ka: "გაერთიანებული სტრიქონების დაჯგუფება, რომ თითო მომხმარებელს ერთი ჯამი ჰქონდეს." },
        { l: "27", en: "Filter on columns from two different tables.", ka: "ფილტრი ორი სხვადასხვა ცხრილის სვეტებზე." }
      ],
      practice: [
        {
          task: { en: "Show each order as: customer name, product name, quantity.", ka: "აჩვენე თითოეული შეკვეთა ასე: მომხმარებლის სახელი, პროდუქტის სახელი, რაოდენობა." },
          solution: { lang: "sql", src: `SELECT c.full_name, p.product_name, o.quantity
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p ON o.product_id = p.product_id;` }
        },
        {
          task: { en: "Total revenue per product category.", ka: "ჯამური შემოსავალი პროდუქტის კატეგორიების მიხედვით." },
          solution: { lang: "sql", src: `SELECT p.category, SUM(o.quantity * p.price) AS revenue
FROM orders o
JOIN products p ON o.product_id = p.product_id
GROUP BY p.category;` }
        },
        {
          task: { en: "Top 3 customers by money spent, with their city, only orders from 2026.", ka: "ტოპ 3 მომხმარებელი დახარჯული თანხით, ქალაქით, მხოლოდ 2026 წლის შეკვეთები." },
          solution: { lang: "sql", src: `SELECT TOP 3 c.full_name, c.city, SUM(o.quantity * p.price) AS spent
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p ON o.product_id = p.product_id
WHERE o.order_date >= '2026-01-01'
GROUP BY c.customer_id, c.full_name, c.city
ORDER BY spent DESC;` }
        }
      ],
      tips: [
        { t: "do", en: "Use short, meaningful aliases (o, c, p) in every multi-table query.", ka: "ყველა მრავალცხრილიან მოთხოვნაში მოკლე, გასაგები alias-ები გამოიყენე (o, c, p)." },
        { t: "dont", en: "Once a table has an alias, you must use the alias: `orders.quantity` no longer works.", ka: "როცა ცხრილს alias აქვს, alias უნდა გამოიყენო: `orders.quantity` აღარ მუშაობს." },
        { t: "note", en: "Join order doesn't change an INNER JOIN's result; write it in the order that reads naturally.", ka: "JOIN-ების თანმიმდევრობა INNER JOIN-ის შედეგს არ ცვლის; ბუნებრივად წასაკითხი თანმიმდევრობით დაწერე." }
      ],
      quiz: [
        { q: { en: "In `FROM orders o`, what is `o`?", ka: "`FROM orders o`-ში რა არის `o`?" }, a: [{ en: "A table alias", ka: "ცხრილის alias" }, { en: "A column", ka: "სვეტი" }], c: 0, why: { en: "A short name for orders.", ka: "orders-ის მოკლე სახელი." } },
        { q: { en: "How many JOINs connect 3 tables?", ka: "რამდენი JOIN აკავშირებს 3 ცხრილს?" }, a: ["2", "3", "1"], c: 0, why: { en: "Tables − 1.", ka: "ცხრილები − 1." } },
        { q: { en: "Line total from orders and products?", ka: "სტრიქონის ჯამი orders-იდან და products-იდან?" }, a: ["o.quantity * p.price", "SUM(p.price)", "o.quantity + p.price"], c: 0, why: { en: "Quantity × price.", ka: "რაოდენობა × ფასი." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_join.asp" }]
    },

    /* ---------------------------------------------------- 24 */
    {
      id: "anti-join",
      title: { en: "Finding rows without a match", ka: "ჩანაწერები წყვილის გარეშე" },
      from: { en: "Lecture 32", ka: "ლექცია 32" },
      keywords: "anti join left join is null not exists not in customers without orders products never ordered",
      theory: {
        en: [
          "Common question: \"Which customers **never** ordered?\" or \"Which products were **never** bought?\" This is an **anti-join**.",
          "Recipe: `LEFT JOIN` the other table, then keep only rows where the right side is empty: `WHERE o.order_id IS NULL`.",
          "Remember: `= NULL` doesn't work; it must be `IS NULL`.",
          "The same can be written with a subquery: `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)`."
        ],
        ka: [
          "ხშირი კითხვა: „რომელ მომხმარებლებს **არასდროს** შეუკვეთავთ?“ ან „რომელი პროდუქტები **არასდროს** უყიდიათ?“ ეს **anti-join**-ია.",
          "რეცეპტი: სხვა ცხრილის `LEFT JOIN`, შემდეგ მხოლოდ იმ სტრიქონების დატოვება, სადაც მარჯვენა მხარე ცარიელია: `WHERE o.order_id IS NULL`.",
          "დაიმახსოვრე: `= NULL` არ მუშაობს; აუცილებლად `IS NULL` უნდა იყოს.",
          "იგივე subquery-თაც იწერება: `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)`."
        ]
      },
      code: {
        lang: "sql",
        src: `-- customers who never ordered
SELECT c.customer_id, c.full_name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;

-- products nobody has ordered
SELECT p.product_id, p.product_name
FROM products p
LEFT JOIN orders o ON p.product_id = o.product_id
WHERE o.order_id IS NULL;

-- the same with NOT EXISTS
SELECT c.full_name
FROM customers c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id
);`
      },
      explain: [
        { l: "4", en: "Keep every customer; orders columns are NULL when there's none.", ka: "ყველა მომხმარებელი რჩება; შეკვეთის სვეტები NULL-ია, თუ შეკვეთა არ არის." },
        { l: "5", en: "Only the ones without any order.", ka: "მხოლოდ ისინი, ვისაც არც ერთი შეკვეთა არ აქვს." },
        { l: "8-11", en: "Same recipe from the product side.", ka: "იგივე რეცეპტი პროდუქტის მხრიდან." },
        { l: "16-18", en: "NOT EXISTS: true when the subquery finds no rows.", ka: "NOT EXISTS: ჭეშმარიტია, როცა subquery სტრიქონებს ვერ პოულობს." }
      ],
      practice: [
        {
          task: { en: "Find teachers who have no courses.", ka: "იპოვე მასწავლებლები, რომლებსაც კურსები არ აქვთ." },
          solution: { lang: "sql", src: `SELECT t.fullName
FROM teachers t
LEFT JOIN courses c ON t.teacherId = c.teacherId
WHERE c.courseId IS NULL;` }
        },
        {
          task: { en: "Delete products that were never ordered (check first).", ka: "წაშალე პროდუქტები, რომლებიც არასდროს შეუკვეთავთ (ჯერ შეამოწმე)." },
          solution: { lang: "sql", src: `DELETE FROM products
WHERE product_id NOT IN (SELECT product_id FROM orders WHERE product_id IS NOT NULL);` },
          note: { en: "With NOT IN, exclude NULLs in the subquery: one NULL makes NOT IN return nothing.", ka: "NOT IN-ით subquery-ში NULL-ები გამორიცხე: ერთი NULL NOT IN-ს არაფერს აბრუნებინებს." }
        },
        {
          task: { en: "Customers from Batumi who haven't ordered any wine.", ka: "ბათუმელი მომხმარებლები, რომლებსაც ღვინო არ შეუკვეთავთ." },
          solution: { lang: "sql", src: `SELECT c.full_name
FROM customers c
WHERE c.city = N'ბათუმი'
  AND NOT EXISTS (
      SELECT 1
      FROM orders o
      JOIN products p ON o.product_id = p.product_id
      WHERE o.customer_id = c.customer_id AND p.category = N'ღვინო'
  );` }
        }
      ],
      tips: [
        { t: "do", en: "Check the right table's primary key for NULL (o.order_id IS NULL).", ka: "მარჯვენა ცხრილის primary key შეამოწმე NULL-ზე (o.order_id IS NULL)." },
        { t: "dont", en: "`WHERE o.order_id = NULL` returns nothing.", ka: "`WHERE o.order_id = NULL` არაფერს აბრუნებს." },
        { t: "note", en: "Useful for cleanup: unused products, inactive customers, orphan rows.", ka: "სასარგებლოა დასუფთავებისთვის: გამოუყენებელი პროდუქტები, არააქტიური მომხმარებლები, ობოლი სტრიქონები." }
      ],
      quiz: [
        { q: { en: "Customers without orders: LEFT JOIN orders and…", ka: "მომხმარებლები შეკვეთების გარეშე: LEFT JOIN orders და…" }, a: ["WHERE o.order_id IS NULL", "WHERE o.order_id = 0", "INNER JOIN"], c: 0, why: { en: "No match = NULL.", ka: "დამთხვევის გარეშე = NULL." } },
        { q: { en: "Why not INNER JOIN?", ka: "რატომ არა INNER JOIN?" }, a: [{ en: "It removes the rows without a match, the ones we want", ka: "დაუმთხვეველ სტრიქონებს შლის, სწორედ იმათ, რომლებიც გვინდა" }, { en: "It's slower", ka: "უფრო ნელია" }], c: 0, why: { en: "We need the unmatched ones.", ka: "დაუმთხვეველები გვჭირდება." } },
        { q: { en: "NOT EXISTS is true when…", ka: "NOT EXISTS ჭეშმარიტია, როცა…" }, a: [{ en: "the subquery returns no rows", ka: "subquery სტრიქონებს არ აბრუნებს" }, { en: "the subquery returns NULL", ka: "subquery NULL-ს აბრუნებს" }], c: 0, why: { en: "It checks existence of rows.", ka: "სტრიქონების არსებობას ამოწმებს." } }
      ],
      links: [{ t: "Microsoft Learn: EXISTS", u: "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/exists-transact-sql" }]
    },

    /* ---------------------------------------------------- 25 */
    {
      id: "execution-order",
      title: { en: "Query execution order", ka: "მოთხოვნის შესრულების თანმიმდევრობა" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "execution order logical processing from where group by having select order by top alias",
      theory: {
        en: [
          "We **write** a query in this order: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY. But SQL **executes** it in a different order:\n1. `FROM` (+ JOIN): which tables\n2. `WHERE`: filter rows\n3. `GROUP BY`: make groups\n4. `HAVING`: filter groups\n5. `SELECT`: choose and calculate columns, create aliases\n6. `ORDER BY`: sort\n7. `TOP`: cut the result",
          "This explains common errors: an alias created in SELECT **can't** be used in WHERE, GROUP BY or HAVING (they run before SELECT), but it **can** be used in ORDER BY (it runs after).",
          "It also explains why aggregates can't go in WHERE: groups don't exist yet at step 2."
        ],
        ka: [
          "მოთხოვნას ამ თანმიმდევრობით **ვწერთ**: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY. მაგრამ SQL მას სხვა თანმიმდევრობით **ასრულებს**:\n1. `FROM` (+ JOIN): რომელი ცხრილები\n2. `WHERE`: სტრიქონების ფილტრი\n3. `GROUP BY`: ჯგუფების შექმნა\n4. `HAVING`: ჯგუფების ფილტრი\n5. `SELECT`: სვეტების არჩევა და გამოთვლა, alias-ების შექმნა\n6. `ORDER BY`: დალაგება\n7. `TOP`: შედეგის შემოჭრა",
          "ეს ხსნის ხშირ შეცდომებს: SELECT-ში შექმნილ alias-ს WHERE-ში, GROUP BY-სა და HAVING-ში **ვერ** გამოიყენებ (ისინი SELECT-მდე სრულდება), ORDER BY-ში კი **შეგიძლია** (ის შემდეგ სრულდება).",
          "ასევე ხსნის, რატომ არ შეიძლება aggregate-ები WHERE-ში: მე-2 ნაბიჯზე ჯგუფები ჯერ არ არსებობს."
        ]
      },
      code: {
        lang: "sql",
        src: `SELECT TOP 3                          -- 7. keep 3
       category,                       -- 5. choose columns
       AVG(price) AS avgPrice          -- 5. alias is created here
FROM products                          -- 1. source
WHERE quantity > 0                     -- 2. filter rows
GROUP BY category                      -- 3. make groups
HAVING COUNT(*) >= 2                   -- 4. filter groups
ORDER BY avgPrice DESC;                -- 6. alias is visible here ✅

-- ❌ alias in WHERE: "Invalid column name 'totalValue'"
-- SELECT productName, price * quantity AS totalValue
-- FROM products WHERE totalValue > 1000;

-- ✅ repeat the expression instead
SELECT productName, price * quantity AS totalValue
FROM products
WHERE price * quantity > 1000;`
      },
      explain: [
        { l: "1-3", en: "Written first, but SELECT runs 5th and TOP 7th.", ka: "პირველი იწერება, მაგრამ SELECT მე-5-ე სრულდება, TOP კი მე-7-ე." },
        { l: "4-7", en: "FROM, WHERE, GROUP BY, HAVING run before SELECT.", ka: "FROM, WHERE, GROUP BY, HAVING SELECT-მდე სრულდება." },
        { l: "8", en: "ORDER BY runs after SELECT, so the alias works.", ka: "ORDER BY SELECT-ის შემდეგ სრულდება, ამიტომ alias მუშაობს." },
        { l: "11-12", en: "WHERE runs before the alias exists.", ka: "WHERE alias-ის შექმნამდე სრულდება." },
        { l: "15-17", en: "The fix: repeat the expression in WHERE.", ka: "გამოსავალი: გამოსახულების გამეორება WHERE-ში." }
      ],
      practice: [
        {
          task: { en: "Put in execution order: SELECT, ORDER BY, FROM, HAVING, WHERE, GROUP BY.", ka: "დაალაგე შესრულების თანმიმდევრობით: SELECT, ORDER BY, FROM, HAVING, WHERE, GROUP BY." },
          note: { en: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.", ka: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY." }
        },
        {
          task: { en: "Fix: `SELECT category, COUNT(*) AS cnt FROM products GROUP BY category HAVING cnt > 2;`", ka: "გაასწორე: `SELECT category, COUNT(*) AS cnt FROM products GROUP BY category HAVING cnt > 2;`" },
          solution: { lang: "sql", src: `SELECT category, COUNT(*) AS cnt
FROM products
GROUP BY category
HAVING COUNT(*) > 2;` }
        },
        {
          task: { en: "Will this work? `SELECT productName, price * 0.9 AS sale FROM products ORDER BY sale;` Why?", ka: "იმუშავებს? `SELECT productName, price * 0.9 AS sale FROM products ORDER BY sale;` რატომ?" },
          note: { en: "Yes: ORDER BY runs after SELECT, so it can see the alias.", ka: "კი: ORDER BY SELECT-ის შემდეგ სრულდება, ამიტომ alias-ს ხედავს." }
        }
      ],
      tips: [
        { t: "do", en: "When an alias error appears, ask: \"does this clause run before SELECT?\"", ka: "alias-ის შეცდომისას იკითხე: „ეს ნაწილი SELECT-მდე სრულდება?“" },
        { t: "dont", en: "Don't put aggregates in WHERE; don't use SELECT aliases in WHERE/GROUP BY/HAVING.", ka: "aggregate-ებს WHERE-ში ნუ ჩაწერ; SELECT-ის alias-ებს WHERE/GROUP BY/HAVING-ში ნუ გამოიყენებ." },
        { t: "note", en: "This is the logical order; the engine may optimize, but results behave as if it ran this way.", ka: "ეს ლოგიკური თანმიმდევრობაა; ძრავამ შეიძლება ოპტიმიზაცია გააკეთოს, მაგრამ შედეგები ისე იქცევა, თითქოს ასე შესრულდა." }
      ],
      quiz: [
        { q: { en: "Which runs first?", ka: "რომელი სრულდება პირველი?" }, a: ["FROM", "SELECT", "WHERE"], c: 0, why: { en: "SQL first needs the source.", ka: "SQL-ს ჯერ წყარო სჭირდება." } },
        { q: { en: "Where can a SELECT alias be used?", ka: "სად შეიძლება SELECT-ის alias-ის გამოყენება?" }, a: ["ORDER BY", "WHERE", "HAVING"], c: 0, why: { en: "Only ORDER BY runs after SELECT.", ka: "მხოლოდ ORDER BY სრულდება SELECT-ის შემდეგ." } },
        { q: { en: "WHERE runs before or after GROUP BY?", ka: "WHERE GROUP BY-მდე სრულდება თუ შემდეგ?" }, a: [{ en: "Before", ka: "მდე" }, { en: "After", ka: "შემდეგ" }], c: 0, why: { en: "Rows are filtered, then grouped.", ka: "სტრიქონები იფილტრება, შემდეგ ჯგუფდება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql#logical-processing-order-of-the-select-statement" }]
    },

    /* ---------------------------------------------------- 26 */
    {
      id: "subqueries",
      title: { en: "Subqueries", ka: "ქვემოთხოვნები (Subqueries)" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "subquery nested query in exists scalar subquery derived table above average",
      theory: {
        en: [
          "A **subquery** is a query inside another query, in parentheses. The inner query runs and its result is used by the outer one.",
          "Kinds:\n- **one value** (scalar): `WHERE price > (SELECT AVG(price) FROM products)`: more expensive than average\n- **a list**: `WHERE customer_id IN (SELECT customer_id FROM orders)`\n- **EXISTS**: true/false, often related to the outer row\n- **a table** in FROM (derived table), which must have an alias",
          "Many subqueries can also be written as JOINs. Choose whichever reads more clearly; for \"compare with an aggregate\" a subquery is usually simplest."
        ],
        ka: [
          "**Subquery** მოთხოვნაა სხვა მოთხოვნის შიგნით, ფრჩხილებში. შიდა მოთხოვნა სრულდება და მის შედეგს გარე იყენებს.",
          "სახეები:\n- **ერთი მნიშვნელობა** (scalar): `WHERE price > (SELECT AVG(price) FROM products)`: საშუალოზე ძვირი\n- **სია**: `WHERE customer_id IN (SELECT customer_id FROM orders)`\n- **EXISTS**: true/false, ხშირად გარე სტრიქონთან დაკავშირებული\n- **ცხრილი** FROM-ში (derived table), რომელსაც alias აუცილებლად სჭირდება",
          "ბევრი subquery JOIN-ებითაც იწერება. აირჩიე ის, რაც უფრო გასაგებად იკითხება; „aggregate-თან შედარებისთვის“ subquery ჩვეულებრივ ყველაზე მარტივია."
        ]
      },
      code: {
        lang: "sql",
        src: `-- products more expensive than the average
SELECT productName, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- the most expensive product(s)
SELECT productName, price
FROM products
WHERE price = (SELECT MAX(price) FROM products);

-- customers who have at least one order (a list)
SELECT full_name
FROM customers
WHERE customer_id IN (SELECT customer_id FROM orders);

-- a subquery as a table in FROM (needs an alias)
SELECT t.category, t.avgPrice
FROM (
    SELECT category, AVG(price) AS avgPrice
    FROM products
    GROUP BY category
) AS t
WHERE t.avgPrice > 300;`
      },
      explain: [
        { l: "4", en: "The inner query gives one number: the average.", ka: "შიდა მოთხოვნა ერთ რიცხვს იძლევა: საშუალოს." },
        { l: "9", en: "Compare each price with the maximum.", ka: "თითოეული ფასის შედარება მაქსიმუმთან." },
        { l: "14", en: "IN with a list of ids from another table.", ka: "IN სხვა ცხრილის id-ების სიით." },
        { l: "17-23", en: "A derived table: group first, then filter the grouped result like a table.", ka: "derived table: ჯერ დაჯგუფება, შემდეგ დაჯგუფებული შედეგის ცხრილივით გაფილტვრა." }
      ],
      practice: [
        {
          task: { en: "Show products cheaper than the average price.", ka: "აჩვენე საშუალო ფასზე იაფი პროდუქტები." },
          solution: { lang: "sql", src: `SELECT productName, price FROM products
WHERE price < (SELECT AVG(price) FROM products);` }
        },
        {
          task: { en: "Show products that were ordered at least once, using IN.", ka: "IN-ით აჩვენე პროდუქტები, რომლებიც ერთხელ მაინც შეუკვეთეს." },
          solution: { lang: "sql", src: `SELECT product_name FROM products
WHERE product_id IN (SELECT product_id FROM orders);` }
        },
        {
          task: { en: "Show each product with the difference between its price and its category's average.", ka: "აჩვენე თითოეული პროდუქტი მისი ფასისა და კატეგორიის საშუალოს სხვაობით." },
          solution: { lang: "sql", src: `SELECT p.productName, p.category, p.price,
       p.price - (SELECT AVG(p2.price) FROM products p2 WHERE p2.category = p.category) AS diff
FROM products p;` },
          note: { en: "A correlated subquery: it runs once per outer row, using p.category.", ka: "correlated subquery: გარე სტრიქონზე ერთხელ სრულდება, p.category-ის გამოყენებით." }
        }
      ],
      tips: [
        { t: "do", en: "Run the inner query alone first to see what it returns.", ka: "ჯერ შიდა მოთხოვნა ცალკე გაუშვი, რომ ნახო, რას აბრუნებს." },
        { t: "dont", en: "`= (subquery)` fails if the subquery returns more than one row: use IN.", ka: "`= (subquery)` შეცდომას იძლევა, თუ subquery ერთზე მეტ სტრიქონს აბრუნებს: IN გამოიყენე." },
        { t: "note", en: "A derived table in FROM must have an alias (AS t).", ka: "FROM-ში derived table-ს alias აუცილებლად უნდა ჰქონდეს (AS t)." }
      ],
      quiz: [
        { q: { en: "Products above average price?", ka: "საშუალოზე ძვირი პროდუქტები?" }, a: ["WHERE price > (SELECT AVG(price) FROM products)", "WHERE price > AVG(price)"], c: 0, why: { en: "Aggregates can't go directly in WHERE.", ka: "aggregate-ები პირდაპირ WHERE-ში არ შეიძლება." } },
        { q: { en: "A subquery returning many ids is used with…", ka: "ბევრი id-ის დამბრუნებელი subquery გამოიყენება…" }, a: ["IN", "=", ">"], c: 0, why: { en: "= needs a single value.", ka: "=-ს ერთი მნიშვნელობა სჭირდება." } },
        { q: { en: "A subquery in FROM needs…", ka: "FROM-ში subquery-ს სჭირდება…" }, a: [{ en: "an alias", ka: "alias" }, { en: "ORDER BY", ka: "ORDER BY" }], c: 0, why: { en: "It acts as a table.", ka: "ცხრილივით მოქმედებს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries" }, { t: "W3Schools: EXISTS", u: "https://www.w3schools.com/sql/sql_exists.asp" }]
    },

    /* ---------------------------------------------------- 27 */
    {
      id: "alter-drop",
      title: { en: "ALTER and DROP", ka: "ALTER და DROP" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "alter table add column drop column alter column drop table drop database rename sp_rename",
      theory: {
        en: [
          "`ALTER TABLE` changes an existing table's **structure** without losing its data:\n- `ADD column type`: add a column\n- `ALTER COLUMN column newType`: change a type/size\n- `DROP COLUMN column`: remove a column (and its data)\n- `ADD CONSTRAINT …` / `DROP CONSTRAINT name`",
          "`DROP TABLE products;` deletes the whole table: structure **and** data. `DROP DATABASE ShopDb;` deletes the whole database. There's no undo.",
          "`IF EXISTS` avoids an error when the object isn't there: `DROP TABLE IF EXISTS tempData;`. Renaming in SQL Server: `EXEC sp_rename 'products.qty', 'quantity', 'COLUMN';`."
        ],
        ka: [
          "`ALTER TABLE` არსებული ცხრილის **სტრუქტურას** მონაცემების დაკარგვის გარეშე ცვლის:\n- `ADD column type`: სვეტის დამატება\n- `ALTER COLUMN column newType`: ტიპის/ზომის შეცვლა\n- `DROP COLUMN column`: სვეტის წაშლა (მისი მონაცემებით)\n- `ADD CONSTRAINT …` / `DROP CONSTRAINT name`",
          "`DROP TABLE products;` მთელ ცხრილს შლის: სტრუქტურასაც **და** მონაცემებსაც. `DROP DATABASE ShopDb;` მთელ ბაზას შლის. დაბრუნება შეუძლებელია.",
          "`IF EXISTS` შეცდომას აცილებს, როცა ობიექტი არ არსებობს: `DROP TABLE IF EXISTS tempData;`. გადარქმევა SQL Server-ში: `EXEC sp_rename 'products.qty', 'quantity', 'COLUMN';`."
        ]
      },
      code: {
        lang: "sql",
        src: `-- add a column (existing rows get NULL or the default)
ALTER TABLE products ADD discount decimal(5, 2) DEFAULT 0;

-- make a column bigger
ALTER TABLE products ALTER COLUMN productName varchar(250);

-- add a named constraint
ALTER TABLE products ADD CONSTRAINT CK_products_price CHECK (price >= 0);

-- remove it again
ALTER TABLE products DROP CONSTRAINT CK_products_price;

-- rename a column
EXEC sp_rename 'products.discount', 'discountPercent', 'COLUMN';

-- remove a column with its data
-- ALTER TABLE products DROP COLUMN discountPercent;

-- ⚠️ delete whole tables / databases
DROP TABLE IF EXISTS expensiveProducts;
-- DROP DATABASE ShopDb;`
      },
      explain: [
        { l: "2", en: "A new column; DEFAULT applies to new rows.", ka: "ახალი სვეტი; DEFAULT ახალ სტრიქონებზე ვრცელდება." },
        { l: "5", en: "Change the size of an existing column.", ka: "არსებული სვეტის ზომის შეცვლა." },
        { l: "8-11", en: "Add and drop a constraint by its name.", ka: "შეზღუდვის დამატება და წაშლა მისი სახელით." },
        { l: "14", en: "SQL Server's procedure for renaming.", ka: "SQL Server-ის პროცედურა გადარქმევისთვის." },
        { l: "20", en: "IF EXISTS: no error if the table is already gone.", ka: "IF EXISTS: შეცდომის გარეშე, თუ ცხრილი უკვე აღარ არის." }
      ],
      practice: [
        {
          task: { en: "Add a `phone varchar(20)` column to customers.", ka: "customers-ს დაამატე სვეტი `phone varchar(20)`." },
          solution: { lang: "sql", src: `ALTER TABLE customers ADD phone varchar(20);` }
        },
        {
          task: { en: "Add a `createdAt datetime` column with default GETDATE() to orders.", ka: "orders-ს დაამატე `createdAt datetime` სვეტი ნაგულისხმევად GETDATE()-ით." },
          solution: { lang: "sql", src: `ALTER TABLE orders ADD createdAt datetime DEFAULT GETDATE();` }
        },
        {
          task: { en: "What's the difference between `DELETE FROM t`, `TRUNCATE TABLE t` and `DROP TABLE t`?", ka: "რა განსხვავებაა `DELETE FROM t`, `TRUNCATE TABLE t` და `DROP TABLE t` შორის?" },
          note: { en: "DELETE removes rows (can filter with WHERE). TRUNCATE removes all rows fast and resets identity. DROP removes the table itself.", ka: "DELETE სტრიქონებს შლის (WHERE-ით ფილტრი შეიძლება). TRUNCATE ყველა სტრიქონს სწრაფად შლის და identity-ს ანულებს. DROP თავად ცხრილს შლის." }
        }
      ],
      tips: [
        { t: "do", en: "Name your constraints so they're easy to drop later.", ka: "შეზღუდვებს სახელები დაარქვი, რომ მოგვიანებით ადვილად წაშალო." },
        { t: "dont", en: "Never run DROP on a real database without a backup.", ka: "რეალურ ბაზაზე DROP backup-ის გარეშე არასდროს გაუშვა." },
        { t: "note", en: "Adding a NOT NULL column to a table with rows requires a DEFAULT.", ka: "სტრიქონებიან ცხრილზე NOT NULL სვეტის დამატებას DEFAULT სჭირდება." }
      ],
      quiz: [
        { q: { en: "Which adds a column?", ka: "რომელი ამატებს სვეტს?" }, a: ["ALTER TABLE t ADD col int", "INSERT COLUMN col", "UPDATE t ADD col"], c: 0, why: { en: "ALTER changes structure.", ka: "ALTER სტრუქტურას ცვლის." } },
        { q: { en: "`DROP TABLE t` removes…", ka: "`DROP TABLE t` შლის…" }, a: [{ en: "the table and its data", ka: "ცხრილს და მის მონაცემებს" }, { en: "only data", ka: "მხოლოდ მონაცემებს" }], c: 0, why: { en: "Everything.", ka: "ყველაფერს." } },
        { q: { en: "Avoid an error if the table doesn't exist?", ka: "როგორ ავიცილოთ შეცდომა, თუ ცხრილი არ არსებობს?" }, a: ["DROP TABLE IF EXISTS t", "DROP TABLE t SAFE"], c: 0, why: { en: "IF EXISTS.", ka: "IF EXISTS." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_alter.asp" }, { t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-table-transact-sql" }]
    },

    /* ---------------------------------------------------- 28 */
    {
      id: "views-indexes",
      title: { en: "Views and indexes", ka: "View-ები და ინდექსები" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "view create view saved query index create index performance clustered nonclustered",
      theory: {
        en: [
          "A **view** is a saved SELECT with a name. You query it like a table: `SELECT * FROM vCustomerTotals;`. It stores no data of its own; it runs its query each time.",
          "Why: hide complicated JOINs behind a simple name, reuse the same logic everywhere, and show users only certain columns.",
          "An **index** makes searching faster, like a book's index: instead of reading every row, SQL jumps to the right ones. `CREATE INDEX IX_products_category ON products(category);`",
          "A primary key gets an index automatically. Add indexes to columns you often use in WHERE, JOIN and ORDER BY (foreign keys especially). Too many indexes slow down INSERT/UPDATE, because each one must be updated too."
        ],
        ka: [
          "**View** სახელიანი შენახული SELECT-ია. მას ცხრილივით ეკითხები: `SELECT * FROM vCustomerTotals;`. საკუთარ მონაცემებს არ ინახავს; ყოველ ჯერზე თავის მოთხოვნას უშვებს.",
          "რისთვის: რთული JOIN-ების მარტივი სახელის მიღმა დამალვა, ერთი ლოგიკის ყველგან გამოყენება და მომხმარებლებისთვის მხოლოდ გარკვეული სვეტების ჩვენება.",
          "**ინდექსი** ძებნას აჩქარებს, წიგნის საძიებლის მსგავსად: ყველა სტრიქონის წაკითხვის ნაცვლად SQL პირდაპირ საჭირო სტრიქონებზე ხტება. `CREATE INDEX IX_products_category ON products(category);`",
          "primary key ინდექსს ავტომატურად იღებს. ინდექსები დაამატე სვეტებზე, რომლებსაც ხშირად იყენებ WHERE-ში, JOIN-სა და ORDER BY-ში (განსაკუთრებით foreign key-ებზე). ზედმეტად ბევრი ინდექსი INSERT/UPDATE-ს ანელებს, რადგან თითოეული მათგანიც უნდა განახლდეს."
        ]
      },
      code: {
        lang: "sql",
        src: `-- a view: a saved query
CREATE VIEW vCustomerTotals AS
SELECT c.customer_id,
       c.full_name,
       c.city,
       COUNT(o.order_id) AS orderCount,
       COALESCE(SUM(o.quantity * p.price), 0) AS totalSpent
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
LEFT JOIN products p ON o.product_id = p.product_id
GROUP BY c.customer_id, c.full_name, c.city;
GO

-- use it like a table
SELECT * FROM vCustomerTotals WHERE totalSpent > 100 ORDER BY totalSpent DESC;

-- indexes for frequent searches and joins
CREATE INDEX IX_orders_customer_id ON orders(customer_id);
CREATE INDEX IX_orders_product_id ON orders(product_id);
CREATE INDEX IX_products_category ON products(category);

-- remove them
-- DROP VIEW vCustomerTotals;
-- DROP INDEX IX_products_category ON products;`
      },
      explain: [
        { l: "2-11", en: "The complex JOIN + GROUP BY is saved under a name.", ka: "რთული JOIN + GROUP BY სახელით ინახება." },
        { l: "12", en: "CREATE VIEW must be alone in its batch: GO ends it.", ka: "CREATE VIEW თავის batch-ში მარტო უნდა იყოს: GO ასრულებს." },
        { l: "15", en: "Simple query on the view; it can be filtered and sorted.", ka: "მარტივი მოთხოვნა view-ზე; შეიძლება გაფილტვრა და დალაგება." },
        { l: "18-20", en: "Indexes on foreign keys and a frequently filtered column.", ka: "ინდექსები foreign key-ებზე და ხშირად გაფილტრულ სვეტზე." }
      ],
      practice: [
        {
          task: { en: "Create a view `vInStock` showing only products with quantity > 0.", ka: "შექმენი view `vInStock`, რომელიც მხოლოდ quantity > 0 პროდუქტებს აჩვენებს." },
          solution: { lang: "sql", src: `CREATE VIEW vInStock AS
SELECT productName, category, price, quantity
FROM products
WHERE quantity > 0;` }
        },
        {
          task: { en: "Customers are searched by email all the time. What do you add?", ka: "მომხმარებლებს მუდმივად ელფოსტით ეძებენ. რას დაამატებ?" },
          solution: { lang: "sql", src: `CREATE INDEX IX_customers_email ON customers(email);` },
          note: { en: "If email is UNIQUE, it already has an index.", ka: "თუ email UNIQUE-ია, ინდექსი უკვე აქვს." }
        },
        {
          task: { en: "Create a view `vOrderLines` (customer, product, quantity, line total, date), then use it to get total revenue per day.", ka: "შექმენი view `vOrderLines` (მომხმარებელი, პროდუქტი, რაოდენობა, სტრიქონის ჯამი, თარიღი) და მისით მიიღე ჯამური შემოსავალი დღეების მიხედვით." },
          solution: { lang: "sql", src: `CREATE VIEW vOrderLines AS
SELECT c.full_name, p.product_name, o.quantity,
       o.quantity * p.price AS lineTotal, o.order_date
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p ON o.product_id = p.product_id;
GO
SELECT order_date, SUM(lineTotal) AS revenue
FROM vOrderLines
GROUP BY order_date
ORDER BY order_date;` }
        }
      ],
      tips: [
        { t: "do", en: "Index foreign key columns: JOINs become much faster on big tables.", ka: "foreign key სვეტებს ინდექსი გაუკეთე: დიდ ცხრილებზე JOIN-ები ბევრად სწრაფდება." },
        { t: "dont", en: "Don't index every column: it costs disk space and slows down writes.", ka: "ყველა სვეტს ნუ გაუკეთებ ინდექსს: დისკის ადგილს იკავებს და ჩაწერას ანელებს." },
        { t: "note", en: "Naming convention: views start with v (vCustomerTotals), indexes with IX_.", ka: "სახელდების კონვენცია: view-ები v-თი იწყება (vCustomerTotals), ინდექსები IX_-ით." }
      ],
      quiz: [
        { q: { en: "A view stores…", ka: "view ინახავს…" }, a: [{ en: "a query (not its own data)", ka: "მოთხოვნას (და არა საკუთარ მონაცემებს)" }, { en: "a copy of the data", ka: "მონაცემების ასლს" }], c: 0, why: { en: "It runs the query each time.", ka: "ყოველ ჯერზე მოთხოვნას უშვებს." } },
        { q: { en: "What does an index improve?", ka: "რას აუმჯობესებს ინდექსი?" }, a: [{ en: "Search speed", ka: "ძებნის სიჩქარეს" }, { en: "Insert speed", ka: "ჩასმის სიჩქარეს" }], c: 0, why: { en: "Writes get slightly slower.", ka: "ჩაწერა ოდნავ ნელდება." } },
        { q: { en: "Does a primary key have an index?", ka: "აქვს primary key-ს ინდექსი?" }, a: [{ en: "Yes, automatically", ka: "კი, ავტომატურად" }, { en: "No", ka: "არა" }], c: 0, why: { en: "A clustered index by default.", ka: "ნაგულისხმევად clustered index." } }
      ],
      links: [{ t: "W3Schools: views", u: "https://www.w3schools.com/sql/sql_view.asp" }, { t: "W3Schools: indexes", u: "https://www.w3schools.com/sql/sql_create_index.asp" }]
    },

    /* ---------------------------------------------------- 29 */
    {
      id: "procedures",
      title: { en: "Stored procedures", ka: "Stored procedure-ები" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "stored procedure create procedure exec parameters @ variable declare output",
      theory: {
        en: [
          "A **stored procedure** is named SQL code saved in the database, like a C# method. Create it once with `CREATE PROCEDURE`, run it with `EXEC name`.",
          "**Parameters** start with `@`: `CREATE PROCEDURE GetProductsByCategory @category varchar(100) AS …`, called as `EXEC GetProductsByCategory @category = 'Audio';`. Parameters can have defaults.",
          "Local variables: `DECLARE @total decimal(10,2); SET @total = …;` or `SELECT @total = SUM(…)`.",
          "Why: logic lives in one place, the app calls one name, and parameters protect against **SQL injection** (user input is never glued into SQL text)."
        ],
        ka: [
          "**Stored procedure** ბაზაში შენახული სახელიანი SQL კოდია, C#-ის მეთოდის მსგავსად. ერთხელ ქმნი `CREATE PROCEDURE`-ით, უშვებ `EXEC name`-ით.",
          "**პარამეტრები** `@`-ით იწყება: `CREATE PROCEDURE GetProductsByCategory @category varchar(100) AS …`, გამოძახება: `EXEC GetProductsByCategory @category = 'Audio';`. პარამეტრებს შეიძლება ნაგულისხმევი მნიშვნელობა ჰქონდეს.",
          "ლოკალური ცვლადები: `DECLARE @total decimal(10,2); SET @total = …;` ან `SELECT @total = SUM(…)`.",
          "რისთვის: ლოგიკა ერთ ადგილასაა, აპლიკაცია ერთ სახელს იძახებს, პარამეტრები კი **SQL injection**-ისგან იცავს (მომხმარებლის შეყვანა SQL ტექსტს არასდროს ეწებება)."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE PROCEDURE GetProductsByCategory
    @category varchar(100),
    @maxPrice decimal(10, 2) = 100000      -- default value
AS
BEGIN
    SELECT productName, price, quantity
    FROM products
    WHERE category = @category AND price <= @maxPrice
    ORDER BY price;
END;
GO

EXEC GetProductsByCategory @category = 'Audio';
EXEC GetProductsByCategory @category = 'Phone', @maxPrice = 850;

-- a procedure that changes data
CREATE PROCEDURE SellProduct
    @productId int,
    @amount int
AS
BEGIN
    UPDATE products SET quantity = quantity - @amount WHERE id = @productId;

    DECLARE @left int;
    SELECT @left = quantity FROM products WHERE id = @productId;
    PRINT CONCAT('Left in stock: ', @left);
END;
GO

EXEC SellProduct @productId = 7, @amount = 2;`
      },
      explain: [
        { l: "1-3", en: "Name and parameters; @maxPrice has a default.", ka: "სახელი და პარამეტრები; @maxPrice-ს ნაგულისხმევი აქვს." },
        { l: "4-10", en: "The body between BEGIN and END uses the parameters like variables.", ka: "ტანი BEGIN-სა და END-ს შორის პარამეტრებს ცვლადებივით იყენებს." },
        { l: "13-14", en: "Run it with named arguments; the default is used when omitted.", ka: "გაშვება დასახელებული არგუმენტებით; გამოტოვებისას ნაგულისხმევი გამოიყენება." },
        { l: "22", en: "The procedure can modify data.", ka: "პროცედურას მონაცემების შეცვლა შეუძლია." },
        { l: "24-26", en: "A local variable filled by a SELECT, then printed.", ka: "ლოკალური ცვლადი, SELECT-ით შევსებული, შემდეგ დაბეჭდილი." }
      ],
      practice: [
        {
          task: { en: "Create `GetCustomersByCity @city nvarchar(50)`.", ka: "შექმენი `GetCustomersByCity @city nvarchar(50)`." },
          solution: { lang: "sql", src: `CREATE PROCEDURE GetCustomersByCity @city nvarchar(50)
AS
BEGIN
    SELECT * FROM customers WHERE city = @city;
END;
GO
EXEC GetCustomersByCity @city = N'თბილისი';` }
        },
        {
          task: { en: "Create `AddProduct` that inserts a product from 4 parameters.", ka: "შექმენი `AddProduct`, რომელიც პროდუქტს 4 პარამეტრით ჩასვამს." },
          solution: { lang: "sql", src: `CREATE PROCEDURE AddProduct
    @name varchar(150), @category varchar(100), @price decimal(10, 2), @quantity int
AS
BEGIN
    INSERT INTO products (productName, category, price, quantity)
    VALUES (@name, @category, @price, @quantity);
END;` }
        },
        {
          task: { en: "Improve SellProduct: if there isn't enough stock, print a message and change nothing.", ka: "გააუმჯობესე SellProduct: თუ მარაგი საკმარისი არ არის, შეტყობინება დაბეჭდე და არაფერი შეცვალო." },
          solution: { lang: "sql", src: `ALTER PROCEDURE SellProduct @productId int, @amount int
AS
BEGIN
    DECLARE @stock int;
    SELECT @stock = quantity FROM products WHERE id = @productId;

    IF @stock < @amount
        PRINT 'Not enough stock';
    ELSE
        UPDATE products SET quantity = quantity - @amount WHERE id = @productId;
END;` }
        }
      ],
      tips: [
        { t: "do", en: "From C#, call procedures (or parameterized queries) instead of concatenating strings.", ka: "C#-იდან პროცედურები (ან პარამეტრიზებული მოთხოვნები) გამოიძახე, სტრინგების შეერთების ნაცვლად." },
        { t: "dont", en: "CREATE PROCEDURE twice gives \"already exists\": use ALTER or CREATE OR ALTER.", ka: "CREATE PROCEDURE ორჯერ „already exists“-ს იძლევა: ALTER ან CREATE OR ALTER გამოიყენე." },
        { t: "note", en: "`EXEC sp_help 'products'` is itself a built-in procedure: it describes a table.", ka: "`EXEC sp_help 'products'` თავადაც ჩაშენებული პროცედურაა: ცხრილს აღწერს." }
      ],
      quiz: [
        { q: { en: "How do you run a procedure?", ka: "როგორ გავუშვათ პროცედურა?" }, a: ["EXEC name", "CALL name()", "RUN name"], c: 0, why: { en: "EXEC / EXECUTE in T-SQL.", ka: "T-SQL-ში EXEC / EXECUTE." } },
        { q: { en: "Parameters and variables in T-SQL start with…", ka: "T-SQL-ში პარამეტრები და ცვლადები იწყება…" }, a: ["@", "$", "#"], c: 0, why: { en: "@category.", ka: "@category." } },
        { q: { en: "A security benefit of parameters?", ka: "პარამეტრების უსაფრთხოების სარგებელი?" }, a: [{ en: "Protection against SQL injection", ka: "SQL injection-ისგან დაცვა" }, { en: "Encrypted data", ka: "დაშიფრული მონაცემები" }], c: 0, why: { en: "Input stays data, never code.", ka: "შეყვანა მონაცემად რჩება და არასდროს კოდად." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/sql/sql_stored_procedures.asp" }, { t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/create-a-stored-procedure" }]
    },

    /* ---------------------------------------------------- 30 */
    {
      id: "transactions",
      title: { en: "Transactions", ka: "ტრანზაქციები" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "transaction begin tran commit rollback try catch atomic ACID bank transfer",
      theory: {
        en: [
          "A **transaction** groups several statements into **one unit**: either **all** succeed, or **none** are applied. Classic example: a bank transfer. Taking money from A and adding it to B must happen together.",
          "- `BEGIN TRANSACTION`: start\n- `COMMIT`: save everything\n- `ROLLBACK`: undo everything since BEGIN",
          "Combined with `BEGIN TRY … END TRY BEGIN CATCH … END CATCH` (like C#'s try/catch): if any statement fails, the CATCH block rolls back.",
          "Bonus: wrapping a risky UPDATE/DELETE in BEGIN TRAN lets you check the result with SELECT and ROLLBACK if it's wrong. Transactions are the A (Atomicity) in **ACID**."
        ],
        ka: [
          "**ტრანზაქცია** რამდენიმე ბრძანებას **ერთ ერთეულად** აერთიანებს: ან **ყველა** წარმატებით სრულდება, ან **არც ერთი** არ გამოიყენება. კლასიკური მაგალითი: საბანკო გადარიცხვა. A-დან ფულის გამოკლება და B-ზე დამატება ერთად უნდა მოხდეს.",
          "- `BEGIN TRANSACTION`: დაწყება\n- `COMMIT`: ყველაფრის შენახვა\n- `ROLLBACK`: BEGIN-ის შემდეგ ყველაფრის გაუქმება",
          "`BEGIN TRY … END TRY BEGIN CATCH … END CATCH`-თან ერთად (C#-ის try/catch-ის მსგავსად): თუ რომელიმე ბრძანება ჩავარდა, CATCH ბლოკი rollback-ს აკეთებს.",
          "ბონუსი: სარისკო UPDATE/DELETE-ის BEGIN TRAN-ში მოქცევით შედეგს SELECT-ით შეამოწმებ და, თუ არასწორია, ROLLBACK გააკეთებ. ტრანზაქციები **ACID**-ის A-ა (Atomicity)."
        ]
      },
      code: {
        lang: "sql",
        src: `CREATE TABLE accounts (
    accountId int primary key,
    owner nvarchar(50),
    balance decimal(10, 2) check (balance >= 0)
);
INSERT INTO accounts VALUES (1, N'ნინო', 500), (2, N'საბა', 100);

-- transfer 200 from Nino to Saba: all or nothing
BEGIN TRY
    BEGIN TRANSACTION;
        UPDATE accounts SET balance = balance - 200 WHERE accountId = 1;
        UPDATE accounts SET balance = balance + 200 WHERE accountId = 2;
    COMMIT;
    PRINT 'Transfer done';
END TRY
BEGIN CATCH
    ROLLBACK;
    PRINT 'Transfer failed: ' + ERROR_MESSAGE();
END CATCH;

-- a safety net for risky changes
BEGIN TRANSACTION;
DELETE FROM products WHERE price < 50;
SELECT COUNT(*) FROM products;   -- check the result…
ROLLBACK;                        -- …not what I wanted: undo
-- COMMIT;                       -- …or keep it`
      },
      explain: [
        { l: "4", en: "CHECK: a balance can't go below 0, so an overdraft makes the UPDATE fail.", ka: "CHECK: ბალანსი 0-ზე ქვემოთ ვერ ჩავა, ამიტომ ზედმეტი გატანა UPDATE-ს ჩააგდებს." },
        { l: "10-13", en: "Both updates are one unit; COMMIT saves them together.", ka: "ორივე update ერთი ერთეულია; COMMIT ორივეს ერთად ინახავს." },
        { l: "16-19", en: "On any error, ROLLBACK undoes everything since BEGIN.", ka: "ნებისმიერი შეცდომისას ROLLBACK BEGIN-ის შემდეგ ყველაფერს აუქმებს." },
        { l: "22-25", en: "Try a change, inspect it, then undo or keep it.", ka: "ცვლილების ცდა, შემოწმება და შემდეგ გაუქმება ან შენახვა." }
      ],
      practice: [
        {
          task: { en: "What happens if you transfer 900 from Nino (balance 500) with the code above?", ka: "რა მოხდება, თუ ზემოთ მოცემული კოდით ნინოდან (ბალანსი 500) 900-ს გადარიცხავ?" },
          note: { en: "The first UPDATE violates the CHECK (balance >= 0), CATCH runs ROLLBACK, and neither account changes.", ka: "პირველი UPDATE CHECK-ს არღვევს (balance >= 0), CATCH ROLLBACK-ს უშვებს და არც ერთი ანგარიში არ იცვლება." }
        },
        {
          task: { en: "Wrap \"create an order + reduce stock\" in a transaction.", ka: "„შეკვეთის შექმნა + მარაგის შემცირება“ ტრანზაქციაში მოაქციე." },
          solution: { lang: "sql", src: `BEGIN TRY
    BEGIN TRANSACTION;
        INSERT INTO orders (customer_id, product_id, quantity) VALUES (1, 2, 3);
        UPDATE products SET stock = stock - 3 WHERE product_id = 2;
    COMMIT;
END TRY
BEGIN CATCH
    ROLLBACK;
    PRINT ERROR_MESSAGE();
END CATCH;` }
        },
        {
          task: { en: "Turn the transfer into a procedure `Transfer @from, @to, @amount`.", ka: "გადარიცხვა პროცედურად აქციე: `Transfer @from, @to, @amount`." },
          solution: { lang: "sql", src: `CREATE PROCEDURE Transfer @from int, @to int, @amount decimal(10, 2)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;
            UPDATE accounts SET balance = balance - @amount WHERE accountId = @from;
            UPDATE accounts SET balance = balance + @amount WHERE accountId = @to;
        COMMIT;
    END TRY
    BEGIN CATCH
        ROLLBACK;
        THROW;   -- pass the error to the caller
    END CATCH;
END;` }
        }
      ],
      tips: [
        { t: "do", en: "Keep transactions short: they lock the rows they touch.", ka: "ტრანზაქციები მოკლე შეინარჩუნე: ისინი შეხებულ სტრიქონებს ბლოკავს." },
        { t: "dont", en: "Never leave a transaction open (BEGIN without COMMIT/ROLLBACK): other users get blocked.", ka: "ტრანზაქცია ღიად არასდროს დატოვო (BEGIN COMMIT/ROLLBACK-ის გარეშე): სხვა მომხმარებლები იბლოკებიან." },
        { t: "note", en: "Entity Framework's SaveChanges() runs inside a transaction automatically.", ka: "Entity Framework-ის SaveChanges() ავტომატურად ტრანზაქციაში სრულდება." }
      ],
      quiz: [
        { q: { en: "What does ROLLBACK do?", ka: "რას აკეთებს ROLLBACK?" }, a: [{ en: "Undoes all changes since BEGIN TRANSACTION", ka: "BEGIN TRANSACTION-ის შემდეგ ყველა ცვლილებას აუქმებს" }, { en: "Saves changes", ka: "ცვლილებებს ინახავს" }], c: 0, why: { en: "COMMIT saves.", ka: "COMMIT ინახავს." } },
        { q: { en: "Why use a transaction for a transfer?", ka: "რატომ გამოვიყენოთ ტრანზაქცია გადარიცხვისთვის?" }, a: [{ en: "Both updates succeed or neither does", ka: "ორივე update სრულდება ან არც ერთი" }, { en: "It's faster", ka: "უფრო სწრაფია" }], c: 0, why: { en: "Money can't vanish halfway.", ka: "ფული შუა გზაზე ვერ გაქრება." } },
        { q: { en: "The A in ACID stands for…", ka: "ACID-ში A ნიშნავს…" }, a: ["Atomicity", "Availability", "Accuracy"], c: 0, why: { en: "All or nothing.", ka: "ყველაფერი ან არაფერი." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/begin-transaction-transact-sql" }]
    },

    /* ---------------------------------------------------- 31 */
    {
      id: "normalization",
      title: { en: "Normalization", ka: "ნორმალიზაცია" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "normalization 1NF 2NF 3NF redundancy duplicate data design tables",
      theory: {
        en: [
          "**Normalization** means designing tables so each fact is stored **only once**. Repeated data causes problems: if a customer's city is copied into every order, changing it means updating many rows, and a mistake leaves the data inconsistent.",
          "The first three normal forms, simply:\n- **1NF**: one value per cell, no lists (\"Phone, Laptop\") and no repeating columns (phone1, phone2, phone3)\n- **2NF**: every column depends on the **whole** primary key\n- **3NF**: columns depend **only** on the key, not on other non-key columns (store city with the customer, not with the order)",
          "In practice: one table per \"thing\" (customers, products, orders), connected by foreign keys, plus junction tables for many-to-many. That's exactly the design from lecture 32."
        ],
        ka: [
          "**ნორმალიზაცია** ცხრილების ისე დაპროექტებაა, რომ თითოეული ფაქტი **მხოლოდ ერთხელ** ინახებოდეს. გამეორებული მონაცემები პრობლემებს იწვევს: თუ მომხმარებლის ქალაქი ყველა შეკვეთაში კოპირდება, მისი შეცვლა ბევრი სტრიქონის განახლებას ნიშნავს, შეცდომა კი მონაცემებს არათანმიმდევრულს ტოვებს.",
          "პირველი სამი ნორმალური ფორმა, მარტივად:\n- **1NF**: ერთი მნიშვნელობა თითო უჯრაში, სიების გარეშე („Phone, Laptop“) და განმეორებადი სვეტების გარეშე (phone1, phone2, phone3)\n- **2NF**: ყველა სვეტი **მთელ** primary key-ზეა დამოკიდებული\n- **3NF**: სვეტები **მხოლოდ** გასაღებზეა დამოკიდებული და არა სხვა არა-გასაღებ სვეტებზე (ქალაქი მომხმარებელთან ინახება და არა შეკვეთასთან)",
          "პრაქტიკაში: თითო ცხრილი თითოეული „რამისთვის“ (customers, products, orders), foreign key-ებით დაკავშირებული, პლუს შუალედური ცხრილები many-to-many-სთვის. ზუსტად ესაა ლექცია 32-ის დიზაინი."
        ]
      },
      code: {
        lang: "sql",
        src: `-- ❌ NOT normalized: everything in one table
-- orderId | customerName | customerCity | products            | prices
-- 1       | Nino         | Tbilisi      | 'Saperavi, Borjomi' | '25, 2.5'
-- 2       | Nino         | Tbilisi      | 'Saperavi'          | '25'
-- problems: lists in cells, Nino's city repeated, prices repeated

-- ✅ normalized: each fact once
CREATE TABLE customers (
    customer_id int identity primary key,
    full_name nvarchar(100) not null,
    city nvarchar(50)                          -- stored once per customer
);

CREATE TABLE products (
    product_id int identity primary key,
    product_name nvarchar(100) not null,
    price decimal(6, 2)                        -- stored once per product
);

CREATE TABLE orders (
    order_id int identity primary key,
    customer_id int foreign key references customers(customer_id),
    order_date date default getdate()
);

CREATE TABLE order_items (                     -- one row per product in an order
    order_id int foreign key references orders(order_id),
    product_id int foreign key references products(product_id),
    quantity int check (quantity > 0),
    primary key (order_id, product_id)
);`
      },
      explain: [
        { l: "2-5", en: "Lists in cells (breaks 1NF) and repeated customer data (breaks 3NF).", ka: "სიები უჯრებში (არღვევს 1NF-ს) და გამეორებული მომხმარებლის მონაცემები (არღვევს 3NF-ს)." },
        { l: "8-12", en: "Customer data lives in one place only.", ka: "მომხმარებლის მონაცემები მხოლოდ ერთ ადგილასაა." },
        { l: "20-24", en: "An order points to its customer instead of copying the name and city.", ka: "შეკვეთა თავის მომხმარებელზე მიუთითებს, სახელისა და ქალაქის კოპირების ნაცვლად." },
        { l: "26-31", en: "Order lines: many products per order, one value per cell; a composite primary key.", ka: "შეკვეთის სტრიქონები: ბევრი პროდუქტი თითო შეკვეთაში, ერთი მნიშვნელობა უჯრაში; შედგენილი primary key." }
      ],
      practice: [
        {
          task: { en: "A `students` table has columns phone1, phone2, phone3. What's wrong and how do you fix it?", ka: "`students` ცხრილს აქვს სვეტები phone1, phone2, phone3. რა არის არასწორი და როგორ გაასწორებ?" },
          solution: { lang: "sql", src: `CREATE TABLE student_phones (
    id int identity primary key,
    studentId int foreign key references students(studentId),
    phone varchar(20) not null
);` },
          note: { en: "Repeating columns break 1NF; a separate table allows any number of phones.", ka: "განმეორებადი სვეტები 1NF-ს არღვევს; ცალკე ცხრილი ნებისმიერი რაოდენობის ნომერს უშვებს." }
        },
        {
          task: { en: "`orders(orderId, customerId, customerEmail, amount)`: which normal form is broken?", ka: "`orders(orderId, customerId, customerEmail, amount)`: რომელი ნორმალური ფორმა ირღვევა?" },
          note: { en: "3NF: customerEmail depends on customerId, not on orderId. Keep email only in customers.", ka: "3NF: customerEmail customerId-ზეა დამოკიდებული და არა orderId-ზე. email მხოლოდ customers-ში შეინახე." }
        },
        {
          task: { en: "Design a normalized library: books, authors (a book can have several authors), members and loans.", ka: "დააპროექტე ნორმალიზებული ბიბლიოთეკა: წიგნები, ავტორები (წიგნს რამდენიმე ავტორი შეიძლება ჰყავდეს), წევრები და გატანები." },
          note: { en: "books(bookId, title, year), authors(authorId, name), book_authors(bookId FK, authorId FK), members(memberId, name, email), loans(loanId, bookId FK, memberId FK, loanDate, returnDate).", ka: "books(bookId, title, year), authors(authorId, name), book_authors(bookId FK, authorId FK), members(memberId, name, email), loans(loanId, bookId FK, memberId FK, loanDate, returnDate)." }
        }
      ],
      tips: [
        { t: "do", en: "Ask for every column: \"does this describe the thing this table is about?\" If not, it belongs elsewhere.", ka: "თითოეულ სვეტზე იკითხე: „აღწერს ეს იმ რამეს, რომელსაც ეს ცხრილი ეხება?“ თუ არა, სხვაგან ეკუთვნის." },
        { t: "dont", en: "Never store comma-separated lists in a column.", ka: "სვეტში მძიმით გამოყოფილი სიები არასდროს შეინახო." },
        { t: "note", en: "Reports sometimes denormalize on purpose for speed, but start normalized.", ka: "ანგარიშები ზოგჯერ სიჩქარისთვის განზრახ დენორმალიზდება, მაგრამ დაიწყე ნორმალიზებულით." }
      ],
      quiz: [
        { q: { en: "Main goal of normalization?", ka: "ნორმალიზაციის მთავარი მიზანი?" }, a: [{ en: "Store each fact only once", ka: "თითოეული ფაქტი მხოლოდ ერთხელ შეინახოს" }, { en: "Make tables bigger", ka: "ცხრილების გაზრდა" }], c: 0, why: { en: "Less duplication, fewer inconsistencies.", ka: "ნაკლები დუბლირება, ნაკლები შეუსაბამობა." } },
        { q: { en: "A cell with \"Phone, Laptop\" breaks…", ka: "უჯრა „Phone, Laptop“-ით არღვევს…" }, a: ["1NF", "3NF"], c: 0, why: { en: "One value per cell.", ka: "თითო უჯრაში ერთი მნიშვნელობა." } },
        { q: { en: "Customer's city stored in every order breaks…", ka: "მომხმარებლის ქალაქი ყველა შეკვეთაში შენახული არღვევს…" }, a: ["3NF", "1NF"], c: 0, why: { en: "It depends on the customer, not the order.", ka: "მომხმარებელზეა დამოკიდებული და არა შეკვეთაზე." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description" }]
    }
  ]
});
