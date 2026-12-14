# WebDev Class · ვებ-დეველოპმენტი

A bilingual (Georgian / English) learning site for the STEP front-end and back-end course.
Plain HTML, CSS and JavaScript: **no installs and no build step**. Double-click `index.html` and it opens in any browser.

- Front-end: Tools, HTML, CSS, JavaScript, Angular
- Back-end: C#, SQL (SQL Server / T-SQL)
- 181 lessons. Each one has Theory → Code + line-by-line explanation → Practice (with solutions) → Tips → Mini quiz
- Every subject has a final test: 15 random questions with a score
- KA/EN switch, light/dark mode, progress checkmarks, search (press `/`), copy buttons. The browser remembers your language, theme and progress.

---

## Folder map

```
index.html          the page (you rarely need to touch it)
css/style.css       all styles; the accent colour is --accent at the top
js/app.js           the app: router, sidebar, lessons, quizzes, tests, search
js/i18n.js          interface texts (buttons, labels) in KA and EN
data/course.js      ← THE LIST OF SUBJECT FILES (order = order in the sidebar)
data/_template.js   ← copy-paste template for a subject and a lesson
data/front/*.js     one file per front-end subject
data/back/*.js      one file per back-end subject
vendor/             Prism (syntax highlighting) and fonts, bundled offline
```

---

## How to add a new lesson to an existing subject

1. Open the subject's file, for example `data/back/sql.js`.
2. Find the `lessons: [ … ]` list. Each lesson is one `{ … }` block, and the blocks are separated by commas.
3. Copy one lesson block from `data/_template.js` (or copy an existing lesson) and paste it where you want it in the list. The position in the list is the position in the sidebar.
4. Give it a **unique `id`** (lowercase, no spaces, e.g. `"window-functions"`). The address becomes `#/back/sql/window-functions`.
5. Fill in the fields:

| field | what goes in |
|---|---|
| `title` | `{ en: "…", ka: "…" }` |
| `from` | optional, e.g. `{ en: "Lecture 33", ka: "ლექცია 33" }` |
| `keywords` | optional extra words for search |
| `theory` | `{ en: [paragraphs], ka: [paragraphs] }`, with **the same number of paragraphs in both** |
| `code` | `{ lang: "sql", src: \`…\` }`. Languages: `html css scss js ts cs sql bash json` |
| `explain` | `[{ l: "3", en, ka }, { l: "5-7", en, ka }]`: line numbers of the code above |
| `practice` | 2–3 items: `{ task: {en,ka}, solution: {lang, src}, note: {en,ka} }` (solution and note are optional) |
| `tips` | `[{ t: "do" \| "dont" \| "note", en, ka }]` |
| `quiz` | 3–5 items: `{ q: {en,ka}, a: [options], c: indexOfCorrect, why: {en,ka} }`. `c` starts at 0 |
| `links` | `[{ t: "MDN", u: "https://…" }]` |

6. Save the file and refresh the browser. The lesson's quiz questions are also added to the subject's final test automatically.

**Tip:** a lesson with only `id` and `title` (no `theory`) shows in the sidebar as "soon", which is handy for planning.

### Formatting you can use inside any text
- `` `code` `` → inline code
- `**bold**` → **bold**, `*italic*` → *italic*
- `[text](https://…)` → a link
- a line that starts with `- ` → a bullet (separate lines with `\n`)

### Two escaping rules for code inside `` src: `…` ``
Code sits inside a JavaScript template literal (backticks), so:
- a backtick in your code is written as `` \` ``
- `${` in your code is written as `\${` (JS template strings, Angular)
- a backslash is written as `\\` (e.g. C# `"\\n"` shows as `"\n"`)

---

## How to add a new subject

1. Copy `data/_template.js` into `data/front/` or `data/back/` and rename it, e.g. `data/back/aspnet.js`.
2. Change `id`, `track` (`"front"` or `"back"`), `title`, `tagline` and `intro`, then write the lessons.
3. Open `data/course.js` and add the path to the list:
   ```js
   "data/back/csharp.js",
   "data/back/sql.js",
   "data/back/aspnet.js"   // ← new
   ```
4. Refresh. The subject appears in the sidebar, on the track home page, in search, and it gets its own final test.

Optional: add `finalExtra: [ …quiz items… ]` to a subject to add questions that appear only in its final test.

## How to change interface texts
Open `js/i18n.js`. Every button and label is there twice, under `ka` and under `en`.

## How to change the accent colour
At the top of `css/style.css`, change `--accent` (light mode) and the `--accent` inside `[data-theme="dark"]`.

---

## ქართულად, მოკლედ

- **ახალი გაკვეთილი:** გახსენი საგნის ფაილი (მაგ. `data/back/sql.js`). `lessons: [ … ]` სიაში ჩასვი ერთი `{ … }` ბლოკი `data/_template.js`-იდან და მიეცი უნიკალური `id`. შეინახე და გვერდი განაახლე.
- **ახალი საგანი:** დააკოპირე `data/_template.js` `data/front/` ან `data/back/` საქაღალდეში და შეავსე. შემდეგ მისი მისამართი დაამატე `data/course.js`-ის სიაში.
- **ინტერფეისის ტექსტები:** `js/i18n.js`.
- **კოდში:** backtick იწერება როგორც `` \` ``, `${` როგორც `\${`, `\` კი როგორც `\\`.
- `theory`-ში ქართულ და ინგლისურ ვერსიებს აბზაცების ერთნაირი რაოდენობა უნდა ჰქონდეს.
