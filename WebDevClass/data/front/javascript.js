/* =========================================================
   JAVASCRIPT — Front-end track
   Based on class notes (frontend__მასალა, lectures 23–41)
   + MDN / W3Schools for the gaps. Template: data/_template.js
   NOTE: code examples are inside `template strings`, so a backtick
   inside the code is written as \` and a dollar-brace as \${
   ========================================================= */
Course.subject({
  id: "javascript",
  track: "front",
  title: { en: "JavaScript", ka: "JavaScript" },
  tagline: { en: "Variables, conditions, loops, functions, the DOM, events, fetch, classes.", ka: "ცვლადები, პირობები, ციკლები, ფუნქციები, DOM, მოვლენები, fetch, კლასები." },
  intro: {
    en: "JavaScript makes pages **interactive**. We start with variables and end with APIs, storage and classes.",
    ka: "JavaScript გვერდებს **ინტერაქტიულს** ხდის. ვიწყებთ ცვლადებით და ვასრულებთ API-ებით, საცავით და კლასებით."
  },

  lessons: [
    /* ---------------------------------------------------- 1 */
    {
      id: "intro",
      title: { en: "Adding JS to a page and the console", ka: "JS-ის დაკავშირება და console" },
      from: { en: "Lecture 23", ka: "ლექცია 23" },
      keywords: "script src main.js console.log console.error console.warn devtools",
      theory: {
        en: [
          "JavaScript (JS) is the programming language of the browser. HTML is the structure, CSS the look, and JS the **behavior**: clicks, calculations, loading data.",
          "We connect a JS file to HTML right before the closing `</body>` tag: `<script src=\"main.js\"></script>`. At that point all the HTML above already exists, so JS can find and change it. (Or put it in the head with `defer`.)",
          "The **console** is our best friend for testing. Open it with F12 → Console. We print to it with:\n- `console.log(\"info\")`: normal information\n- `console.error(\"error\")`: shown in red\n- `console.warn(\"warning\")`: shown in yellow",
          "Comments: `// one line` or `/* several lines */`."
        ],
        ka: [
          "JavaScript (JS) ბრაუზერის პროგრამირების ენაა. HTML სტრუქტურაა, CSS იერსახე, JS კი **ქცევა**: დაჭერები, გამოთვლები, მონაცემების ჩატვირთვა.",
          "JS ფაილს HTML-ს body-ის დამხურავი თეგის წინ ვუკავშირებთ: `<script src=\"main.js\"></script>`. ამ დროს ზემოთ მოცემული მთელი HTML უკვე არსებობს, ამიტომ JS მას იპოვის და შეცვლის. (ან head-ში ჩაწერე `defer`-ით.)",
          "**Console** ტესტირებისთვის ჩვენი საუკეთესო მეგობარია. გახსენი F12 → Console. მასში ასე ვბეჭდავთ:\n- `console.log(\"info\")`: ჩვეულებრივი ინფორმაცია\n- `console.error(\"error\")`: წითლად ჩანს\n- `console.warn(\"warning\")`: ყვითლად ჩანს",
          "კომენტარები: `// ერთი ხაზი` ან `/* რამდენიმე ხაზი */`."
        ]
      },
      code: {
        lang: "html",
        src: `<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="UTF-8">
  <title>JS start</title>
</head>
<body>
  <h1>Hello</h1>

  <script src="main.js"></script>
</body>
</html>

<!-- main.js -->
<script>
  // this is a comment
  console.log("Page loaded!");
  console.warn("This is a warning");
  console.error("Something went wrong");
  console.log(2 + 3);
</script>`
      },
      explain: [
        { l: "10", en: "The script tag, placed right before `</body>`.", ka: "script თეგი, `</body>`-ს წინ განთავსებული." },
        { l: "17", en: "Prints text to the console. Strings go in quotes.", ka: "ტექსტს console-ში ბეჭდავს. სტრინგი ბრჭყალებში იწერება." },
        { l: "18-19", en: "Warnings appear in yellow, errors in red.", ka: "გაფრთხილება ყვითლად ჩანს, შეცდომა — წითლად." },
        { l: "20", en: "JS calculates first, then prints 5.", ka: "JS ჯერ ითვლის, შემდეგ ბეჭდავს 5-ს." }
      ],
      practice: [
        {
          task: { en: "Create `main.js`, connect it, and print your name to the console.", ka: "შექმენი `main.js`, დააკავშირე და console-ში შენი სახელი დაბეჭდე." },
          solution: { lang: "js", src: `console.log("Nino");` }
        },
        {
          task: { en: "Print the result of 12 × 7 and a warning that says \"done\".", ka: "დაბეჭდე 12 × 7-ის შედეგი და გაფრთხილება „done“." },
          solution: { lang: "js", src: `console.log(12 * 7);
console.warn("done");` }
        },
        {
          task: { en: "You put `<script src=\"main.js\">` in the head (without defer) and `document.querySelector(\"h1\")` returns `null`. Why? Give two fixes.", ka: "`<script src=\"main.js\">` head-ში ჩასვი (defer-ის გარეშე) და `document.querySelector(\"h1\")` აბრუნებს `null`-ს. რატომ? დაასახელე ორი გამოსავალი." },
          note: { en: "The script ran before the `<h1>` existed. Fix 1: move the script before `</body>`. Fix 2: keep it in the head with `defer`.", ka: "სკრიპტი `<h1>`-ის შექმნამდე გაეშვა. გამოსავალი 1: სკრიპტი `</body>`-ს წინ გადაიტანე. გამოსავალი 2: head-ში დატოვე `defer`-ით." }
        }
      ],
      tips: [
        { t: "do", en: "Keep the console open while coding: errors show the file and line number.", ka: "კოდის წერისას console ღია გქონდეს: შეცდომა ფაილს და ხაზის ნომერს აჩვენებს." },
        { t: "dont", en: "Don't write JS inside `onclick=\"\"` attributes in big projects; keep it in .js files.", ka: "დიდ პროექტებში JS `onclick=\"\"` ატრიბუტებში ნუ დაწერ; .js ფაილებში შეინახე." },
        { t: "note", en: "JS is case-sensitive: `console.Log` is an error.", ka: "JS-ში ასოების ზომას მნიშვნელობა აქვს: `console.Log` შეცდომაა." }
      ],
      quiz: [
        { q: { en: "Where is the classic place for the `<script>` tag?", ka: "სად არის `<script>` თეგის კლასიკური ადგილი?" }, a: [{ en: "Right before `</body>`", ka: "`</body>`-ს წინ" }, { en: "Inside `<title>`", ka: "`<title>`-ში" }, { en: "Before `<!DOCTYPE>`", ka: "`<!DOCTYPE>`-მდე" }], c: 0, why: { en: "Then the HTML above already exists.", ka: "მაშინ ზემოთ მოცემული HTML უკვე არსებობს." } },
        { q: { en: "Which shows a message in red in the console?", ka: "რომელი აჩვენებს შეტყობინებას console-ში წითლად?" }, a: ["console.log", "console.warn", "console.error"], c: 2, why: { en: "error = red, warn = yellow.", ka: "error = წითელი, warn = ყვითელი." } },
        { q: { en: "How do you open the console?", ka: "როგორ გავხსნათ console?" }, a: ["F12 → Console", "Ctrl + S", "Alt + F4"], c: 0, why: { en: "F12 opens DevTools.", ka: "F12 DevTools-ს ხსნის." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_whereto.asp" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "variables",
      title: { en: "var, let, const", ka: "var, let, const" },
      from: { en: "Lecture 23", ka: "ლექცია 23" },
      keywords: "variable var let const scope block global redeclare reassign ცვლადი",
      theory: {
        en: [
          "A **variable** is a named box that stores a value. JS has three keywords to create one:",
          "- `var`: the old way. Function/global scope, and can be **re-declared** with the same name (which hides bugs)\n- `let`: **block scope** (lives only inside its `{ }`), can't be re-declared, but its value can be **changed**\n- `const`: block scope, can't be re-declared and its value can't be re-assigned. It **must** get a value when declared",
          "Rule of thumb: use `const` by default, `let` when the value will change (counters, totals), and avoid `var`.",
          "Names: start with a letter, `_` or `$`; no spaces; use camelCase: `firstName`, `totalPrice`."
        ],
        ka: [
          "**ცვლადი** სახელიანი ყუთია, რომელიც მნიშვნელობას ინახავს. JS-ში მის შესაქმნელად სამი სიტყვაა:",
          "- `var`: ძველი გზა. ფუნქციის/გლობალური scope, და ერთი და იმავე სახელით შეიძლება **ხელახლა დეკლარირება** (რაც შეცდომებს მალავს)\n- `let`: **ბლოკის scope** (მხოლოდ თავის `{ }`-ში ცოცხლობს), ხელახლა დეკლარირება არ შეიძლება, მაგრამ მნიშვნელობის **შეცვლა** შეიძლება\n- `const`: ბლოკის scope, ხელახლა დეკლარირება და მნიშვნელობის შეცვლა არ შეიძლება. დეკლარაციისას **აუცილებლად** უნდა მიენიჭოს მნიშვნელობა",
          "მარტივი წესი: ნაგულისხმევად `const` გამოიყენე, `let` — როცა მნიშვნელობა შეიცვლება (მთვლელი, ჯამი), `var`-ს კი მოერიდე.",
          "სახელები: იწყება ასოთი, `_`-ით ან `$`-ით; სფეისის გარეშე; camelCase: `firstName`, `totalPrice`."
        ]
      },
      code: {
        lang: "js",
        src: `var a = 12;
var a = "andro";      // allowed with var (dangerous!)

let score = 0;
score = score + 10;   // OK: let can change
// let score = 5;     // ❌ SyntaxError: already declared

const birthday = "24 August";
// birthday = "1 May"; // ❌ TypeError: assignment to constant
// const x;            // ❌ must be initialized

if (true) {
  let inside = "only here";
  console.log(inside);  // works
}
// console.log(inside); // ❌ ReferenceError: not defined outside the block`
      },
      explain: [
        { l: "1-2", en: "`var` lets you declare the same name twice: the second silently replaces the first.", ka: "`var` ერთი სახელის ორჯერ დეკლარირების საშუალებას იძლევა: მეორე პირველს ჩუმად ცვლის." },
        { l: "4-5", en: "`let` value is changed: score is now 10.", ka: "`let`-ის მნიშვნელობა შეიცვალა: score ახლა 10-ია." },
        { l: "8", en: "A `const` gets its value immediately and keeps it.", ka: "`const` მნიშვნელობას ეგრევე იღებს და ინარჩუნებს." },
        { l: "12-15", en: "`inside` exists only within the `{ }` block.", ka: "`inside` მხოლოდ `{ }` ბლოკში არსებობს." }
      ],
      practice: [
        {
          task: { en: "Create a constant with your city and a variable `age`, then increase age by 1.", ka: "შექმენი კონსტანტა შენი ქალაქით და ცვლადი `age`, შემდეგ age 1-ით გაზარდე." },
          solution: { lang: "js", src: `const city = "Tbilisi";
let age = 20;
age = age + 1;
console.log(city, age); // Tbilisi 21` }
        },
        {
          task: { en: "Which keyword fits? (a) the value of π, (b) a game score, (c) the number of clicks.", ka: "რომელი სიტყვა უხდება? (ა) π-ის მნიშვნელობა, (ბ) თამაშის ქულა, (გ) დაჭერების რაოდენობა." },
          note: { en: "(a) `const`, it never changes. (b) and (c) `let`, they change.", ka: "(ა) `const`, არასდროს იცვლება. (ბ) და (გ) `let`, იცვლება." }
        },
        {
          task: { en: "Predict the output, then run it: `let x = 1; { let x = 2; console.log(x); } console.log(x);`", ka: "გამოიცანი შედეგი და შემდეგ გაუშვი: `let x = 1; { let x = 2; console.log(x); } console.log(x);`" },
          note: { en: "2, then 1. The inner `x` is a different variable that lives only inside the block.", ka: "2, შემდეგ 1. შიდა `x` სხვა ცვლადია, რომელიც მხოლოდ ბლოკში ცოცხლობს." }
        }
      ],
      tips: [
        { t: "do", en: "Start with `const`; change to `let` only if you need to reassign.", ka: "დაიწყე `const`-ით; `let`-ზე მხოლოდ მაშინ გადადი, როცა მნიშვნელობის შეცვლა გჭირდება." },
        { t: "dont", en: "Don't use `var` in new code.", ka: "ახალ კოდში `var` ნუ გამოიყენებ." },
        { t: "note", en: "A `const` array or object can still change its *contents* (`arr.push(…)`); you just can't assign a new one.", ka: "`const` მასივის ან ობიექტის *შიგთავსი* მაინც შეიძლება შეიცვალოს (`arr.push(…)`); უბრალოდ ახალს ვერ მიანიჭებ." }
      ],
      quiz: [
        { q: { en: "Which keyword can NOT be reassigned?", ka: "რომელი სიტყვის ხელახლა მინიჭება არ შეიძლება?" }, a: ["var", "let", "const"], c: 2, why: { en: "const = constant.", ka: "const = მუდმივი." } },
        { q: { en: "What is block scope?", ka: "რა არის ბლოკის scope?" }, a: [{ en: "The variable lives only inside its `{ }`", ka: "ცვლადი მხოლოდ თავის `{ }`-ში ცოცხლობს" }, { en: "The variable is global", ka: "ცვლადი გლობალურია" }, { en: "The variable is blocked", ka: "ცვლადი დაბლოკილია" }], c: 0, why: { en: "let and const are block-scoped.", ka: "let და const ბლოკის scope-ს ექვემდებარება." } },
        { q: { en: "`const x;` without a value…", ka: "`const x;` მნიშვნელობის გარეშე…" }, a: [{ en: "is an error", ka: "შეცდომაა" }, { en: "is undefined", ka: "undefined-ია" }, { en: "is 0", ka: "0-ია" }], c: 0, why: { en: "const must be initialized when declared.", ka: "const დეკლარაციისას უნდა მიენიჭოს." } },
        { q: { en: "Which name follows camelCase?", ka: "რომელი სახელი მიჰყვება camelCase-ს?" }, a: ["total_price", "TotalPrice", "totalPrice", "total-price"], c: 2, why: { en: "lowercase first word, capital first letter of the next words.", ka: "პირველი სიტყვა პატარა ასოთი, დანარჩენები დიდი პირველი ასოთი." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_let.asp" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "data-types",
      title: { en: "Data types and typeof", ka: "მონაცემთა ტიპები და typeof" },
      from: { en: "Lecture 23", ka: "ლექცია 23" },
      keywords: "number string boolean object array null undefined NaN typeof type",
      theory: {
        en: [
          "Every value has a **type**:\n- `number`: a number, whole or decimal: `42`, `3.14`\n- `string`: text in quotes: `\"hello\"`, `'hi'`\n- `boolean`: `true` or `false`\n- `undefined`: a variable that has no value yet\n- `null`: \"nothing\", set on purpose\n- `object`: objects `{}` and arrays `[]`",
          "`typeof value` tells you the type: `typeof 5` → `\"number\"`.",
          "Two surprises to remember:\n- `NaN` (\"Not a Number\") is the result of a broken calculation like `\"abc\" * 2`, yet `typeof NaN` is `\"number\"`\n- `typeof null` is `\"object\"` (an old bug that stayed for compatibility)"
        ],
        ka: [
          "ყველა მნიშვნელობას **ტიპი** აქვს:\n- `number`: რიცხვი, მთელი ან ათწილადი: `42`, `3.14`\n- `string`: ტექსტი ბრჭყალებში: `\"hello\"`, `'hi'`\n- `boolean`: `true` ან `false`\n- `undefined`: ცვლადი, რომელსაც ჯერ მნიშვნელობა არ აქვს\n- `null`: „არაფერი“, განზრახ მინიჭებული\n- `object`: ობიექტები `{}` და მასივები `[]`",
          "`typeof value` გეტყვის ტიპს: `typeof 5` → `\"number\"`.",
          "ორი სიურპრიზი, რომელიც უნდა დაიმახსოვრო:\n- `NaN` („Not a Number“, არ არის რიცხვი) არასწორი გამოთვლის შედეგია, მაგ. `\"abc\" * 2`, მაგრამ `typeof NaN` არის `\"number\"`\n- `typeof null` არის `\"object\"` (ძველი შეცდომა, რომელიც თავსებადობისთვის დარჩა)"
        ]
      },
      code: {
        lang: "js",
        src: `const age = 21;
const name = "Andro";
const isStudent = true;
let phone;
const car = null;
const user = { name: "Kaxa", age: 15 };
const grades = [12, 9, 11];

console.log(typeof age);       // "number"
console.log(typeof name);      // "string"
console.log(typeof isStudent); // "boolean"
console.log(typeof phone);     // "undefined"
console.log(typeof car);       // "object"  (!)
console.log(typeof user);      // "object"
console.log(typeof grades);    // "object"
console.log("abc" * 2);        // NaN
console.log(typeof NaN);       // "number"  (!)`
      },
      explain: [
        { l: "4", en: "Declared but never given a value: `undefined`.", ka: "დეკლარირებულია, მაგრამ მნიშვნელობა არ მიუღია: `undefined`." },
        { l: "5", en: "`null` is set on purpose: \"no car\".", ka: "`null` განზრახაა მინიჭებული: „მანქანა არ არის“." },
        { l: "13", en: "The famous quirk: null reports \"object\".", ka: "ცნობილი უცნაურობა: null „object“-ს აბრუნებს." },
        { l: "15", en: "Arrays are objects too. To check for an array use `Array.isArray(grades)`.", ka: "მასივიც ობიექტია. მასივის შესამოწმებლად `Array.isArray(grades)` გამოიყენე." },
        { l: "16-17", en: "A broken math operation gives NaN, whose type is still number.", ka: "არასწორი მათემატიკური ოპერაცია NaN-ს იძლევა, რომლის ტიპიც მაინც number-ია." }
      ],
      practice: [
        {
          task: { en: "Create one variable of each type: number, string, boolean, and print each `typeof`.", ka: "შექმენი თითო ცვლადი თითოეული ტიპის: number, string, boolean და დაბეჭდე თითოეულის `typeof`." },
          solution: { lang: "js", src: `const n = 10, s = "hi", b = false;
console.log(typeof n, typeof s, typeof b);` }
        },
        {
          task: { en: "What is `typeof \"5\"` and `typeof 5`? Why different?", ka: "რა არის `typeof \"5\"` და `typeof 5`? რატომ განსხვავდება?" },
          note: { en: "\"string\" and \"number\". Quotes make it text.", ka: "„string“ და „number“. ბრჭყალები მას ტექსტად აქცევს." }
        },
        {
          task: { en: "Write a check that prints \"not a number!\" if `const result = Number(\"12a\")` is NaN.", ka: "დაწერე შემოწმება, რომელიც დაბეჭდავს „not a number!“-ს, თუ `const result = Number(\"12a\")` NaN-ია." },
          solution: { lang: "js", src: `const result = Number("12a");
if (Number.isNaN(result)) {
  console.log("not a number!");
}` },
          note: { en: "`result === NaN` is always false (NaN isn't equal to anything, even itself), so use `Number.isNaN()`.", ka: "`result === NaN` ყოველთვის false-ია (NaN არაფერს უდრის, თავის თავსაც კი), ამიტომ `Number.isNaN()` გამოიყენე." }
        }
      ],
      tips: [
        { t: "do", en: "Use `Array.isArray()` to detect arrays, not typeof.", ka: "მასივის ამოსაცნობად `Array.isArray()` გამოიყენე და არა typeof." },
        { t: "dont", en: "Don't compare with `=== NaN`; use `Number.isNaN()`.", ka: "`=== NaN`-ით ნუ შეადარებ; `Number.isNaN()` გამოიყენე." },
        { t: "note", en: "`undefined` = not set yet; `null` = set to \"nothing\" on purpose.", ka: "`undefined` = ჯერ არ მინიჭებულა; `null` = განზრახ „არაფერი“." }
      ],
      quiz: [
        { q: { en: "`typeof true` is…", ka: "`typeof true` არის…" }, a: ["\"true\"", "\"boolean\"", "\"string\"", "\"object\""], c: 1, why: { en: "true/false are booleans.", ka: "true/false boolean-ია." } },
        { q: { en: "`typeof null` returns…", ka: "`typeof null` აბრუნებს…" }, a: ["\"null\"", "\"undefined\"", "\"object\""], c: 2, why: { en: "A historical quirk of JS.", ka: "JS-ის ისტორიული უცნაურობა." } },
        { q: { en: "What is the value of a variable declared with `let x;`?", ka: "რა მნიშვნელობა აქვს `let x;`-ით გამოცხადებულ ცვლადს?" }, a: ["null", "0", "undefined", "\"\""], c: 2, why: { en: "No value assigned = undefined.", ka: "მნიშვნელობა არ მინიჭებია = undefined." } },
        { q: { en: "`\"hello\" * 3` gives…", ka: "`\"hello\" * 3` იძლევა…" }, a: ["\"hellohellohello\"", "NaN", "0", { en: "an error", ka: "შეცდომას" }], c: 1, why: { en: "Text can't be multiplied: Not a Number.", ka: "ტექსტი არ მრავლდება: Not a Number." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_datatypes.asp" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "operators",
      title: { en: "Operators", ka: "ოპერატორები" },
      from: { en: "Lectures 23, 26", ka: "ლექციები 23, 26" },
      keywords: "+ - * / % ** == === != !== > < >= <= += -= *= /= ++ -- modulus",
      theory: {
        en: [
          "**Arithmetic**: `+` add, `-` subtract, `*` multiply, `/` divide, `%` remainder (modulus), `**` power. `%` is very useful: `n % 2 === 0` means n is even.",
          "**Comparison** (the result is `true` or `false`): `>`, `<`, `>=`, `<=`, and equality:\n- `==` checks only the value: `5 == \"5\"` is `true` (it converts types)\n- `===` checks value **and** type: `5 === \"5\"` is `false`. **Recommended.**\n- `!=` and `!==` are the \"not equal\" versions",
          "**Assignment shortcuts**: `x += 5` means `x = x + 5`; also `-=`, `*=`, `/=`. `x++` adds 1, `x--` subtracts 1.",
          "Careful with `+`: if one side is a string, it **joins** instead of adding: `\"5\" + 2` = `\"52\"`."
        ],
        ka: [
          "**არითმეტიკული**: `+` მიმატება, `-` გამოკლება, `*` გამრავლება, `/` გაყოფა, `%` ნაშთი, `**` ხარისხი. `%` ძალიან გამოსადეგია: `n % 2 === 0` ნიშნავს, რომ n ლუწია.",
          "**შედარების** (შედეგი `true` ან `false`): `>`, `<`, `>=`, `<=` და ტოლობა:\n- `==` ამოწმებს მხოლოდ მნიშვნელობას: `5 == \"5\"` არის `true` (ტიპებს გარდაქმნის)\n- `===` ამოწმებს მნიშვნელობას **და** ტიპს: `5 === \"5\"` არის `false`. **რეკომენდებულია.**\n- `!=` და `!==` „არ უდრის“ ვერსიებია",
          "**მინიჭების შემოკლებები**: `x += 5` ნიშნავს `x = x + 5`; ასევე `-=`, `*=`, `/=`. `x++` 1-ს ამატებს, `x--` 1-ს აკლებს.",
          "ფრთხილად `+`-თან: თუ ერთი მხარე სტრინგია, ის **აერთებს** მიმატების ნაცვლად: `\"5\" + 2` = `\"52\"`."
        ]
      },
      code: {
        lang: "js",
        src: `console.log(10 + 3);   // 13
console.log(10 % 3);   // 1  (remainder)
console.log(2 ** 3);   // 8  (2 to the power 3)

console.log(5 == "5");   // true  (only the value)
console.log(5 === "5");  // false (value + type)
console.log(7 !== 8);    // true

let total = 100;
total += 50;   // 150
total -= 20;   // 130
total *= 2;    // 260

let count = 0;
count++;       // 1

console.log("5" + 2);  // "52" (string joining!)
console.log("5" - 2);  // 3   (minus converts to number)`
      },
      explain: [
        { l: "2", en: "10 divided by 3 is 3 with remainder 1.", ka: "10 გაყოფილი 3-ზე არის 3, ნაშთი 1." },
        { l: "5-6", en: "The difference between loose and strict equality.", ka: "განსხვავება არამკაცრ და მკაცრ ტოლობას შორის." },
        { l: "10-12", en: "Short forms that change `total` step by step.", ka: "მოკლე ფორმები, რომლებიც `total`-ს ნაბიჯ-ნაბიჯ ცვლის." },
        { l: "17-18", en: "`+` with a string joins; `-` has no text meaning, so JS converts to numbers.", ka: "`+` სტრინგთან აერთებს; `-`-ს ტექსტური მნიშვნელობა არ აქვს, ამიტომ JS რიცხვად გარდაქმნის." }
      ],
      practice: [
        {
          task: { en: "Check whether 27 is even or odd using `%`.", ka: "`%`-ით შეამოწმე, 27 ლუწია თუ კენტი." },
          solution: { lang: "js", src: `console.log(27 % 2 === 0); // false → odd` }
        },
        {
          task: { en: "Start with `let money = 1000;`. Spend 250, then earn 10% interest. Use shortcut operators.", ka: "დაიწყე `let money = 1000;`-ით. დახარჯე 250, შემდეგ დაირიცხე 10% პროცენტი. გამოიყენე შემოკლებული ოპერატორები." },
          solution: { lang: "js", src: `let money = 1000;
money -= 250;    // 750
money *= 1.1;    // 825
console.log(money);` }
        },
        {
          task: { en: "`const a = prompt(\"number\")` and `const b = 5`. Why does `a + b` give \"105\" when the user types 10? Fix it.", ka: "`const a = prompt(\"number\")` და `const b = 5`. რატომ იძლევა `a + b` „105“-ს, როცა მომხმარებელი 10-ს წერს? გაასწორე." },
          solution: { lang: "js", src: `const a = Number(prompt("number"));
const b = 5;
console.log(a + b); // 15` },
          note: { en: "`prompt` always returns a string, so `+` joined the text.", ka: "`prompt` ყოველთვის სტრინგს აბრუნებს, ამიტომ `+`-მა ტექსტი შეაერთა." }
        }
      ],
      tips: [
        { t: "do", en: "Always use `===` and `!==`.", ka: "ყოველთვის `===` და `!==` გამოიყენე." },
        { t: "dont", en: "`=` assigns, `===` compares. `if (x = 5)` is a bug.", ka: "`=` ანიჭებს, `===` ადარებს. `if (x = 5)` შეცდომაა." },
        { t: "note", en: "Decimal math isn't perfect: `0.1 + 0.2` = `0.30000000000000004`. Round money with `toFixed(2)`.", ka: "ათწილადებით გამოთვლა იდეალური არ არის: `0.1 + 0.2` = `0.30000000000000004`. ფული `toFixed(2)`-ით დაამრგვალე." }
      ],
      quiz: [
        { q: { en: "`17 % 5` = ?", ka: "`17 % 5` = ?" }, a: ["3", "2", "3.4", "12"], c: 1, why: { en: "17 = 5 × 3 + 2.", ka: "17 = 5 × 3 + 2." } },
        { q: { en: "`\"3\" === 3` is…", ka: "`\"3\" === 3` არის…" }, a: ["true", "false"], c: 1, why: { en: "Different types: string vs number.", ka: "სხვადასხვა ტიპი: string და number." } },
        { q: { en: "`x += 3` means…", ka: "`x += 3` ნიშნავს…" }, a: ["x = 3", "x = x + 3", "x = x * 3", "x == 3"], c: 1, why: { en: "Add and assign.", ka: "მიუმატე და მიანიჭე." } },
        { q: { en: "`\"2\" + 2` gives…", ka: "`\"2\" + 2` იძლევა…" }, a: ["4", "\"22\"", "NaN", "22"], c: 1, why: { en: "With a string, + joins text.", ka: "სტრინგთან + ტექსტს აერთებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Math" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_operators.asp" }]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: "user-input",
      title: { en: "prompt, alert, confirm", ka: "prompt, alert, confirm" },
      from: { en: "Lecture 23", ka: "ლექცია 23" },
      keywords: "prompt alert confirm Number input dialog",
      theory: {
        en: [
          "Three built-in browser dialogs let us talk to the user without any HTML:\n- `alert(\"message\")`: shows a message with an OK button\n- `prompt(\"question\")`: asks for text and returns what the user typed\n- `confirm(\"are you sure?\")`: returns `true` (OK) or `false` (Cancel)",
          "`prompt` **always returns a string** (or `null` if the user presses Cancel). To get a number, wrap it: `Number(prompt(\"Enter your age\"))`.",
          "These dialogs are great for practice, but real sites use HTML forms and nicer popups (like SweetAlert2), because these block the whole page and can't be styled."
        ],
        ka: [
          "სამი ჩაშენებული ბრაუზერის დიალოგი მომხმარებელთან HTML-ის გარეშე საუბრის საშუალებას გვაძლევს:\n- `alert(\"შეტყობინება\")`: შეტყობინებას OK ღილაკით აჩვენებს\n- `prompt(\"კითხვა\")`: ტექსტს ითხოვს და აბრუნებს იმას, რაც მომხმარებელმა დაწერა\n- `confirm(\"დარწმუნებული ხარ?\")`: აბრუნებს `true`-ს (OK) ან `false`-ს (Cancel)",
          "`prompt` **ყოველთვის სტრინგს აბრუნებს** (ან `null`-ს, თუ მომხმარებელი Cancel-ს დააჭერს). რიცხვის მისაღებად შეფუთე: `Number(prompt(\"შეიყვანე ასაკი\"))`.",
          "ეს დიალოგები ვარჯიშისთვის შესანიშნავია, მაგრამ რეალური საიტები HTML ფორმებს და უფრო ლამაზ popup-ებს (მაგ. SweetAlert2) იყენებენ, რადგან ეს დიალოგები მთელ გვერდს ბლოკავს და მათი გასტილვა შეუძლებელია."
        ]
      },
      code: {
        lang: "js",
        src: `const name = prompt("What is your name?");
const age = Number(prompt("How old are you?"));

alert("Hello, " + name + "!");

if (confirm("Do you want to see your age next year?")) {
  alert("Next year you'll be " + (age + 1));
} else {
  alert("OK, maybe later.");
}`
      },
      explain: [
        { l: "1", en: "Whatever the user types is stored as a string.", ka: "რასაც მომხმარებელი დაწერს, სტრინგად ინახება." },
        { l: "2", en: "`Number()` turns the text into a number so we can do math.", ka: "`Number()` ტექსტს რიცხვად აქცევს, რომ გამოთვლა შევძლოთ." },
        { l: "4", en: "Joining strings with `+` to build a message.", ka: "სტრინგების `+`-ით შეერთება შეტყობინების ასაწყობად." },
        { l: "6", en: "`confirm` returns true/false, which goes straight into the `if`.", ka: "`confirm` აბრუნებს true/false-ს, რაც პირდაპირ `if`-ში გადადის." },
        { l: "7", en: "Parentheses make JS add first, then join the text.", ka: "ფრჩხილები JS-ს ჯერ მიმატებას აიძულებს, შემდეგ ტექსტის შეერთებას." }
      ],
      practice: [
        {
          task: { en: "Ask for the user's city and show it in an alert.", ka: "ჰკითხე მომხმარებელს ქალაქი და alert-ში აჩვენე." },
          solution: { lang: "js", src: `const city = prompt("Your city?");
alert("You live in " + city);` }
        },
        {
          task: { en: "Ask for two numbers and alert their sum.", ka: "მოითხოვე ორი რიცხვი და alert-ით მათი ჯამი აჩვენე." },
          solution: { lang: "js", src: `const a = Number(prompt("First number"));
const b = Number(prompt("Second number"));
alert(a + b);` }
        },
        {
          task: { en: "Ask \"Delete this file?\" with confirm, and print \"deleted\" or \"cancelled\" to the console.", ka: "confirm-ით იკითხე „წავშალო ეს ფაილი?“ და console-ში დაბეჭდე „deleted“ ან „cancelled“." },
          solution: { lang: "js", src: `const ok = confirm("Delete this file?");
console.log(ok ? "deleted" : "cancelled");` }
        }
      ],
      tips: [
        { t: "do", en: "Always convert prompt answers you'll calculate with: `Number(…)`.", ka: "prompt-ის პასუხი, რომლითაც გამოთვლას აპირებ, ყოველთვის გარდაქმენი: `Number(…)`." },
        { t: "dont", en: "Don't use alert/prompt in real projects: they block the page and look different in every browser.", ka: "რეალურ პროექტებში alert/prompt ნუ გამოიყენებ: გვერდს ბლოკავს და ყველა ბრაუზერში სხვანაირად გამოიყურება." },
        { t: "note", en: "Cancel on a prompt returns `null`, not an empty string.", ka: "prompt-ზე Cancel აბრუნებს `null`-ს და არა ცარიელ სტრინგს." }
      ],
      quiz: [
        { q: { en: "What does `prompt` return when the user types 25?", ka: "რას აბრუნებს `prompt`, როცა მომხმარებელი 25-ს წერს?" }, a: ["25 (number)", "\"25\" (string)", "true"], c: 1, why: { en: "prompt always returns text.", ka: "prompt ყოველთვის ტექსტს აბრუნებს." } },
        { q: { en: "What does `confirm` return?", ka: "რას აბრუნებს `confirm`?" }, a: [{ en: "true or false", ka: "true ან false" }, { en: "the typed text", ka: "დაწერილ ტექსტს" }, { en: "nothing", ka: "არაფერს" }], c: 0, why: { en: "OK = true, Cancel = false.", ka: "OK = true, Cancel = false." } },
        { q: { en: "Which only shows a message?", ka: "რომელი მხოლოდ შეტყობინებას აჩვენებს?" }, a: ["alert", "prompt", "confirm"], c: 0, why: { en: "alert has just an OK button.", ka: "alert-ს მხოლოდ OK ღილაკი აქვს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_popup.asp" }]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: "strings",
      title: { en: "Strings and template literals", ka: "სტრინგები და template literal" },
      from: { en: "Lecture 23", ka: "ლექცია 23" },
      keywords: "string concatenation template literal backtick ${} quotes escape",
      theory: {
        en: [
          "A **string** is text. It can be written in double quotes `\"…\"`, single quotes `'…'` or backticks `` `…` ``.",
          "There are two ways to join text with variables:\n- with `+`: `\"Hello \" + name + \"!\"`\n- with a **template literal** (backticks): `` `Hello ${name}!` ``. Anything inside `${ }` is calculated and inserted.",
          "Template literals are easier to read, can include any expression (`${a + b}`, `${age >= 18 ? \"adult\" : \"teen\"}`) and can span several lines, which is perfect for building HTML in JS.",
          "Each character has an **index** starting from 0: `\"JS\"[0]` is `\"J\"`. `.length` gives the number of characters."
        ],
        ka: [
          "**სტრინგი** ტექსტია. შეიძლება დაიწეროს ორმაგ ბრჭყალებში `\"…\"`, ერთმაგ ბრჭყალებში `'…'` ან backtick-ებში `` `…` ``.",
          "ტექსტის ცვლადებთან შეერთების ორი გზა არსებობს:\n- `+`-ით: `\"გამარჯობა \" + name + \"!\"`\n- **template literal**-ით (backtick-ები): `` `გამარჯობა ${name}!` ``. ყველაფერი, რაც `${ }`-შია, გამოითვლება და ჩაისმება.",
          "template literal უფრო ადვილად იკითხება, ნებისმიერ გამოსახულებას იტევს (`${a + b}`, `${age >= 18 ? \"adult\" : \"teen\"}`) და რამდენიმე ხაზზე შეიძლება დაიწეროს, რაც JS-ში HTML-ის ასაწყობად იდეალურია.",
          "ყოველ სიმბოლოს **ინდექსი** აქვს, რომელიც 0-დან იწყება: `\"JS\"[0]` არის `\"J\"`. `.length` სიმბოლოების რაოდენობას იძლევა."
        ]
      },
      code: {
        lang: "js",
        src: `const name = "Mate";
const age = 21;

// 1) joining with +
console.log("Hello " + name + ", you are " + age + "!");

// 2) template literal
console.log(\`Hello \${name}, you are \${age}!\`);
console.log(\`Next year: \${age + 1}\`);

// multi-line HTML
const card = \`
  <div class="card">
    <h3>\${name}</h3>
    <p>Age: \${age}</p>
  </div>\`;

console.log(name.length); // 4
console.log(name[0]);     // "M"`
      },
      explain: [
        { l: "5", en: "The old way: many `+` and quotes, easy to forget a space.", ka: "ძველი გზა: ბევრი `+` და ბრჭყალი, სფეისის დავიწყება ადვილია." },
        { l: "8", en: "The same sentence with backticks and `${}`: cleaner.", ka: "იგივე წინადადება backtick-ებით და `${}`-ით: უფრო სუფთაა." },
        { l: "9", en: "Any expression works inside `${}`.", ka: "`${}`-ში ნებისმიერი გამოსახულება მუშაობს." },
        { l: "12-16", en: "A multi-line HTML string, ready to put on the page.", ka: "მრავალხაზიანი HTML სტრინგი, გვერდზე ჩასასმელად მზად." },
        { l: "18-19", en: "Length and the first character.", ka: "სიგრძე და პირველი სიმბოლო." }
      ],
      practice: [
        {
          task: { en: "With a template literal, print: \"My name is ___ and I live in ___\".", ka: "template literal-ით დაბეჭდე: „მე მქვია ___ და ვცხოვრობ ___-ში“." },
          solution: { lang: "js", src: `const n = "Luka", c = "Batumi";
console.log(\`My name is \${n} and I live in \${c}\`);` }
        },
        {
          task: { en: "Print the last character of any word, using `.length`.", ka: "`.length`-ის გამოყენებით დაბეჭდე ნებისმიერი სიტყვის ბოლო სიმბოლო." },
          solution: { lang: "js", src: `const word = "JavaScript";
console.log(word[word.length - 1]); // "t"` }
        },
        {
          task: { en: "Build an HTML product card string from `const product = { title: \"Phone\", price: 899 }` with a template literal and put it in `document.body.innerHTML`.", ka: "`const product = { title: \"Phone\", price: 899 }`-დან template literal-ით ააწყე პროდუქტის ბარათის HTML სტრინგი და ჩასვი `document.body.innerHTML`-ში." },
          solution: { lang: "js", src: `const product = { title: "Phone", price: 899 };
document.body.innerHTML = \`
  <div class="card">
    <h3>\${product.title}</h3>
    <p>\${product.price} ₾</p>
  </div>\`;` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer template literals for any text with variables.", ka: "ცვლადებიან ტექსტში template literal ამჯობინე." },
        { t: "dont", en: "`${}` only works inside backticks, not inside \"double\" quotes.", ka: "`${}` მხოლოდ backtick-ებში მუშაობს და არა „ორმაგ“ ბრჭყალებში." },
        { t: "note", en: "The backtick key is usually left of the 1 key (in the Georgian layout switch to English first).", ka: "backtick ღილაკი ჩვეულებრივ 1-ის მარცხნივაა (ქართულ განლაგებაში ჯერ ინგლისურზე გადართე)." }
      ],
      quiz: [
        { q: { en: "Which uses a template literal correctly?", ka: "რომელი იყენებს template literal-ს სწორად?" }, a: ["\"Hi ${name}\"", "`Hi ${name}`", "'Hi ${name}'"], c: 1, why: { en: "Only backticks evaluate `${}`.", ka: "`${}`-ს მხოლოდ backtick-ები ითვლის." } },
        { q: { en: "`\"Hello\".length` = ?", ka: "`\"Hello\".length` = ?" }, a: ["4", "5", "6"], c: 1, why: { en: "H-e-l-l-o = 5 characters.", ka: "H-e-l-l-o = 5 სიმბოლო." } },
        { q: { en: "What's the index of the first character?", ka: "რა ინდექსი აქვს პირველ სიმბოლოს?" }, a: ["0", "1", "-1"], c: 0, why: { en: "Counting starts at 0.", ka: "თვლა 0-დან იწყება." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_string_templates.asp" }]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: "string-methods",
      title: { en: "String methods", ka: "სტრინგის მეთოდები" },
      from: { en: "Lecture 25", ka: "ლექცია 25" },
      keywords: "length search indexOf includes trim trimStart trimEnd toUpperCase toLowerCase slice substring replace replaceAll split",
      theory: {
        en: [
          "Strings come with ready-made **methods**. They never change the original string; they return a new one.",
          "- `.length`: the number of characters\n- `.search(\"word\")` / `.indexOf(\"word\")`: the index where the word starts, or `-1` if not found\n- `.includes(\"word\")`: `true`/`false`\n- `.trim()`: removes spaces from both ends; `.trimStart()` / `.trimEnd()` (also `trimLeft`/`trimRight`) from one side\n- `.toUpperCase()` / `.toLowerCase()`: all capital / all small letters\n- `.slice(start, end)`: cuts by index (end not included); with one argument it goes to the end\n- `.substring(start, end)`: practically the same as slice\n- `.replace(a, b)`: replaces only the **first** match; `.replaceAll(a, b)`: replaces **all**\n- `.split(\",\")`: splits into an array"
        ],
        ka: [
          "სტრინგებს მზა **მეთოდები** აქვს. ისინი ორიგინალ სტრინგს არასდროს ცვლის; ახალს აბრუნებს.",
          "- `.length`: სიმბოლოების რაოდენობა\n- `.search(\"word\")` / `.indexOf(\"word\")`: ინდექსი, საიდანაც სიტყვა იწყება, ან `-1`, თუ ვერ იპოვა\n- `.includes(\"word\")`: `true`/`false`\n- `.trim()`: ორივე მხრიდან სფეისებს აშორებს; `.trimStart()` / `.trimEnd()` (ასევე `trimLeft`/`trimRight`) — ერთი მხრიდან\n- `.toUpperCase()` / `.toLowerCase()`: ყველა ასო დიდი / პატარა\n- `.slice(start, end)`: ინდექსებით ჭრის (end არ შედის); ერთი არგუმენტით ბოლომდე მიდის\n- `.substring(start, end)`: პრაქტიკულად იგივე ფუნქციონალი\n- `.replace(a, b)`: ცვლის მხოლოდ **პირველ** დამთხვევას; `.replaceAll(a, b)`: ცვლის **ყველას**\n- `.split(\",\")`: მასივად ყოფს"
        ]
      },
      code: {
        lang: "js",
        src: `const text = "  Learn JavaScript at Step  ";

console.log(text.length);              // 28
const clean = text.trim();             // "Learn JavaScript at Step"
console.log(clean.toUpperCase());      // "LEARN JAVASCRIPT AT STEP"
console.log(clean.search("Java"));     // 6
console.log(clean.includes("Step"));   // true
console.log(clean.slice(6, 16));       // "JavaScript"
console.log(clean.slice(20));          // "Step"

const s = "red, red, blue";
console.log(s.replace("red", "green"));    // "green, red, blue"
console.log(s.replaceAll("red", "green")); // "green, green, blue"
console.log(s.split(", "));                // ["red", "red", "blue"]`
      },
      explain: [
        { l: "3", en: "The length counts the spaces too.", ka: "სიგრძე სფეისებსაც ითვლის." },
        { l: "4", en: "`trim` returns a new string without the outer spaces.", ka: "`trim` გარე სფეისების გარეშე ახალ სტრინგს აბრუნებს." },
        { l: "6", en: "\"Java\" starts at index 6.", ka: "„Java“ მე-6 ინდექსიდან იწყება." },
        { l: "8-9", en: "Cut from 6 up to (not including) 16; then from 20 to the end.", ka: "ჭრის 6-დან 16-მდე (16 არ შედის); შემდეგ 20-დან ბოლომდე." },
        { l: "12-13", en: "replace changes the first match only; replaceAll changes every match.", ka: "replace მხოლოდ პირველ დამთხვევას ცვლის; replaceAll — ყველას." }
      ],
      practice: [
        {
          task: { en: "Turn `\"  nino@MAIL.com \"` into a clean lowercase email.", ka: "`\"  nino@MAIL.com \"` სუფთა, პატარა ასოებიან email-ად გადააქციე." },
          solution: { lang: "js", src: `const email = "  nino@MAIL.com ".trim().toLowerCase();` }
        },
        {
          task: { en: "Check if a sentence contains the word \"JavaScript\".", ka: "შეამოწმე, შეიცავს თუ არა წინადადება სიტყვას „JavaScript“." },
          solution: { lang: "js", src: `const sentence = "I love JavaScript";
console.log(sentence.includes("JavaScript")); // true` }
        },
        {
          task: { en: "Capitalize the first letter of any name: `\"mate\"` → `\"Mate\"`.", ka: "ნებისმიერი სახელის პირველი ასო გაადიდე: `\"mate\"` → `\"Mate\"`." },
          solution: { lang: "js", src: `const name = "mate";
const result = name[0].toUpperCase() + name.slice(1);
console.log(result); // "Mate"` }
        }
      ],
      tips: [
        { t: "do", en: "Chain methods: `input.trim().toLowerCase()`.", ka: "მეთოდები ჯაჭვად შეაერთე: `input.trim().toLowerCase()`." },
        { t: "dont", en: "`text.trim()` alone does nothing visible: save the result (`text = text.trim()`).", ka: "მხოლოდ `text.trim()` ხილულს არაფერს აკეთებს: შედეგი შეინახე (`text = text.trim()`)." },
        { t: "note", en: "Georgian has no upper/lower case, so toUpperCase leaves Georgian letters unchanged.", ka: "ქართულს დიდი/პატარა ასოები არ აქვს, ამიტომ toUpperCase ქართულ ასოებს არ ცვლის." }
      ],
      quiz: [
        { q: { en: "What does `.search()` return if the word isn't found?", ka: "რას აბრუნებს `.search()`, თუ სიტყვა ვერ იპოვა?" }, a: ["0", "-1", "null", "false"], c: 1, why: { en: "-1 means \"not found\".", ka: "-1 ნიშნავს „ვერ მოიძებნა“." } },
        { q: { en: "`\"a-b-a\".replace(\"a\", \"x\")` = ?", ka: "`\"a-b-a\".replace(\"a\", \"x\")` = ?" }, a: ["\"x-b-x\"", "\"x-b-a\"", "\"a-b-x\""], c: 1, why: { en: "replace changes only the first match.", ka: "replace მხოლოდ პირველ დამთხვევას ცვლის." } },
        { q: { en: "`\"Hello\".slice(1, 3)` = ?", ka: "`\"Hello\".slice(1, 3)` = ?" }, a: ["\"He\"", "\"el\"", "\"ell\""], c: 1, why: { en: "Indexes 1 and 2 (3 is not included).", ka: "ინდექსები 1 და 2 (3 არ შედის)." } },
        { q: { en: "Do string methods change the original string?", ka: "ცვლის სტრინგის მეთოდები ორიგინალ სტრინგს?" }, a: [{ en: "No, they return a new one", ka: "არა, ახალს აბრუნებს" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Strings are immutable in JS.", ka: "JS-ში სტრინგი უცვლელია (immutable)." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_string_methods.asp" }]
    },

    /* ---------------------------------------------------- 8 */
    {
      id: "numbers-math",
      title: { en: "Numbers and Math", ka: "რიცხვები და Math" },
      from: { en: "Lecture 25", ka: "ლექცია 25" },
      keywords: "Math.round ceil floor pow sqrt random abs max min parseInt parseFloat isFinite toFixed Number",
      theory: {
        en: [
          "`Math` is a built-in object with math methods:\n- `Math.round(x)`: rounds the normal way; `Math.ceil(x)`: always up; `Math.floor(x)`: always down\n- `Math.pow(a, b)`: a to the power b (same as `a ** b`); `Math.sqrt(x)`: square root\n- `Math.abs(x)`: absolute value (removes the minus)\n- `Math.max(…)` / `Math.min(…)`: the biggest / smallest\n- `Math.random()`: a random number from 0 up to (not including) 1",
          "A random whole number is a common need:\n- `Math.floor(Math.random() * N)`: from 0 to N−1\n- `Math.floor(Math.random() * N) + 1`: from 1 to N, inclusive",
          "Reading numbers from text:\n- `parseInt(\"42px\")` → `42`: takes a whole number from the start of the text\n- `parseFloat(\"3.5kg\")` → `3.5`: takes a decimal\n- `Number(\"42px\")` → `NaN`: strict, the whole text must be a number\n- `isFinite(x)`: `true` if x is a real countable number (not text, not Infinity)\n- `x.toFixed(2)`: a string with 2 decimals (for prices)"
        ],
        ka: [
          "`Math` ჩაშენებული ობიექტია მათემატიკური მეთოდებით:\n- `Math.round(x)`: ამრგვალებს მათემატიკური წესით; `Math.ceil(x)`: ყოველთვის ზემოთ (მეტობით); `Math.floor(x)`: ყოველთვის ქვემოთ (ნაკლებობით)\n- `Math.pow(a, b)`: a ხარისხად b (იგივეა, რაც `a ** b`); `Math.sqrt(x)`: კვადრატული ფესვი\n- `Math.abs(x)`: აბსოლუტური მნიშვნელობა (მოდული)\n- `Math.max(…)` / `Math.min(…)`: უდიდესი / უმცირესი\n- `Math.random()`: შემთხვევითი რიცხვი 0-დან 1-მდე (1 არ შედის)",
          "შემთხვევითი მთელი რიცხვი ხშირად გვჭირდება:\n- `Math.floor(Math.random() * N)`: 0-დან N−1-მდე\n- `Math.floor(Math.random() * N) + 1`: 1-დან N-ის ჩათვლით",
          "რიცხვის ტექსტიდან წაკითხვა:\n- `parseInt(\"42px\")` → `42`: ტექსტის დასაწყისიდან მთელ რიცხვს იღებს\n- `parseFloat(\"3.5kg\")` → `3.5`: ათწილადს იღებს\n- `Number(\"42px\")` → `NaN`: მკაცრია, მთელი ტექსტი რიცხვი უნდა იყოს\n- `isFinite(x)`: `true`, თუ x ნამდვილი თვლადი რიცხვია (არა ტექსტი, არა Infinity)\n- `x.toFixed(2)`: სტრინგი 2 ათწილადით (ფასებისთვის)"
        ]
      },
      code: {
        lang: "js",
        src: `console.log(Math.round(4.5));  // 5
console.log(Math.ceil(4.1));   // 5
console.log(Math.floor(4.9));  // 4
console.log(Math.pow(2, 10));  // 1024
console.log(Math.sqrt(81));    // 9
console.log(Math.abs(-7));     // 7
console.log(Math.max(3, 9, 1)); // 9

// dice: 1 to 6
const dice = Math.floor(Math.random() * 6) + 1;
console.log(dice);

console.log(parseInt("42px"));     // 42
console.log(parseFloat("3.75 GEL")); // 3.75
console.log(Number("42px"));       // NaN
console.log(isFinite("abc"));      // false
console.log((19.987).toFixed(2));  // "19.99"`
      },
      explain: [
        { l: "1-3", en: "Three kinds of rounding: nearest, up, down.", ka: "სამი სახის დამრგვალება: უახლოესი, ზემოთ, ქვემოთ." },
        { l: "10", en: "random() * 6 gives 0–5.99…; floor makes it 0–5; +1 makes it 1–6.", ka: "random() * 6 იძლევა 0–5.99…-ს; floor ხდის 0–5-ს; +1 ხდის 1–6-ს." },
        { l: "13-14", en: "parse functions read numbers from the start of text.", ka: "parse ფუნქციები ტექსტის დასაწყისიდან რიცხვს კითხულობენ." },
        { l: "15", en: "`Number` refuses text with extra letters.", ka: "`Number` ზედმეტ ასოებიან ტექსტზე უარს ამბობს." },
        { l: "17", en: "Rounds to 2 decimals and returns a string.", ka: "2 ათწილადამდე ამრგვალებს და სტრინგს აბრუნებს." }
      ],
      practice: [
        {
          task: { en: "Generate a random number from 1 to 100.", ka: "დააგენერირე შემთხვევითი რიცხვი 1-დან 100-მდე." },
          solution: { lang: "js", src: `const n = Math.floor(Math.random() * 100) + 1;` }
        },
        {
          task: { en: "A price is 12.456. Show it as \"12.46 ₾\".", ka: "ფასია 12.456. აჩვენე როგორც „12.46 ₾“." },
          solution: { lang: "js", src: `const price = 12.456;
console.log(price.toFixed(2) + " ₾");` }
        },
        {
          task: { en: "Pick a random student from `[\"Nino\", \"Saba\", \"Ana\", \"Luka\"]`.", ka: "აირჩიე შემთხვევითი სტუდენტი `[\"Nino\", \"Saba\", \"Ana\", \"Luka\"]`-დან." },
          solution: { lang: "js", src: `const students = ["Nino", "Saba", "Ana", "Luka"];
const i = Math.floor(Math.random() * students.length);
console.log(students[i]);` },
          note: { en: "The index must be 0 to length−1, which is exactly what floor(random × length) gives.", ka: "ინდექსი 0-დან length−1-მდე უნდა იყოს, და floor(random × length) სწორედ ამას იძლევა." }
        }
      ],
      tips: [
        { t: "do", en: "Use `Math.floor(Math.random() * arr.length)` for a random array index.", ka: "მასივის შემთხვევითი ინდექსისთვის `Math.floor(Math.random() * arr.length)` გამოიყენე." },
        { t: "dont", en: "`toFixed` returns a string; convert back with `Number()` before more math.", ka: "`toFixed` სტრინგს აბრუნებს; შემდგომი გამოთვლისთვის `Number()`-ით დააბრუნე." },
        { t: "note", en: "`Math.round(-4.5)` is -4: rounding goes towards +∞ on .5.", ka: "`Math.round(-4.5)` არის -4: .5-ზე დამრგვალება +∞-ისკენ მიდის." }
      ],
      quiz: [
        { q: { en: "`Math.floor(7.8)` = ?", ka: "`Math.floor(7.8)` = ?" }, a: ["7", "8", "7.8"], c: 0, why: { en: "floor always rounds down.", ka: "floor ყოველთვის ქვემოთ ამრგვალებს." } },
        { q: { en: "Which gives a whole number from 1 to 10?", ka: "რომელი იძლევა მთელ რიცხვს 1-დან 10-მდე?" }, a: ["Math.random() * 10", "Math.floor(Math.random() * 10) + 1", "Math.round(10)"], c: 1, why: { en: "floor(random×10) is 0–9, +1 gives 1–10.", ka: "floor(random×10) არის 0–9, +1 იძლევა 1–10-ს." } },
        { q: { en: "`parseInt(\"25years\")` = ?", ka: "`parseInt(\"25years\")` = ?" }, a: ["25", "NaN", "\"25\""], c: 0, why: { en: "parseInt reads digits from the start and stops at letters.", ka: "parseInt დასაწყისიდან ციფრებს კითხულობს და ასოებზე ჩერდება." } },
        { q: { en: "`Math.abs(-12)` = ?", ka: "`Math.abs(-12)` = ?" }, a: ["-12", "12", "0"], c: 1, why: { en: "Absolute value has no sign.", ka: "აბსოლუტურ მნიშვნელობას ნიშანი არ აქვს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_math.asp" }]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: "if-else",
      title: { en: "if / else and logical operators", ka: "if / else და ლოგიკური ოპერატორები" },
      from: { en: "Lecture 24", ka: "ლექცია 24" },
      keywords: "if else else if condition && || ! and or not nested truthy falsy",
      theory: {
        en: [
          "`if / else` checks a **condition**. If it's true, the `if` block runs; if false, the `else` block runs. `else if` checks more conditions one after another; the first true one wins.",
          "Logical operators combine conditions:\n- `&&` (AND): **both** must be true: `age >= 18 && age <= 22`\n- `||` (OR): **at least one** must be true: `hasTicket || vipStatus`\n- `!` (NOT): flips the value: `!true` is `false`",
          "Conditions can be **nested** (an `if` inside an `if`), but combining with `&&` is often cleaner.",
          "**Falsy** values act like false in an `if`: `false`, `0`, `\"\"` (empty string), `null`, `undefined`, `NaN`. Everything else is truthy. So `if (name)` means \"if name is not empty\"."
        ],
        ka: [
          "`if / else` **პირობას** ამოწმებს. თუ პირობა მართალია, შესრულდება `if`-ის კოდი; თუ მცდარია — `else`-ის. `else if` რამდენიმე პირობას რიგრიგობით ამოწმებს; პირველი ჭეშმარიტი იმარჯვებს.",
          "ლოგიკური ოპერატორები პირობებს აერთიანებს:\n- `&&` (AND): **ორივე** უნდა იყოს true: `age >= 18 && age <= 22`\n- `||` (OR): **ერთ-ერთი მაინც** უნდა იყოს true: `hasTicket || vipStatus`\n- `!` (NOT): მნიშვნელობას პირიქით აბრუნებს: `!true` არის `false`",
          "პირობები შეიძლება **ჩაიდგას** (`if` `if`-ის შიგნით), მაგრამ `&&`-ით გაერთიანება ხშირად უფრო სუფთაა.",
          "**Falsy** მნიშვნელობები `if`-ში false-ივით იქცევა: `false`, `0`, `\"\"` (ცარიელი სტრინგი), `null`, `undefined`, `NaN`. დანარჩენი ყველაფერი truthy-ა. ამიტომ `if (name)` ნიშნავს „თუ name ცარიელი არ არის“."
        ]
      },
      code: {
        lang: "js",
        src: `const grade = 86;

if (grade >= 91) {
  console.log("A");
} else if (grade >= 81) {
  console.log("B");
} else if (grade >= 71) {
  console.log("C");
} else {
  console.log("Try again");
}

const age = 19;
const hasID = true;
if (age >= 18 && hasID === true) {
  console.log("You can enter");
}

const isWeekend = false;
if (!isWeekend || age < 12) {
  console.log("School day or a kid");
}`
      },
      explain: [
        { l: "3-11", en: "Checked top to bottom: 86 fails the first, passes the second, so it prints \"B\" and skips the rest.", ka: "ზემოდან ქვემოთ მოწმდება: 86 პირველს ვერ გადის, მეორეს გადის, ამიტომ ბეჭდავს „B“-ს და დანარჩენს ტოვებს." },
        { l: "15", en: "Both conditions must be true for the message.", ka: "შეტყობინებისთვის ორივე პირობა უნდა იყოს ჭეშმარიტი." },
        { l: "20", en: "`!isWeekend` is true, so the OR is already true.", ka: "`!isWeekend` true-ა, ამიტომ OR უკვე ჭეშმარიტია." }
      ],
      practice: [
        {
          task: { en: "Print \"adult\" if age is 18 or more, otherwise \"teenager\".", ka: "დაბეჭდე „adult“, თუ ასაკი 18 ან მეტია, თორემ — „teenager“." },
          solution: { lang: "js", src: `if (age >= 18) {
  console.log("adult");
} else {
  console.log("teenager");
}` }
        },
        {
          task: { en: "A number is valid if it's between 1 and 100 (inclusive). Write the check.", ka: "რიცხვი ვალიდურია, თუ 1-სა და 100-ს შორისაა (ჩათვლით). დაწერე შემოწმება." },
          solution: { lang: "js", src: `if (n >= 1 && n <= 100) {
  console.log("valid");
} else {
  console.log("out of range");
}` }
        },
        {
          task: { en: "Ask for a temperature with prompt and print: below 0 \"freezing\", 0–20 \"cold\", 21–35 \"warm\", above 35 \"hot\". Handle non-numbers.", ka: "prompt-ით მოითხოვე ტემპერატურა და დაბეჭდე: 0-ზე ნაკლები „ყინავს“, 0–20 „ცივა“, 21–35 „თბილა“, 35-ზე მეტი „ცხელა“. გაითვალისწინე არა-რიცხვებიც." },
          solution: { lang: "js", src: `const t = Number(prompt("Temperature?"));

if (Number.isNaN(t)) {
  console.log("Please enter a number");
} else if (t < 0) {
  console.log("ყინავს");
} else if (t <= 20) {
  console.log("ცივა");
} else if (t <= 35) {
  console.log("თბილა");
} else {
  console.log("ცხელა");
}` }
        }
      ],
      tips: [
        { t: "do", en: "Order `else if` from the most specific to the most general.", ka: "`else if` ყველაზე კონკრეტულიდან ყველაზე ზოგადისკენ დაალაგე." },
        { t: "dont", en: "`if (x = 5)` assigns 5 (always true). Use `===`.", ka: "`if (x = 5)` ანიჭებს 5-ს (ყოველთვის true). `===` გამოიყენე." },
        { t: "note", en: "`if (hasID === true)` can be written simply `if (hasID)`.", ka: "`if (hasID === true)` შეიძლება მარტივად დაიწეროს `if (hasID)`." }
      ],
      quiz: [
        { q: { en: "`true && false` = ?", ka: "`true && false` = ?" }, a: ["true", "false"], c: 1, why: { en: "AND needs both to be true.", ka: "AND-ს ორივე ჭეშმარიტი სჭირდება." } },
        { q: { en: "`false || true` = ?", ka: "`false || true` = ?" }, a: ["true", "false"], c: 0, why: { en: "OR needs at least one.", ka: "OR-ს ერთი მაინც სჭირდება." } },
        { q: { en: "Which value is falsy?", ka: "რომელი მნიშვნელობაა falsy?" }, a: ["\"0\"", "0", "[]", "\"false\""], c: 1, why: { en: "The number 0 is falsy; the string \"0\" is not.", ka: "რიცხვი 0 falsy-ა; სტრინგი „0“ — არა." } },
        { q: { en: "With several `else if`, how many blocks run?", ka: "რამდენიმე `else if`-ის შემთხვევაში რამდენი ბლოკი სრულდება?" }, a: [{ en: "Only the first true one", ka: "მხოლოდ პირველი ჭეშმარიტი" }, { en: "All true ones", ka: "ყველა ჭეშმარიტი" }, { en: "The last one", ka: "ბოლო" }], c: 0, why: { en: "The chain stops at the first match.", ka: "ჯაჭვი პირველ დამთხვევაზე ჩერდება." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_if_else.asp" }]
    },

    /* ---------------------------------------------------- 10 */
    {
      id: "switch-ternary",
      title: { en: "switch and the ternary operator", ka: "switch და ტერნარული ოპერატორი" },
      from: { en: "Lecture 24", ka: "ლექცია 24" },
      keywords: "switch case break default ternary ? : condition shorthand",
      theory: {
        en: [
          "`switch` is used when we check **one variable** against many exact values. It's often more readable than a long `if / else if` chain.",
          "Each `case` is a possible value. `break` stops the switch; without it, JS \"falls through\" and runs the next case too. `default` runs when no case matches (like the final `else`).",
          "The **ternary operator** is a short form of if/else that produces a value: `condition ? whenTrue : whenFalse`. Example: `let result = age >= 18 ? \"adult\" : \"teenager\";`.",
          "Use the ternary for simple either/or values. For complicated logic, a normal `if` is easier to read."
        ],
        ka: [
          "`switch` გამოიყენება, როცა **ერთი ცვლადის** სხვადასხვა ზუსტ მნიშვნელობას ვამოწმებთ. ის ხშირად უფრო წაკითხვადია, ვიდრე გრძელი `if / else if` ჯაჭვი.",
          "თითოეული `case` შესაძლო მნიშვნელობაა. `break` switch-ს აჩერებს; მის გარეშე JS „ჩავარდება“ და შემდეგ case-საც შეასრულებს. `default` სრულდება, როცა არცერთი case არ დაემთხვა (როგორც ბოლო `else`).",
          "**ტერნარული ოპერატორი** if/else-ის მოკლე ფორმაა, რომელიც მნიშვნელობას იძლევა: `პირობა ? თუ_true : თუ_false`. მაგალითი: `let result = age >= 18 ? \"adult\" : \"teenager\";`.",
          "ტერნარული მარტივი ან/ან მნიშვნელობებისთვის გამოიყენე. რთული ლოგიკისთვის ჩვეულებრივი `if` უფრო ადვილად იკითხება."
        ]
      },
      code: {
        lang: "js",
        src: `const day = 2;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 6:
  case 7:
    console.log("Weekend!");
    break;
  default:
    console.log("Wrong day");
}

const age = 16;
const result = age >= 18 ? "adult" : "teenager";
console.log(result); // "teenager"

const num = 7;
num % 2 === 1 ? console.log("odd") : console.log("even");`
      },
      explain: [
        { l: "3", en: "We compare `day` against each case using `===`.", ka: "`day`-ს თითოეულ case-ს `===`-ით ვადარებთ." },
        { l: "7-9", en: "`day` is 2, so \"Tuesday\" is printed, and `break` exits.", ka: "`day` არის 2, ამიტომ იბეჭდება „Tuesday“ და `break` გამოდის." },
        { l: "10-13", en: "Two cases sharing one block: 6 or 7 → \"Weekend!\".", ka: "ორი case ერთი ბლოკით: 6 ან 7 → „Weekend!“." },
        { l: "14-15", en: "`default`: none of the cases matched.", ka: "`default`: არცერთი case არ დაემთხვა." },
        { l: "19", en: "The ternary gives one of two values, stored in `result`.", ka: "ტერნარული ორიდან ერთ მნიშვნელობას იძლევა, რომელიც `result`-ში ინახება." },
        { l: "23", en: "A ternary can also choose between two actions.", ka: "ტერნარულით ორ მოქმედებას შორისაც შეიძლება არჩევა." }
      ],
      practice: [
        {
          task: { en: "With switch, print the season name for month numbers 12, 1, 2 (winter) and 6, 7, 8 (summer); otherwise \"other\".", ka: "switch-ით დაბეჭდე სეზონის სახელი თვის ნომრებისთვის 12, 1, 2 (ზამთარი) და 6, 7, 8 (ზაფხული); სხვა შემთხვევაში „other“." },
          solution: { lang: "js", src: `switch (month) {
  case 12: case 1: case 2:
    console.log("winter"); break;
  case 6: case 7: case 8:
    console.log("summer"); break;
  default:
    console.log("other");
}` }
        },
        {
          task: { en: "With a ternary, set `const label` to \"free\" if price is 0, else to the price + \" ₾\".", ka: "ტერნარულით `const label`-ს მიანიჭე „free“, თუ ფასი 0-ია, თორემ ფასი + „ ₾“." },
          solution: { lang: "js", src: `const label = price === 0 ? "free" : price + " ₾";` }
        },
        {
          task: { en: "Build a small calculator: ask for two numbers and an operator (+, -, *, /) and use switch to print the result. Handle division by zero.", ka: "ააწყე პატარა კალკულატორი: მოითხოვე ორი რიცხვი და ოპერატორი (+, -, *, /) და switch-ით დაბეჭდე შედეგი. გაითვალისწინე ნულზე გაყოფა." },
          solution: { lang: "js", src: `const a = Number(prompt("a"));
const b = Number(prompt("b"));
const op = prompt("+ - * /");

switch (op) {
  case "+": console.log(a + b); break;
  case "-": console.log(a - b); break;
  case "*": console.log(a * b); break;
  case "/":
    console.log(b === 0 ? "Can't divide by 0" : a / b);
    break;
  default:
    console.log("Unknown operator");
}` }
        }
      ],
      tips: [
        { t: "do", en: "Always add a `default` case.", ka: "ყოველთვის დაამატე `default` case." },
        { t: "dont", en: "Forgetting `break` makes the next case run too.", ka: "`break`-ის დავიწყება შემდეგ case-საც გაუშვებს." },
        { t: "dont", en: "Don't nest ternaries (`a ? b : c ? d : e`): it's hard to read.", ka: "ტერნარულებს ნუ ჩადგამ (`a ? b : c ? d : e`): ძნელად იკითხება." }
      ],
      quiz: [
        { q: { en: "What happens if you forget `break`?", ka: "რა ხდება, თუ `break` დაგავიწყდა?" }, a: [{ en: "The next case runs too", ka: "შემდეგი case-იც სრულდება" }, { en: "An error", ka: "შეცდომა" }, { en: "Nothing", ka: "არაფერი" }], c: 0, why: { en: "That's called fall-through.", ka: "ამას fall-through ჰქვია." } },
        { q: { en: "`5 > 3 ? \"yes\" : \"no\"` = ?", ka: "`5 > 3 ? \"yes\" : \"no\"` = ?" }, a: ["\"yes\"", "\"no\"", "true"], c: 0, why: { en: "The condition is true → the first value.", ka: "პირობა ჭეშმარიტია → პირველი მნიშვნელობა." } },
        { q: { en: "`default` in a switch is like…", ka: "`default` switch-ში ჰგავს…" }, a: ["else", "break", "if"], c: 0, why: { en: "It runs when nothing else matched.", ka: "სრულდება, როცა არაფერი დაემთხვა." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_switch.asp" }]
    },

    /* ---------------------------------------------------- 11 */
    {
      id: "loops",
      title: { en: "for and while loops", ka: "for და while ციკლები" },
      from: { en: "Lecture 26", ka: "ლექცია 26" },
      keywords: "loop for while break continue i++ iteration infinite ციკლი",
      theory: {
        en: [
          "A **loop** runs the same code many times. Instead of writing `console.log` ten times, we write it once inside a loop.",
          "`for` is used when we know **how many times** it should run: `for (start; condition; step) { … }`. The variable `i` created in the `for` exists only inside the loop.",
          "`while (condition) { … }` is used when we **don't know** the exact number: it keeps running as long as the condition is true. Make sure something inside changes, or you get an **infinite loop** that freezes the page.",
          "`break` stops the loop immediately. `continue` skips the rest of this round and jumps to the next one."
        ],
        ka: [
          "**ციკლი** (loop) ერთსა და იმავე კოდს ბევრჯერ ასრულებს. `console.log`-ის ათჯერ დაწერის ნაცვლად, ციკლში ერთხელ ვწერთ.",
          "`for` გამოიყენება, როცა ზუსტად ვიცით, **რამდენჯერ** უნდა შესრულდეს: `for (ინიციალიზაცია; პირობა; ნაბიჯი) { … }`. `for`-ში შექმნილი ცვლადი `i` მხოლოდ ციკლის შიგნით არსებობს.",
          "`while (პირობა) { … }` გამოიყენება, როცა ზუსტი რაოდენობა **არ ვიცით**: მუშაობს მანამ, სანამ პირობა true-ა. დარწმუნდი, რომ შიგნით რაღაც იცვლება, თორემ **უსასრულო ციკლი** მიიღება და გვერდი გაიჭედება.",
          "`break` ციკლს მაშინვე წყვეტს. `continue` ამ ბრუნის დარჩენილ ნაწილს გამოტოვებს და შემდეგზე გადადის."
        ]
      },
      code: {
        lang: "js",
        src: `// count 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// sum of 1..100
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log(sum); // 5050

// while: we don't know how many tries
let password = "";
while (password !== "1234") {
  password = prompt("Password?");
}

for (let i = 1; i <= 10; i++) {
  if (i === 3) continue;  // skip 3
  if (i === 6) break;     // stop at 6
  console.log(i);         // 1 2 4 5
}`
      },
      explain: [
        { l: "2", en: "Start at 1; repeat while i ≤ 5; add 1 after each round.", ka: "დაიწყე 1-დან; გაიმეორე, სანამ i ≤ 5; ყოველი ბრუნის შემდეგ 1 მიუმატე." },
        { l: "7-10", en: "A running total: each round adds `i` to `sum`.", ka: "მზარდი ჯამი: ყოველი ბრუნი `sum`-ს `i`-ს უმატებს." },
        { l: "15-17", en: "Asks again and again until the correct password is typed.", ka: "კვლავ და კვლავ კითხულობს, სანამ სწორი პაროლი არ დაიწერება." },
        { l: "20", en: "`continue` skips printing 3 and moves on.", ka: "`continue` 3-ის დაბეჭდვას გამოტოვებს და გრძელდება." },
        { l: "21", en: "`break` ends the whole loop when i is 6.", ka: "`break` მთელ ციკლს წყვეტს, როცა i არის 6." }
      ],
      practice: [
        {
          task: { en: "Print the even numbers from 2 to 20.", ka: "დაბეჭდე ლუწი რიცხვები 2-დან 20-მდე." },
          solution: { lang: "js", src: `for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}` }
        },
        {
          task: { en: "Print a countdown from 10 to 1, then \"Start!\".", ka: "დაბეჭდე უკუთვლა 10-დან 1-მდე, შემდეგ „Start!“." },
          solution: { lang: "js", src: `for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("Start!");` }
        },
        {
          task: { en: "Guessing game: the computer picks 1–10; keep asking with prompt until the user guesses it, then show how many tries it took.", ka: "გამოცნობის თამაში: კომპიუტერი ირჩევს 1–10-ს; prompt-ით კითხე, სანამ მომხმარებელი არ გამოიცნობს, შემდეგ აჩვენე, რამდენი ცდა დასჭირდა." },
          solution: { lang: "js", src: `const secret = Math.floor(Math.random() * 10) + 1;
let guess = 0;
let tries = 0;

while (guess !== secret) {
  guess = Number(prompt("Guess 1-10"));
  tries++;
}
alert(\`Correct! \${tries} tries.\`);` }
        }
      ],
      tips: [
        { t: "do", en: "Use `for` with a counter, `while` when you wait for something to happen.", ka: "მთვლელით `for` გამოიყენე, `while` — როცა რაღაცის მოხდენას ელოდები." },
        { t: "dont", en: "`while (true)` without a `break` freezes the browser tab.", ka: "`while (true)` `break`-ის გარეშე ბრაუზერის ჩანართს ყინავს." },
        { t: "note", en: "Short operators: `sum += i` is `sum = sum + i` (from class: jami +=, namravli *=, ganayofi /=).", ka: "მოკლე ოპერატორები: `sum += i` არის `sum = sum + i` (კლასიდან: jami +=, namravli *=, ganayofi /=)." }
      ],
      quiz: [
        { q: { en: "How many times does `for (let i = 0; i < 4; i++)` run?", ka: "რამდენჯერ სრულდება `for (let i = 0; i < 4; i++)`?" }, a: ["3", "4", "5"], c: 1, why: { en: "i = 0, 1, 2, 3.", ka: "i = 0, 1, 2, 3." } },
        { q: { en: "What does `continue` do?", ka: "რას აკეთებს `continue`?" }, a: [{ en: "Skips to the next round", ka: "შემდეგ ბრუნზე გადადის" }, { en: "Stops the loop", ka: "ციკლს აჩერებს" }, { en: "Restarts from 0", ka: "0-დან იწყებს" }], c: 0, why: { en: "break stops; continue skips.", ka: "break აჩერებს; continue გამოტოვებს." } },
        { q: { en: "When is `while` a better choice than `for`?", ka: "როდის ჯობია `while` `for`-ს?" }, a: [{ en: "When we don't know how many times it will run", ka: "როცა არ ვიცით, რამდენჯერ შესრულდება" }, { en: "Always", ka: "ყოველთვის" }, { en: "For counting 1 to 10", ka: "1-დან 10-მდე დასათვლელად" }], c: 0, why: { en: "while depends only on a condition.", ka: "while მხოლოდ პირობაზეა დამოკიდებული." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_loop_for.asp" }]
    },

    /* ---------------------------------------------------- 12 */
    {
      id: "more-loops",
      title: { en: "do...while, for...of, nested loops", ka: "do...while, for...of, ჩადგმული ციკლები" },
      from: { en: "Lecture 28", ka: "ლექცია 28" },
      keywords: "do while for of nested loop iterate array element",
      theory: {
        en: [
          "`while` checks the condition **first**, then runs the code. If the condition is false from the start, the code never runs.",
          "`do { … } while (condition)` runs the code **first** and checks after, so it **always runs at least once**. Useful for menus (\"show the menu, then ask if we repeat\").",
          "`for...of` takes each **element** directly, without an index: `for (const name of names) { … }`. It's ideal for arrays. Use the classic `for` when you need the index.",
          "A **nested loop** is a loop inside a loop. For each round of the outer loop, the inner loop runs completely (like hours and minutes on a clock)."
        ],
        ka: [
          "`while` პირობას **ჯერ** ამოწმებს, შემდეგ ასრულებს კოდს. თუ პირობა თავიდანვე false-ია, კოდი საერთოდ არ გაეშვება.",
          "`do { … } while (პირობა)` კოდს **ჯერ** ასრულებს და შემდეგ ამოწმებს, ამიტომ **მინიმუმ ერთხელ ყოველთვის სრულდება**. მენიუებისთვის გამოსადეგია („აჩვენე მენიუ, შემდეგ იკითხე, გავიმეოროთ თუ არა“).",
          "`for...of` თითოეულ **ელემენტს** პირდაპირ იღებს, ინდექსის გარეშე: `for (const name of names) { … }`. მასივებისთვის იდეალურია. თუ ინდექსი გჭირდება, კლასიკური `for` გამოიყენე.",
          "**ჩადგმული ციკლი** ციკლში ციკლია. გარე ციკლის ყოველ ბრუნზე შიდა ციკლი მთლიანად სრულდება (როგორც საათზე საათები და წუთები)."
        ]
      },
      code: {
        lang: "js",
        src: `// while: condition first → prints nothing
let a = 10;
while (a < 10) {
  console.log(a);
  a++;
}

// do...while: runs once, then checks → prints 10
let b = 10;
do {
  console.log(b);
  b++;
} while (b < 10);

// for...of: each element directly
const names = ["andro", "sandro", "kaxa"];
for (const name of names) {
  console.log(name);
}

// nested: multiplication table 1-3
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(\`\${i} x \${j} = \${i * j}\`);
  }
}`
      },
      explain: [
        { l: "3", en: "10 < 10 is false at the start, so the body never runs.", ka: "10 < 10 თავიდანვე false-ია, ამიტომ კოდი არ სრულდება." },
        { l: "10-13", en: "The body runs once (prints 10) before the condition is checked.", ka: "კოდი პირობის შემოწმებამდე ერთხელ სრულდება (ბეჭდავს 10-ს)." },
        { l: "17-19", en: "`name` is each element in turn: no `names[i]` needed.", ka: "`name` რიგრიგობით თითოეული ელემენტია: `names[i]` საჭირო არ არის." },
        { l: "22-26", en: "For each `i`, `j` goes 1→3: 9 lines in total.", ka: "ყოველი `i`-სთვის `j` 1→3 გადის: სულ 9 ხაზი." }
      ],
      practice: [
        {
          task: { en: "With `for...of`, print every fruit in `[\"apple\", \"pear\", \"plum\"]` in capital letters.", ka: "`for...of`-ით დაბეჭდე `[\"apple\", \"pear\", \"plum\"]`-ის ყველა ხილი დიდი ასოებით." },
          solution: { lang: "js", src: `for (const f of ["apple", "pear", "plum"]) {
  console.log(f.toUpperCase());
}` }
        },
        {
          task: { en: "Use do...while to ask \"Continue? (yes/no)\" until the user types \"no\".", ka: "do...while-ით იკითხე „Continue? (yes/no)“, სანამ მომხმარებელი „no“-ს არ დაწერს." },
          solution: { lang: "js", src: `let answer;
do {
  answer = prompt("Continue? (yes/no)");
} while (answer !== "no");` }
        },
        {
          task: { en: "With nested loops, print a triangle of stars: `*`, `**`, `***`, `****`.", ka: "ჩადგმული ციკლებით დაბეჭდე ვარსკვლავების სამკუთხედი: `*`, `**`, `***`, `****`." },
          solution: { lang: "js", src: `for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let k = 1; k <= row; k++) {
    line += "*";
  }
  console.log(line);
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use `for...of` for arrays when you don't need the index.", ka: "მასივებისთვის `for...of` გამოიყენე, როცა ინდექსი არ გჭირდება." },
        { t: "dont", en: "`for...of` doesn't work on plain objects; use `for...in` (objects lesson).", ka: "`for...of` ჩვეულებრივ ობიექტებზე არ მუშაობს; `for...in` გამოიყენე (ობიექტების გაკვეთილი)." },
        { t: "note", en: "Nested loops multiply: 100 × 100 = 10,000 rounds. Keep them small.", ka: "ჩადგმული ციკლები მრავლდება: 100 × 100 = 10 000 ბრუნი. პატარა შეინარჩუნე." }
      ],
      quiz: [
        { q: { en: "Which loop always runs at least once?", ka: "რომელი ციკლი სრულდება მინიმუმ ერთხელ ყოველთვის?" }, a: ["while", "do...while", "for"], c: 1, why: { en: "It checks the condition after the body.", ka: "პირობას კოდის შემდეგ ამოწმებს." } },
        { q: { en: "In `for (const x of arr)`, what is `x`?", ka: "`for (const x of arr)`-ში რა არის `x`?" }, a: [{ en: "each element", ka: "თითოეული ელემენტი" }, { en: "each index", ka: "თითოეული ინდექსი" }, { en: "the array length", ka: "მასივის სიგრძე" }], c: 0, why: { en: "for...of gives values.", ka: "for...of მნიშვნელობებს იძლევა." } },
        { q: { en: "An outer loop runs 3 times, the inner 4 times. How many total inner rounds?", ka: "გარე ციკლი 3-ჯერ სრულდება, შიდა 4-ჯერ. სულ რამდენი შიდა ბრუნია?" }, a: ["7", "12", "4"], c: 1, why: { en: "3 × 4.", ka: "3 × 4." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_loop_forof.asp" }]
    },

    /* ---------------------------------------------------- 13 */
    {
      id: "arrays",
      title: { en: "Arrays", ka: "მასივები" },
      from: { en: "Lecture 27", ka: "ლექცია 27" },
      keywords: "array index length push pop shift unshift includes concat slice splice მასივი",
      theory: {
        en: [
          "An **array** is a variable that stores **several values** at once, in order: `let myArr = [\"andro\", \"sandro\", \"kaxa\"];`. Indexes start at **0**, so `myArr[0]` is \"andro\". `.length` is the number of elements.",
          "Adding and removing:\n- `push(x)`: adds to the **end**; `pop()`: removes the **last**\n- `unshift(x)`: adds to the **start**; `shift()`: removes the **first**",
          "Other useful methods:\n- `includes(x)`: is x in the array? `true`/`false`\n- `arr1.concat(arr2)`: joins arrays into a **new** array (originals unchanged)\n- `slice(2)`: from index 2 to the end; `slice(1, 3)`: from 1 up to (not including) 3. **Doesn't change** the array\n- `splice(1, 2)`: **removes** 2 elements starting at index 1, and **changes** the original",
          "To go through every element we use a loop: `for (let i = 0; i < arr.length; i++) console.log(arr[i]);`."
        ],
        ka: [
          "**მასივი** ცვლადია, რომელიც ერთდროულად **რამდენიმე მნიშვნელობას** ინახავს, თანმიმდევრობით: `let myArr = [\"andro\", \"sandro\", \"kaxa\"];`. ინდექსები **0-დან** იწყება, ამიტომ `myArr[0]` არის „andro“. `.length` ელემენტების რაოდენობაა.",
          "დამატება და წაშლა:\n- `push(x)`: ბოლოში ამატებს; `pop()`: **ბოლოს** შლის\n- `unshift(x)`: დასაწყისში ამატებს; `shift()`: **პირველს** შლის",
          "სხვა სასარგებლო მეთოდები:\n- `includes(x)`: არის თუ არა x მასივში? `true`/`false`\n- `arr1.concat(arr2)`: მასივებს **ახალ** მასივად აერთიანებს (ორიგინალები არ იცვლება)\n- `slice(2)`: მე-2 ინდექსიდან ბოლომდე; `slice(1, 3)`: 1-დან 3-მდე (3 არ შედის). მასივს **არ ცვლის**\n- `splice(1, 2)`: 1-ლი ინდექსიდან 2 ელემენტს **შლის** და ორიგინალს **ცვლის**",
          "ყველა ელემენტის გასავლელად ციკლს ვიყენებთ: `for (let i = 0; i < arr.length; i++) console.log(arr[i]);`."
        ]
      },
      code: {
        lang: "js",
        src: `let myArr = ["andro", "sandro", "kaxa"];

console.log(myArr[0]);     // "andro"
console.log(myArr.length); // 3

myArr.push("mate");        // [andro, sandro, kaxa, mate]
myArr.pop();               // removes "mate"
myArr.unshift("nino");     // [nino, andro, sandro, kaxa]
myArr.shift();             // removes "nino"

console.log(myArr.includes("kaxa")); // true

const more = myArr.concat(["luka", "ana"]);
console.log(more.slice(2));     // ["kaxa", "luka", "ana"]
console.log(more.slice(1, 3));  // ["sandro", "kaxa"]

more.splice(1, 2);              // removes "sandro", "kaxa"
console.log(more);              // ["andro", "luka", "ana"]

for (let i = 0; i < more.length; i++) {
  console.log(i, more[i]);
}`
      },
      explain: [
        { l: "3-4", en: "Index 0 is the first element; the length is 3.", ka: "0 ინდექსი პირველი ელემენტია; სიგრძე 3-ია." },
        { l: "6-9", en: "push/pop work at the end, unshift/shift at the start.", ka: "push/pop ბოლოში მუშაობს, unshift/shift — დასაწყისში." },
        { l: "13", en: "`concat` makes a new array; `myArr` stays the same.", ka: "`concat` ახალ მასივს ქმნის; `myArr` არ იცვლება." },
        { l: "14-15", en: "`slice` copies a part and leaves `more` unchanged.", ka: "`slice` ნაწილს აკოპირებს და `more`-ს არ ცვლის." },
        { l: "17", en: "`splice` actually removes from `more`.", ka: "`splice` `more`-დან ნამდვილად შლის." },
        { l: "20-22", en: "The classic loop over every element with its index.", ka: "კლასიკური ციკლი ყველა ელემენტზე, ინდექსით." }
      ],
      practice: [
        {
          task: { en: "Create an array of 3 colors, add one at the end and print the length.", ka: "შექმენი 3 ფერის მასივი, ბოლოში ერთი დაამატე და სიგრძე დაბეჭდე." },
          solution: { lang: "js", src: `const colors = ["red", "green", "blue"];
colors.push("yellow");
console.log(colors.length); // 4` }
        },
        {
          task: { en: "Find the sum and the average of `[12, 9, 12, 10, 11]`.", ka: "იპოვე `[12, 9, 12, 10, 11]`-ის ჯამი და საშუალო." },
          solution: { lang: "js", src: `const grades = [12, 9, 12, 10, 11];
let sum = 0;
for (let i = 0; i < grades.length; i++) {
  sum += grades[i];
}
console.log(sum, sum / grades.length); // 54 10.8` }
        },
        {
          task: { en: "Find the largest number in an array WITHOUT `Math.max`.", ka: "იპოვე მასივში ყველაზე დიდი რიცხვი `Math.max`-ის გარეშე." },
          solution: { lang: "js", src: `const nums = [4, 19, 7, 23, 11];
let max = nums[0];
for (let i = 1; i < nums.length; i++) {
  if (nums[i] > max) max = nums[i];
}
console.log(max); // 23` },
          note: { en: "Start with the first element as the \"current best\" and replace it when you find a bigger one.", ka: "დაიწყე პირველი ელემენტით, როგორც „მიმდინარე საუკეთესოთი“, და შეცვალე, როცა უფრო დიდს იპოვი." }
        }
      ],
      tips: [
        { t: "do", en: "The last element is always `arr[arr.length - 1]`.", ka: "ბოლო ელემენტი ყოველთვის `arr[arr.length - 1]`-ია." },
        { t: "dont", en: "Mixing up slice (copies) and splice (removes): splice changes your data.", ka: "slice-ის (აკოპირებს) და splice-ის (შლის) აღრევა: splice შენს მონაცემებს ცვლის." },
        { t: "note", en: "Asking for an index that doesn't exist (`arr[99]`) gives `undefined`, not an error.", ka: "არარსებული ინდექსის მოთხოვნა (`arr[99]`) `undefined`-ს იძლევა და არა შეცდომას." }
      ],
      quiz: [
        { q: { en: "Which removes the LAST element?", ka: "რომელი შლის ბოლო ელემენტს?" }, a: ["shift()", "pop()", "push()", "slice()"], c: 1, why: { en: "pop = remove from the end.", ka: "pop = ბოლოდან წაშლა." } },
        { q: { en: "`[\"a\",\"b\",\"c\"][1]` = ?", ka: "`[\"a\",\"b\",\"c\"][1]` = ?" }, a: ["\"a\"", "\"b\"", "\"c\""], c: 1, why: { en: "Index 1 is the second element.", ka: "1 ინდექსი მეორე ელემენტია." } },
        { q: { en: "Which method changes the original array?", ka: "რომელი მეთოდი ცვლის ორიგინალ მასივს?" }, a: ["slice", "concat", "splice", "includes"], c: 2, why: { en: "splice removes items in place.", ka: "splice ელემენტებს ადგილზე შლის." } },
        { q: { en: "`[1, 2, 3].includes(5)` = ?", ka: "`[1, 2, 3].includes(5)` = ?" }, a: ["true", "false", "-1"], c: 1, why: { en: "5 isn't in the array.", ka: "5 მასივში არ არის." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_arrays.asp" }]
    },

    /* ---------------------------------------------------- 14 */
    {
      id: "matrix",
      title: { en: "2D arrays (matrix)", ka: "ორგანზომილებიანი მასივები (მატრიცა)" },
      from: { en: "Lecture 28", ka: "ლექცია 28" },
      keywords: "matrix 2d array nested array rows columns i j table grid",
      theory: {
        en: [
          "A **matrix** (2D array) is an array whose elements are arrays. Think of it as a **table**: each inner array is a row.",
          "We reach one cell with two indexes: `matrix[i][j]`, where `i` is the **row** and `j` the **column**. `matrix.length` is the number of rows and `matrix[i].length` the number of columns in row i.",
          "To visit every cell we use a nested loop: the outer loop goes over the rows, the inner loop over the columns of that row.",
          "Matrices appear everywhere: game boards (tic-tac-toe, chess), seat maps, spreadsheets, pixels of an image."
        ],
        ka: [
          "**მატრიცა** (2D მასივი) მასივია, რომლის ელემენტებიც მასივებია. შეგვიძლია **ცხრილად** შევხედოთ: თითოეული შიდა მასივი ერთი რიგია.",
          "ერთ უჯრას ორი ინდექსით მივწვდებით: `matrix[i][j]`, სადაც `i` **რიგია**, `j` კი **სვეტი**. `matrix.length` რიგების რაოდენობაა, `matrix[i].length` კი i-ური რიგის სვეტების რაოდენობა.",
          "ყველა უჯრის გასავლელად ჩადგმულ ციკლს ვიყენებთ: გარე ციკლი რიგებს გადის, შიდა — ამ რიგის სვეტებს.",
          "მატრიცები ყველგანაა: თამაშის დაფები (ტიკ-ტაკ-ტო, ჭადრაკი), ადგილების რუკა, ცხრილები, სურათის პიქსელები."
        ]
      },
      code: {
        lang: "js",
        src: `let matrix = [
  [12, 13, 34],
  [21, 17, 85],
  [13, 18, 39]
];

console.log(matrix[1][2]);   // 85 (row 1, column 2)
console.log(matrix.length);  // 3 rows

for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(matrix[i][j]);
  }
}

// sum of the main diagonal (i === j)
let diagonal = 0;
for (let i = 0; i < matrix.length; i++) {
  diagonal += matrix[i][i];
}
console.log(diagonal); // 12 + 17 + 39 = 68`
      },
      explain: [
        { l: "1-5", en: "Three rows, each with three numbers.", ka: "სამი რიგი, თითოეულში სამი რიცხვი." },
        { l: "7", en: "Row index 1 (second row), column index 2 (third column).", ka: "რიგის ინდექსი 1 (მეორე რიგი), სვეტის ინდექსი 2 (მესამე სვეტი)." },
        { l: "10-14", en: "i goes over rows, j over columns: every cell is printed.", ka: "i რიგებს გადის, j — სვეტებს: ყველა უჯრა იბეჭდება." },
        { l: "17-21", en: "On the main diagonal the row and column are equal, so one loop is enough.", ka: "მთავარ დიაგონალზე რიგი და სვეტი ტოლია, ამიტომ ერთი ციკლი საკმარისია." }
      ],
      practice: [
        {
          task: { en: "Create a 2×3 matrix and print the element in the second row, first column.", ka: "შექმენი 2×3 მატრიცა და დაბეჭდე მეორე რიგის პირველი სვეტის ელემენტი." },
          solution: { lang: "js", src: `const m = [[1, 2, 3], [4, 5, 6]];
console.log(m[1][0]); // 4` }
        },
        {
          task: { en: "Sum all the numbers in a matrix.", ka: "მატრიცის ყველა რიცხვი შეკრიბე." },
          solution: { lang: "js", src: `let total = 0;
for (let i = 0; i < m.length; i++) {
  for (let j = 0; j < m[i].length; j++) {
    total += m[i][j];
  }
}
console.log(total);` }
        },
        {
          task: { en: "Print a tic-tac-toe board stored as a matrix, each row as one line like `X | O | X`.", ka: "დაბეჭდე მატრიცად შენახული ტიკ-ტაკ-ტოს დაფა, თითო რიგი ერთ ხაზად, მაგ. `X | O | X`." },
          solution: { lang: "js", src: `const board = [
  ["X", "O", "X"],
  [" ", "X", "O"],
  ["O", " ", "X"]
];
for (const row of board) {
  console.log(row.join(" | "));
}` },
          note: { en: "`join(\" | \")` glues the array elements into one string with a separator.", ka: "`join(\" | \")` მასივის ელემენტებს ერთ სტრინგად აწებებს გამყოფით." }
        }
      ],
      tips: [
        { t: "do", en: "Name the indexes clearly (`row`, `col`) in bigger programs.", ka: "დიდ პროგრამებში ინდექსებს მკაფიო სახელები დაარქვი (`row`, `col`)." },
        { t: "dont", en: "`matrix[i, j]` is NOT valid in JS. Use `matrix[i][j]`.", ka: "`matrix[i, j]` JS-ში არასწორია. `matrix[i][j]` გამოიყენე." },
        { t: "note", en: "Rows can have different lengths; that's why the inner loop uses `matrix[i].length`.", ka: "რიგებს შეიძლება სხვადასხვა სიგრძე ჰქონდეს; ამიტომ შიდა ციკლი `matrix[i].length`-ს იყენებს." }
      ],
      quiz: [
        { q: { en: "In `matrix[i][j]`, what is `i`?", ka: "`matrix[i][j]`-ში რა არის `i`?" }, a: [{ en: "the row", ka: "რიგი" }, { en: "the column", ka: "სვეტი" }, { en: "the value", ka: "მნიშვნელობა" }], c: 0, why: { en: "First index = row, second = column.", ka: "პირველი ინდექსი = რიგი, მეორე = სვეტი." } },
        { q: { en: "`[[1,2],[3,4]][1][1]` = ?", ka: "`[[1,2],[3,4]][1][1]` = ?" }, a: ["2", "3", "4"], c: 2, why: { en: "Second row [3,4], second element 4.", ka: "მეორე რიგი [3,4], მეორე ელემენტი 4." } },
        { q: { en: "Main diagonal cells have…", ka: "მთავარი დიაგონალის უჯრებს აქვთ…" }, a: ["i === j", "i > j", "j === 0"], c: 0, why: { en: "Same row and column number.", ka: "რიგისა და სვეტის ერთნაირი ნომერი." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_arrays.asp" }]
    },

    /* ---------------------------------------------------- 15 */
    {
      id: "functions",
      title: { en: "Functions", ka: "ფუნქციები" },
      from: { en: "Lecture 29", ka: "ლექცია 29" },
      keywords: "function parameter argument return call void reusable ფუნქცია",
      theory: {
        en: [
          "A **function** is a block of code that we write once and can use many times. Defining a function doesn't run it; it runs only when we **call** it: `greet(\"Mate\")`.",
          "**Parameters** are the inputs listed in the definition (`function greet(name)`); **arguments** are the actual values passed in the call (`\"Mate\"`).",
          "There are two kinds, as we said in class:\n- **void**: does something (prints, changes the page) but returns nothing\n- **return**: calculates and **gives back** a value with `return`, which we can save in a variable. `return` also ends the function immediately.",
          "Good functions do **one** job and have a verb in the name: `calculateTotal`, `showMessage`, `isEven`."
        ],
        ka: [
          "**ფუნქცია** კოდის ბლოკია, რომელსაც ერთხელ ვწერთ და შეგვიძლია ბევრჯერ გამოვიყენოთ. ფუნქციის განსაზღვრა მას არ უშვებს; ის მხოლოდ **გამოძახებისას** სრულდება: `greet(\"Mate\")`.",
          "**პარამეტრები** განსაზღვრაში ჩამოთვლილი შესავალი მონაცემებია (`function greet(name)`); **არგუმენტები** — გამოძახებისას გადაცემული რეალური მნიშვნელობები (`\"Mate\"`).",
          "კლასში ვთქვით, რომ ორი სახის ფუნქცია არსებობს:\n- **void**: რაღაცას აკეთებს (ბეჭდავს, გვერდს ცვლის), მაგრამ არაფერს აბრუნებს\n- **return**: ითვლის და `return`-ით მნიშვნელობას **აბრუნებს**, რომელსაც ცვლადში შევინახავთ. `return` ფუნქციას მაშინვე ამთავრებს.",
          "კარგი ფუნქცია **ერთ** საქმეს აკეთებს და სახელში ზმნა აქვს: `calculateTotal`, `showMessage`, `isEven`."
        ]
      },
      code: {
        lang: "js",
        src: `// void function: prints, returns nothing
function greet(name) {
  console.log(\`gamarjoba \${name}!\`);
}
greet("Mate");
greet("Nino");

// return function: gives back a result
function multiply(first, second) {
  return first * second;
}
let product = multiply(2, 5);
console.log(product); // 10

// return ends the function early
function isAdult(age) {
  if (age >= 18) return true;
  return false;
}
console.log(isAdult(16)); // false

// default parameter
function hello(name = "student") {
  return "Hello, " + name;
}
console.log(hello()); // "Hello, student"`
      },
      explain: [
        { l: "2-4", en: "Definition: `name` is a parameter. Nothing runs yet.", ka: "განსაზღვრა: `name` პარამეტრია. ჯერ არაფერი სრულდება." },
        { l: "5-6", en: "Two calls with two different arguments.", ka: "ორი გამოძახება ორი სხვადასხვა არგუმენტით." },
        { l: "9-12", en: "`return` gives back 10, which we store in `product`.", ka: "`return` აბრუნებს 10-ს, რომელსაც `product`-ში ვინახავთ." },
        { l: "16-19", en: "When `age >= 18`, `return true` exits right away and the last line doesn't run.", ka: "როცა `age >= 18`, `return true` ეგრევე გამოდის და ბოლო ხაზი არ სრულდება." },
        { l: "23", en: "If no argument is passed, `name` is \"student\".", ka: "თუ არგუმენტი არ გადაეცა, `name` არის „student“." }
      ],
      practice: [
        {
          task: { en: "Write `square(n)` that returns n × n.", ka: "დაწერე `square(n)`, რომელიც აბრუნებს n × n-ს." },
          solution: { lang: "js", src: `function square(n) {
  return n * n;
}
console.log(square(7)); // 49` }
        },
        {
          task: { en: "Write `isEven(n)` that returns true/false, then use it in an if.", ka: "დაწერე `isEven(n)`, რომელიც აბრუნებს true/false-ს, და if-ში გამოიყენე." },
          solution: { lang: "js", src: `function isEven(n) {
  return n % 2 === 0;
}
if (isEven(10)) console.log("even");` }
        },
        {
          task: { en: "Write `average(arr)` that returns the average of an array of numbers, and returns 0 for an empty array.", ka: "დაწერე `average(arr)`, რომელიც რიცხვების მასივის საშუალოს აბრუნებს, ცარიელი მასივისთვის კი 0-ს." },
          solution: { lang: "js", src: `function average(arr) {
  if (arr.length === 0) return 0;
  let sum = 0;
  for (const n of arr) sum += n;
  return sum / arr.length;
}
console.log(average([12, 9, 12])); // 11` }
        }
      ],
      tips: [
        { t: "do", en: "Return values instead of printing inside the function: the caller decides what to do with the result.", ka: "ფუნქციაში ბეჭდვის ნაცვლად მნიშვნელობა დააბრუნე: გამომძახებელი თავად გადაწყვეტს, რა უყოს შედეგს." },
        { t: "dont", en: "`greet` (no parentheses) doesn't call the function; `greet()` does.", ka: "`greet` (ფრჩხილების გარეშე) ფუნქციას არ იძახებს; `greet()` იძახებს." },
        { t: "note", en: "A function without `return` returns `undefined`.", ka: "ფუნქცია `return`-ის გარეშე `undefined`-ს აბრუნებს." }
      ],
      quiz: [
        { q: { en: "When does a function's code run?", ka: "როდის სრულდება ფუნქციის კოდი?" }, a: [{ en: "When it's called", ka: "როცა გამოიძახებენ" }, { en: "When it's defined", ka: "როცა განისაზღვრება" }, { en: "When the page loads", ka: "გვერდის ჩატვირთვისას" }], c: 0, why: { en: "Defining only stores it.", ka: "განსაზღვრა მას მხოლოდ ინახავს." } },
        { q: { en: "In `sum(2, 3)`, what are 2 and 3?", ka: "`sum(2, 3)`-ში რა არის 2 და 3?" }, a: [{ en: "arguments", ka: "არგუმენტები" }, { en: "parameters", ka: "პარამეტრები" }, { en: "return values", ka: "დაბრუნებული მნიშვნელობები" }], c: 0, why: { en: "Values passed in a call are arguments.", ka: "გამოძახებისას გადაცემული მნიშვნელობები არგუმენტებია." } },
        { q: { en: "What does a function return without a `return` statement?", ka: "რას აბრუნებს ფუნქცია `return`-ის გარეშე?" }, a: ["0", "null", "undefined", "false"], c: 2, why: { en: "undefined by default.", ka: "ნაგულისხმევად undefined-ს." } },
        { q: { en: "What happens to code after `return`?", ka: "რა ემართება `return`-ის შემდეგ კოდს?" }, a: [{ en: "It doesn't run", ka: "არ სრულდება" }, { en: "It runs normally", ka: "ჩვეულებრივ სრულდება" }], c: 0, why: { en: "return exits the function.", ka: "return ფუნქციიდან გამოდის." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_functions.asp" }]
    },

    /* ---------------------------------------------------- 16 */
    {
      id: "arrow-callbacks",
      title: { en: "Arrow functions and callbacks", ka: "Arrow ფუნქციები და callback" },
      from: { en: "Lectures 30, 35", ka: "ლექციები 30, 35" },
      keywords: "arrow function => callback higher order function pass function",
      theory: {
        en: [
          "An **arrow function** is a short syntax for functions: `const add = (a, b) => { return a + b; };`.",
          "Even shorter: if the body is a single expression, drop the braces and `return`: `const add = (a, b) => a + b;`. With exactly one parameter you can drop the parentheses: `n => n * 2`.",
          "A **callback** is a function that is passed to another function as an argument, to be called later. We pass the function's **name** without `()`: `setTimeout(sayHi, 1000)`, not `setTimeout(sayHi(), 1000)`.",
          "Callbacks are everywhere in JS: array methods (`forEach`, `map`, `filter`), timers (`setTimeout`), and events (`addEventListener`). Arrow functions make writing them easy."
        ],
        ka: [
          "**Arrow ფუნქცია** ფუნქციების მოკლე სინტაქსია: `const add = (a, b) => { return a + b; };`.",
          "კიდევ უფრო მოკლე: თუ კოდი ერთი გამოსახულებაა, ფიგურული ფრჩხილები და `return` მოაშორე: `const add = (a, b) => a + b;`. ზუსტად ერთი პარამეტრისას ფრჩხილებიც შეიძლება მოაშორო: `n => n * 2`.",
          "**Callback** ფუნქციაა, რომელიც სხვა ფუნქციას არგუმენტად გადაეცემა, რომ მოგვიანებით გამოიძახონ. ვაწვდით ფუნქციის **სახელს** `()`-ის გარეშე: `setTimeout(sayHi, 1000)` და არა `setTimeout(sayHi(), 1000)`.",
          "callback-ები JS-ში ყველგანაა: მასივის მეთოდები (`forEach`, `map`, `filter`), ტაიმერები (`setTimeout`) და მოვლენები (`addEventListener`). arrow ფუნქციები მათ წერას ამარტივებს."
        ]
      },
      code: {
        lang: "js",
        src: `// normal function
function add(a, b) {
  return a + b;
}

// arrow function
const addArrow = (a, b) => {
  return a + b;
};

// short arrow (implicit return)
const addShort = (a, b) => a + b;
const double = n => n * 2;

// callback: a function given to another function
function sayHi() {
  console.log("hello");
}
function runTwice(callback) {
  callback();
  callback();
}
runTwice(sayHi);

runTwice(() => console.log("hi from arrow"));`
      },
      explain: [
        { l: "7-9", en: "The same `add`, written as an arrow function stored in a constant.", ka: "იგივე `add`, arrow ფუნქციად დაწერილი და კონსტანტაში შენახული." },
        { l: "12", en: "One expression: the result is returned automatically.", ka: "ერთი გამოსახულება: შედეგი ავტომატურად ბრუნდება." },
        { l: "13", en: "One parameter: no parentheses needed.", ka: "ერთი პარამეტრი: ფრჩხილები საჭირო არ არის." },
        { l: "19-23", en: "`runTwice` receives a function and calls it two times.", ka: "`runTwice` იღებს ფუნქციას და ორჯერ იძახებს." },
        { l: "23", en: "We pass `sayHi` (the function), not `sayHi()` (its result).", ka: "ვაწვდით `sayHi`-ს (ფუნქციას) და არა `sayHi()`-ს (მის შედეგს)." },
        { l: "25", en: "An anonymous arrow function written directly as the callback.", ka: "ანონიმური arrow ფუნქცია, პირდაპირ callback-ად დაწერილი." }
      ],
      practice: [
        {
          task: { en: "Rewrite as a short arrow: `function triple(x) { return x * 3; }`", ka: "მოკლე arrow-ად გადაწერე: `function triple(x) { return x * 3; }`" },
          solution: { lang: "js", src: `const triple = x => x * 3;` }
        },
        {
          task: { en: "Write an arrow `greet` that takes a name and returns \"Hi, NAME\" using a template literal.", ka: "დაწერე arrow `greet`, რომელიც სახელს იღებს და template literal-ით აბრუნებს „Hi, NAME“-ს." },
          solution: { lang: "js", src: `const greet = name => \`Hi, \${name}\`;` }
        },
        {
          task: { en: "Write `calculate(a, b, operation)` where `operation` is a callback. Call it with an add and a multiply arrow function.", ka: "დაწერე `calculate(a, b, operation)`, სადაც `operation` callback-ია. გამოიძახე მიმატებისა და გამრავლების arrow ფუნქციებით." },
          solution: { lang: "js", src: `function calculate(a, b, operation) {
  return operation(a, b);
}
console.log(calculate(4, 5, (x, y) => x + y)); // 9
console.log(calculate(4, 5, (x, y) => x * y)); // 20` }
        }
      ],
      tips: [
        { t: "do", en: "Use short arrows for small callbacks: `arr.map(n => n * 2)`.", ka: "პატარა callback-ებისთვის მოკლე arrow გამოიყენე: `arr.map(n => n * 2)`." },
        { t: "dont", en: "With braces you must write `return`: `(a, b) => { a + b }` returns undefined.", ka: "ფიგურული ფრჩხილებით `return` აუცილებელია: `(a, b) => { a + b }` undefined-ს აბრუნებს." },
        { t: "note", en: "Arrow functions don't have their own `this`. That matters later in classes and events.", ka: "arrow ფუნქციას საკუთარი `this` არ აქვს. ეს მოგვიანებით კლასებსა და მოვლენებში მნიშვნელოვანია." }
      ],
      quiz: [
        { q: { en: "Which is a valid short arrow function?", ka: "რომელია სწორი მოკლე arrow ფუნქცია?" }, a: ["n => n + 1", "n -> n + 1", "function => n + 1"], c: 0, why: { en: "The arrow is `=>`.", ka: "ისარი `=>`-ია." } },
        { q: { en: "What is a callback?", ka: "რა არის callback?" }, a: [{ en: "A function passed to another function", ka: "სხვა ფუნქციისთვის გადაცემული ფუნქცია" }, { en: "A phone call", ka: "სატელეფონო ზარი" }, { en: "A return value", ka: "დაბრუნებული მნიშვნელობა" }], c: 0, why: { en: "It's \"called back\" later.", ka: "მას მოგვიანებით „უკან იძახებენ“." } },
        { q: { en: "`setTimeout(hi(), 1000)` — what's wrong?", ka: "`setTimeout(hi(), 1000)` — რა არის არასწორი?" }, a: [{ en: "hi runs immediately; pass `hi` without ()", ka: "hi ეგრევე ეშვება; გადაეცი `hi` ()-ის გარეშე" }, { en: "Nothing", ka: "არაფერი" }, { en: "1000 should be in quotes", ka: "1000 ბრჭყალებში უნდა იყოს" }], c: 0, why: { en: "() calls the function now.", ka: "() ფუნქციას ახლავე იძახებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_arrow_function.asp" }]
    },

    /* ---------------------------------------------------- 17 */
    {
      id: "array-methods",
      title: { en: "Array methods: forEach, map, filter, sort…", ka: "მასივის მეთოდები: forEach, map, filter, sort…" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "forEach map filter sort every some reduce find findIndex join callback",
      theory: {
        en: [
          "Array methods take a **callback** and do the loop for us:",
          "- `forEach(fn)`: runs fn for every element (returns nothing)\n- `map(fn)`: returns a **new array** where every element is transformed\n- `filter(fn)`: returns a **new array** with only the elements for which fn returns true\n- `find(fn)`: returns the **first** element that matches (or undefined)\n- `every(fn)`: true if **all** elements match; `some(fn)`: true if **at least one** matches\n- `reduce((acc, x) => …, start)`: combines all elements into **one value** (a sum, for example)",
          "`sort` changes the array. For numbers, give it a compare function: `sort((a, b) => a - b)` for ascending, `sort((a, b) => b - a)` for descending. Without it, numbers are sorted like text (`[10, 9, 1]` becomes `[1, 10, 9]`).",
          "`map` and `filter` don't change the original; you can chain them: `arr.filter(…).map(…)`."
        ],
        ka: [
          "მასივის მეთოდები **callback**-ს იღებს და ციკლს ჩვენ ნაცვლად აკეთებს:",
          "- `forEach(fn)`: fn-ს ყველა ელემენტზე უშვებს (არაფერს აბრუნებს)\n- `map(fn)`: აბრუნებს **ახალ მასივს**, სადაც ყველა ელემენტი გარდაქმნილია\n- `filter(fn)`: აბრუნებს **ახალ მასივს** მხოლოდ იმ ელემენტებით, რომლებზეც fn true-ს აბრუნებს\n- `find(fn)`: აბრუნებს **პირველ** შესაბამის ელემენტს (ან undefined-ს)\n- `every(fn)`: true, თუ **ყველა** აკმაყოფილებს; `some(fn)`: true, თუ **ერთი მაინც** აკმაყოფილებს\n- `reduce((acc, x) => …, start)`: ყველა ელემენტს **ერთ მნიშვნელობად** აერთიანებს (მაგ. ჯამად)",
          "`sort` მასივს ცვლის. რიცხვებისთვის შედარების ფუნქცია მიეცი: `sort((a, b) => a - b)` ზრდადობით, `sort((a, b) => b - a)` კლებადობით. მის გარეშე რიცხვები ტექსტივით ლაგდება (`[10, 9, 1]` ხდება `[1, 10, 9]`).",
          "`map` და `filter` ორიგინალს არ ცვლის; შეგიძლია ჯაჭვად შეაერთო: `arr.filter(…).map(…)`."
        ]
      },
      code: {
        lang: "js",
        src: `const nums = [5, 12, 8, 21, 3];

nums.forEach(num => console.log(num));

const times5 = nums.map(num => num * 5);        // [25, 60, 40, 105, 15]
const odd = nums.filter(num => num % 2 !== 0);  // [5, 21, 3]
const firstBig = nums.find(num => num > 10);    // 12

console.log(nums.every(n => n > 0));  // true: all positive
console.log(nums.some(n => n > 20));  // true: 21

const total = nums.reduce((sum, n) => sum + n, 0); // 49

const asc = [...nums].sort((a, b) => a - b);   // [3, 5, 8, 12, 21]
const desc = [...nums].sort((a, b) => b - a);  // [21, 12, 8, 5, 3]

const students = [{ name: "Nino", grade: 95 }, { name: "Saba", grade: 48 }];
const passed = students.filter(s => s.grade >= 50).map(s => s.name); // ["Nino"]`
      },
      explain: [
        { l: "3", en: "forEach: just do something with each element.", ka: "forEach: თითოეულ ელემენტზე უბრალოდ რაღაცის გაკეთება." },
        { l: "5-7", en: "map transforms, filter keeps some, find returns the first match.", ka: "map გარდაქმნის, filter ნაწილს ტოვებს, find პირველ დამთხვევას აბრუნებს." },
        { l: "9-10", en: "every = all, some = at least one.", ka: "every = ყველა, some = ერთი მაინც." },
        { l: "12", en: "reduce starts with 0 and adds each number to the running sum.", ka: "reduce 0-დან იწყებს და თითოეულ რიცხვს მზარდ ჯამს უმატებს." },
        { l: "14-15", en: "`[...nums]` copies the array first, because sort changes the original.", ka: "`[...nums]` ჯერ მასივს აკოპირებს, რადგან sort ორიგინალს ცვლის." },
        { l: "18", en: "Chaining: keep passing students, then take only their names.", ka: "ჯაჭვი: დატოვე გამსვლელი სტუდენტები, შემდეგ აიღე მხოლოდ მათი სახელები." }
      ],
      practice: [
        {
          task: { en: "From `[1, 2, 3, 4]` make `[1, 4, 9, 16]` with map.", ka: "`[1, 2, 3, 4]`-იდან map-ით შექმენი `[1, 4, 9, 16]`." },
          solution: { lang: "js", src: `const squares = [1, 2, 3, 4].map(n => n * n);` }
        },
        {
          task: { en: "Keep only the words longer than 4 letters from `[\"cat\", \"angular\", \"html\", \"python\"]`.", ka: "`[\"cat\", \"angular\", \"html\", \"python\"]`-დან დატოვე მხოლოდ 4 ასოზე გრძელი სიტყვები." },
          solution: { lang: "js", src: `const long = ["cat", "angular", "html", "python"].filter(w => w.length > 4);
// ["angular", "python"]` }
        },
        {
          task: { en: "From an array of products `{ name, price, inStock }`, get the total price of the in-stock products, sorted list of their names from cheapest to most expensive.", ka: "პროდუქტების `{ name, price, inStock }` მასივიდან მიიღე მარაგში არსებული პროდუქტების ჯამური ფასი და მათი სახელები იაფიდან ძვირისკენ დალაგებული." },
          solution: { lang: "js", src: `const products = [
  { name: "Mouse", price: 50, inStock: true },
  { name: "Laptop", price: 2100, inStock: true },
  { name: "Cable", price: 15, inStock: false }
];
const available = products.filter(p => p.inStock);
const total = available.reduce((sum, p) => sum + p.price, 0); // 2150
const names = [...available]
  .sort((a, b) => a.price - b.price)
  .map(p => p.name);                                         // ["Mouse", "Laptop"]` }
        }
      ],
      tips: [
        { t: "do", en: "Use map/filter/find instead of manual `for` loops when it reads better.", ka: "თუ უკეთ იკითხება, ხელით დაწერილი `for` ციკლის ნაცვლად map/filter/find გამოიყენე." },
        { t: "dont", en: "`sort()` without a compare function sorts numbers as text.", ka: "`sort()` შედარების ფუნქციის გარეშე რიცხვებს ტექსტივით ალაგებს." },
        { t: "dont", en: "`map` always returns an array of the same length; to remove items use `filter`.", ka: "`map` ყოველთვის იმავე სიგრძის მასივს აბრუნებს; ელემენტების მოსაშორებლად `filter` გამოიყენე." }
      ],
      quiz: [
        { q: { en: "Which method returns a new array with only some of the elements?", ka: "რომელი მეთოდი აბრუნებს ახალ მასივს ელემენტების მხოლოდ ნაწილით?" }, a: ["map", "filter", "forEach", "every"], c: 1, why: { en: "filter keeps the elements where the callback is true.", ka: "filter ტოვებს ელემენტებს, სადაც callback true-ა." } },
        { q: { en: "`[3, 1, 2].sort((a, b) => b - a)` = ?", ka: "`[3, 1, 2].sort((a, b) => b - a)` = ?" }, a: ["[1, 2, 3]", "[3, 2, 1]", "[3, 1, 2]"], c: 1, why: { en: "b − a sorts descending.", ka: "b − a კლებადობით ალაგებს." } },
        { q: { en: "`[2, 4, 7].every(n => n % 2 === 0)` = ?", ka: "`[2, 4, 7].every(n => n % 2 === 0)` = ?" }, a: ["true", "false"], c: 1, why: { en: "7 is odd, so not all are even.", ka: "7 კენტია, ამიტომ ყველა ლუწი არ არის." } },
        { q: { en: "What does `forEach` return?", ka: "რას აბრუნებს `forEach`?" }, a: [{ en: "a new array", ka: "ახალ მასივს" }, "undefined", { en: "the first element", ka: "პირველ ელემენტს" }], c: 1, why: { en: "It's only for side effects; use map to get a new array.", ka: "ის მხოლოდ მოქმედებისთვისაა; ახალი მასივისთვის map გამოიყენე." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_array_iteration.asp" }]
    },

    /* ---------------------------------------------------- 18 */
    {
      id: "bubble-sort",
      title: { en: "Bubble sort", ka: "Bubble sort" },
      from: { en: "Lecture 30", ka: "ლექცია 30" },
      keywords: "bubble sort algorithm swap destructuring nested loop sorting",
      theory: {
        en: [
          "**Bubble sort** is a simple sorting algorithm. It's slow for big data, but it's the perfect exercise for understanding loops.",
          "How it works: compare **neighbors**; if they're in the wrong order, **swap** them. After each full pass, the biggest remaining element \"bubbles up\" to the end.",
          "That's why the inner loop goes to `arr.length - 1 - i`: after `i` passes, the last `i` elements are already in their correct place, so we don't check them again.",
          "Swapping with destructuring: `[arr[j], arr[j+1]] = [arr[j+1], arr[j]];` exchanges two values in one line, without a temporary variable."
        ],
        ka: [
          "**Bubble sort** სორტირების მარტივი ალგორითმია. დიდი მონაცემებისთვის ნელია, მაგრამ ციკლების გასაგებად იდეალური სავარჯიშოა.",
          "როგორ მუშაობს: **მეზობელ** ელემენტებს ადარებს; თუ არასწორ რიგშია, ადგილებს **უცვლის**. ყოველი სრული გავლის შემდეგ დარჩენილთაგან ყველაზე დიდი ელემენტი ბოლოში „ამოდის“.",
          "ამიტომ მიდის შიდა ციკლი `arr.length - 1 - i`-მდე: `i` გავლის შემდეგ ბოლო `i` ელემენტი უკვე სწორ ადგილზეა და მათ ხელახლა აღარ ვამოწმებთ.",
          "ადგილების გაცვლა დესტრუქტურიზაციით: `[arr[j], arr[j+1]] = [arr[j+1], arr[j]];` ორ მნიშვნელობას ერთ ხაზზე ცვლის, დროებითი ცვლადის გარეშე."
        ]
      },
      code: {
        lang: "js",
        src: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

console.log(bubbleSort([5, 1, 4, 2, 8]));
// pass 1: [1, 4, 2, 5, 8]  (8 is in place)
// pass 2: [1, 2, 4, 5, 8]
// passes 3-4: nothing changes → [1, 2, 4, 5, 8]`
      },
      explain: [
        { l: "2", en: "The outer loop counts passes.", ka: "გარე ციკლი გავლებს ითვლის." },
        { l: "3", en: "The inner loop compares neighbors, skipping the already-sorted end.", ka: "შიდა ციკლი მეზობლებს ადარებს და უკვე დალაგებულ ბოლოს ტოვებს." },
        { l: "4-6", en: "If the left one is bigger, swap the two.", ka: "თუ მარცხენა დიდია, ორივე ადგილს იცვლის." },
        { l: "12-14", en: "After pass 1 the biggest (8) is last; pass 2 fixes the rest.", ka: "1-ლი გავლის შემდეგ ყველაზე დიდი (8) ბოლოშია; მე-2 გავლა დანარჩენს ასწორებს." }
      ],
      practice: [
        {
          task: { en: "Swap the values of `let a = 1, b = 2` in one line.", ka: "`let a = 1, b = 2`-ის მნიშვნელობები ერთ ხაზზე გაცვალე." },
          solution: { lang: "js", src: `let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1` }
        },
        {
          task: { en: "Change the bubble sort to sort from biggest to smallest.", ka: "შეცვალე bubble sort ისე, რომ დიდიდან პატარისკენ დაალაგოს." },
          solution: { lang: "js", src: `if (arr[j] < arr[j + 1]) {
  [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
}` },
          note: { en: "Only the comparison sign changes.", ka: "მხოლოდ შედარების ნიშანი იცვლება." }
        },
        {
          task: { en: "Optimize: stop early if a whole pass made no swaps (the array is already sorted).", ka: "ოპტიმიზაცია: თუ მთელ გავლაში არცერთი გაცვლა არ მომხდარა (მასივი უკვე დალაგებულია), ადრე გაჩერდი." },
          solution: { lang: "js", src: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}` }
        }
      ],
      tips: [
        { t: "do", en: "Trace small arrays on paper to see each pass.", ka: "პატარა მასივები ქაღალდზე გაიარე, რომ თითოეული გავლა დაინახო." },
        { t: "dont", en: "In real projects use `arr.sort((a, b) => a - b)`: it's much faster.", ka: "რეალურ პროექტებში `arr.sort((a, b) => a - b)` გამოიყენე: გაცილებით სწრაფია." },
        { t: "note", en: "Bubble sort does about n² comparisons, so 1,000 items ≈ 1,000,000 checks.", ka: "bubble sort დაახლოებით n² შედარებას აკეთებს, ანუ 1000 ელემენტი ≈ 1 000 000 შემოწმება." }
      ],
      quiz: [
        { q: { en: "What does bubble sort compare?", ka: "რას ადარებს bubble sort?" }, a: [{ en: "Neighboring elements", ka: "მეზობელ ელემენტებს" }, { en: "The first and last", ka: "პირველს და ბოლოს" }, { en: "Random pairs", ka: "შემთხვევით წყვილებს" }], c: 0, why: { en: "It swaps neighbors that are out of order.", ka: "არასწორ რიგში მდგარ მეზობლებს უცვლის ადგილს." } },
        { q: { en: "Why `arr.length - 1 - i` in the inner loop?", ka: "რატომ `arr.length - 1 - i` შიდა ციკლში?" }, a: [{ en: "The last i elements are already sorted", ka: "ბოლო i ელემენტი უკვე დალაგებულია" }, { en: "To avoid an error", ka: "შეცდომის თავიდან ასაცილებლად" }, { en: "It's random", ka: "შემთხვევითია" }], c: 0, why: { en: "Each pass fixes one more element at the end.", ka: "ყოველი გავლა ბოლოში კიდევ ერთ ელემენტს ასწორებს." } },
        { q: { en: "After the first pass, where is the largest element?", ka: "პირველი გავლის შემდეგ სად არის ყველაზე დიდი ელემენტი?" }, a: [{ en: "At the end", ka: "ბოლოში" }, { en: "At the start", ka: "დასაწყისში" }, { en: "In the middle", ka: "შუაში" }], c: 0, why: { en: "It bubbles up step by step.", ka: "ნაბიჯ-ნაბიჯ „ამოდის“." } }
      ],
      links: [{ t: "Visualgo", u: "https://visualgo.net/en/sorting" }, { t: "W3Schools", u: "https://www.w3schools.com/dsa/dsa_algo_bubblesort.php" }]
    },

    /* ---------------------------------------------------- 19 */
    {
      id: "objects",
      title: { en: "Objects, methods, for...in", ka: "ობიექტები, მეთოდები, for...in" },
      from: { en: "Lecture 31", ka: "ლექცია 31" },
      keywords: "object key value property method this for in dot bracket notation ობიექტი",
      theory: {
        en: [
          "An array is good when data is of one kind and we access it by index. The problem: what does `array[2]` mean? You have to read the code to know. In an **object** everything has a **name**, so the code is much clearer.",
          "An object is a set of `key: value` pairs in curly braces. Read a value with a dot, `obj.firstName`, or with brackets, `obj[\"firstName\"]` (brackets work with a variable key). You can add or change properties the same way: `obj.city = \"Tbilisi\"`.",
          "An **object method** is a function inside an object. It's called like `objectName.methodName(arguments)`. Inside a method, `this` refers to the object itself.",
          "`for...in` loops over the keys of an object: `for (const key in obj) console.log(key, obj[key]);`."
        ],
        ka: [
          "მასივი კარგია, როცა მონაცემები ერთნაირი ტიპისაა და ინდექსით გვინდა წვდომა. პრობლემა: რას ნიშნავს `array[2]`? ამის გასაგებად კოდი უნდა წაიკითხო. **ობიექტში** ყველაფერს **სახელი** აქვს, ამიტომ კოდი ბევრად გასაგებია.",
          "ობიექტი `key: value` წყვილების ერთობლიობაა ფიგურულ ფრჩხილებში. მნიშვნელობა წერტილით წაიკითხე, `obj.firstName`, ან კვადრატული ფრჩხილებით, `obj[\"firstName\"]` (ფრჩხილები ცვლადიან key-სთანაც მუშაობს). თვისების დამატება ან შეცვლა იგივენაირად ხდება: `obj.city = \"Tbilisi\"`.",
          "**ობიექტის მეთოდი** ობიექტში მყოფი ფუნქციაა. ასე იძახება: `ObjectName.FunctionName(arguments)`. მეთოდის შიგნით `this` თავად ობიექტზე მიუთითებს.",
          "`for...in` ობიექტის key-ებს გადის: `for (const key in obj) console.log(key, obj[key]);`."
        ]
      },
      code: {
        lang: "js",
        src: `let student = {
  firstName: "kaxa",
  lastName: "papuashvili",
  age: 15,
  grades: [12, 9, 12, 10, 11],

  averageGrade() {
    let sum = 0;
    for (let i = 0; i < this.grades.length; i++) {
      sum += this.grades[i];
    }
    return sum / this.grades.length;
  }
};

console.log(student.firstName);     // "kaxa"
console.log(student["age"]);        // 15
student.city = "Tbilisi";           // add a property
student.age = 16;                   // change a property

let avg = student.averageGrade();   // 10.8
console.log(avg);

for (const key in student) {
  console.log(key, student[key]);
}`
      },
      explain: [
        { l: "1-5", en: "Each piece of data has a clear name (key).", ka: "მონაცემის თითოეულ ნაწილს მკაფიო სახელი (key) აქვს." },
        { l: "7-13", en: "A method: a function stored in the object. `this.grades` = this object's grades.", ka: "მეთოდი: ობიექტში შენახული ფუნქცია. `this.grades` = ამ ობიექტის grades." },
        { l: "16-17", en: "Dot notation and bracket notation do the same thing.", ka: "წერტილითა და ფრჩხილებით ჩაწერა ერთსა და იმავეს აკეთებს." },
        { l: "18-19", en: "Adding and changing properties.", ka: "თვისებების დამატება და შეცვლა." },
        { l: "21", en: "We save the result because the method returns a value.", ka: "შედეგს ვინახავთ, რადგან მეთოდი მნიშვნელობას აბრუნებს." },
        { l: "24-26", en: "`key` is each property name; `student[key]` is its value.", ka: "`key` თითოეული თვისების სახელია; `student[key]` — მისი მნიშვნელობა." }
      ],
      practice: [
        {
          task: { en: "Create a `car` object with brand, model and year, and print \"brand model\".", ka: "შექმენი `car` ობიექტი brand-ით, model-ით და year-ით და დაბეჭდე „brand model“." },
          solution: { lang: "js", src: `const car = { brand: "BMW", model: "X5", year: 2020 };
console.log(\`\${car.brand} \${car.model}\`);` }
        },
        {
          task: { en: "Add a method `age()` to the car that returns how old it is (use the current year).", ka: "მანქანას დაამატე მეთოდი `age()`, რომელიც აბრუნებს, რამდენი წლისაა (მიმდინარე წლის გამოყენებით)." },
          solution: { lang: "js", src: `const car = {
  brand: "BMW", model: "X5", year: 2020,
  age() {
    return new Date().getFullYear() - this.year;
  }
};
console.log(car.age());` }
        },
        {
          task: { en: "Given `const prices = { bread: 1.2, milk: 3.24, cheese: 14 }`, use `for...in` to print each item and to compute the total.", ka: "მოცემულია `const prices = { bread: 1.2, milk: 3.24, cheese: 14 }`. `for...in`-ით დაბეჭდე თითოეული ნივთი და დაითვალე ჯამი." },
          solution: { lang: "js", src: `let total = 0;
for (const item in prices) {
  console.log(item, prices[item]);
  total += prices[item];
}
console.log("Total:", total); // 18.44` },
          note: { en: "Inside the loop we must use brackets: `prices[item]`, because `item` is a variable.", ka: "ციკლში ფრჩხილები აუცილებელია: `prices[item]`, რადგან `item` ცვლადია." }
        }
      ],
      tips: [
        { t: "do", en: "Use objects to group data that belongs together (a user, a product, an order).", ka: "ობიექტით დააჯგუფე ერთმანეთს მიკუთვნებული მონაცემები (მომხმარებელი, პროდუქტი, შეკვეთა)." },
        { t: "dont", en: "`obj.key` with a variable key reads a property literally called \"key\". Use `obj[key]`.", ka: "`obj.key` ცვლადიანი key-სთვის სიტყვასიტყვით „key“ სახელის თვისებას კითხულობს. `obj[key]` გამოიყენე." },
        { t: "note", en: "Arrays of objects are the most common data shape you'll get from APIs.", ka: "ობიექტების მასივი API-დან მიღებული მონაცემების ყველაზე გავრცელებული ფორმაა." }
      ],
      quiz: [
        { q: { en: "How do you read `name` from `const u = { name: \"Ana\" }`?", ka: "როგორ წავიკითხოთ `name` `const u = { name: \"Ana\" }`-იდან?" }, a: ["u.name", "u[name]", "u->name"], c: 0, why: { en: "Dot notation (or `u[\"name\"]` with quotes).", ka: "წერტილით (ან `u[\"name\"]` ბრჭყალებით)." } },
        { q: { en: "Inside a method, `this` refers to…", ka: "მეთოდის შიგნით `this` მიუთითებს…" }, a: [{ en: "the object itself", ka: "თავად ობიექტზე" }, { en: "the window", ka: "window-ზე" }, { en: "the function", ka: "ფუნქციაზე" }], c: 0, why: { en: "The object the method was called on.", ka: "ობიექტზე, რომელზეც მეთოდი გამოიძახეს." } },
        { q: { en: "`for...in` on an object gives you…", ka: "`for...in` ობიექტზე გაძლევს…" }, a: [{ en: "the keys", ka: "key-ებს" }, { en: "the values", ka: "მნიშვნელობებს" }, { en: "indexes 0, 1, 2", ka: "ინდექსებს 0, 1, 2" }], c: 0, why: { en: "Use obj[key] to get the value.", ka: "მნიშვნელობისთვის obj[key] გამოიყენე." } },
        { q: { en: "Why are objects often clearer than arrays?", ka: "რატომ არის ობიექტი ხშირად მასივზე გასაგები?" }, a: [{ en: "Each value has a name", ka: "ყველა მნიშვნელობას სახელი აქვს" }, { en: "They're faster", ka: "უფრო სწრაფია" }, { en: "They're shorter", ka: "უფრო მოკლეა" }], c: 0, why: { en: "`user.age` explains itself; `user[2]` doesn't.", ka: "`user.age` თავისთავად გასაგებია; `user[2]` — არა." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Object_basics" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_objects.asp" }]
    },

    /* ---------------------------------------------------- 20 */
    {
      id: "destructuring",
      title: { en: "Destructuring, spread, rest", ka: "დესტრუქტურიზაცია, spread, rest" },
      keywords: "destructuring spread rest ... copy merge array object",
      theory: {
        en: [
          "**Destructuring** takes values out of an array or object into variables in one line:\n- arrays by position: `const [first, second] = [10, 20];`\n- objects by name: `const { name, age } = user;`",
          "The **spread** operator `...` \"spreads\" the elements out. It's used to **copy** and **merge**: `const copy = [...arr];`, `const all = [...a, ...b];`, `const updated = { ...user, age: 22 };` (copies user, then changes age).",
          "The **rest** operator looks the same (`...`) but **collects** the remaining items: `const [first, ...others] = arr;` or in functions `function sum(...nums)` to accept any number of arguments.",
          "You'll use these constantly in Angular and modern JS (for example, updating an object in a signal: `{ ...this.user(), age: 22 }`)."
        ],
        ka: [
          "**დესტრუქტურიზაცია** (destructuring) მასივიდან ან ობიექტიდან მნიშვნელობებს ერთ ხაზზე ცვლადებში იღებს:\n- მასივიდან პოზიციით: `const [first, second] = [10, 20];`\n- ობიექტიდან სახელით: `const { name, age } = user;`",
          "**spread** ოპერატორი `...` ელემენტებს „შლის“. მას **კოპირებისთვის** და **გაერთიანებისთვის** ვიყენებთ: `const copy = [...arr];`, `const all = [...a, ...b];`, `const updated = { ...user, age: 22 };` (user-ს აკოპირებს, შემდეგ age-ს ცვლის).",
          "**rest** ოპერატორი იგივენაირად გამოიყურება (`...`), მაგრამ დარჩენილ ელემენტებს **აგროვებს**: `const [first, ...others] = arr;` ან ფუნქციებში `function sum(...nums)` ნებისმიერი რაოდენობის არგუმენტის მისაღებად.",
          "ამას Angular-სა და თანამედროვე JS-ში მუდმივად გამოიყენებ (მაგალითად, signal-ში ობიექტის განახლებისას: `{ ...this.user(), age: 22 }`)."
        ]
      },
      code: {
        lang: "js",
        src: `// array destructuring
const [first, second] = ["gold", "silver", "bronze"];
console.log(first, second); // gold silver

// object destructuring
const user = { name: "Andro", age: 21, city: "Tbilisi" };
const { name, city } = user;
console.log(name, city);     // Andro Tbilisi

// spread: copy and merge
const a = [1, 2];
const b = [3, 4];
const all = [...a, ...b];            // [1, 2, 3, 4]
const older = { ...user, age: 22 };  // user is unchanged

// rest: collect the remaining
const [winner, ...others] = ["Nino", "Saba", "Ana"];
console.log(others); // ["Saba", "Ana"]

function sum(...nums) {
  return nums.reduce((t, n) => t + n, 0);
}
console.log(sum(1, 2, 3, 4)); // 10`
      },
      explain: [
        { l: "2", en: "Takes the first two elements by position; \"bronze\" is ignored.", ka: "პირველ ორ ელემენტს პოზიციით იღებს; „bronze“ იგნორირდება." },
        { l: "7", en: "Takes properties by their names.", ka: "თვისებებს სახელებით იღებს." },
        { l: "13", en: "Spread both arrays into a new one.", ka: "ორივე მასივს ახალში „შლის“." },
        { l: "14", en: "A copy of user with a new age: the original stays 21.", ka: "user-ის ასლი ახალი ასაკით: ორიგინალი 21 რჩება." },
        { l: "17", en: "Rest: the first goes to `winner`, everything else to `others`.", ka: "rest: პირველი `winner`-ში მიდის, დანარჩენი — `others`-ში." },
        { l: "20-22", en: "`...nums` collects any number of arguments into an array.", ka: "`...nums` ნებისმიერი რაოდენობის არგუმენტს მასივად აგროვებს." }
      ],
      practice: [
        {
          task: { en: "Take `title` and `price` out of `{ title: \"Book\", price: 20, pages: 300 }` with destructuring.", ka: "დესტრუქტურიზაციით ამოიღე `title` და `price` `{ title: \"Book\", price: 20, pages: 300 }`-დან." },
          solution: { lang: "js", src: `const { title, price } = { title: "Book", price: 20, pages: 300 };` }
        },
        {
          task: { en: "Add \"kiwi\" to a copy of `fruits` without changing the original.", ka: "`fruits`-ის ასლს დაამატე „kiwi“ ორიგინალის შეცვლის გარეშე." },
          solution: { lang: "js", src: `const fruits = ["apple", "pear"];
const more = [...fruits, "kiwi"];` }
        },
        {
          task: { en: "Write `max(...numbers)` that works with any count of numbers, using rest and `Math.max` with spread.", ka: "დაწერე `max(...numbers)`, რომელიც ნებისმიერი რაოდენობის რიცხვთან მუშაობს, rest-ით და `Math.max`-ით spread-ის გამოყენებით." },
          solution: { lang: "js", src: `function max(...numbers) {
  return Math.max(...numbers);
}
console.log(max(4, 19, 7)); // 19` },
          note: { en: "Rest collects in the parameters; spread expands in the call.", ka: "rest პარამეტრებში აგროვებს; spread გამოძახებისას შლის." }
        }
      ],
      tips: [
        { t: "do", en: "Use `{ ...obj, key: newValue }` to update objects without changing the original.", ka: "ობიექტის ორიგინალის შეცვლის გარეშე განსაახლებლად `{ ...obj, key: newValue }` გამოიყენე." },
        { t: "dont", en: "Spread makes a **shallow** copy: nested objects inside are still shared.", ka: "spread **ზედაპირულ** ასლს ქმნის: შიდა ჩადგმული ობიექტები მაინც საერთოა." },
        { t: "note", en: "Same `...` symbol: in a definition it's rest (collect), in a value it's spread (expand).", ka: "ერთი და იგივე `...`: განსაზღვრაში rest-ია (აგროვებს), მნიშვნელობაში — spread (შლის)." }
      ],
      quiz: [
        { q: { en: "`const [x, y] = [5, 9];` → x = ?", ka: "`const [x, y] = [5, 9];` → x = ?" }, a: ["5", "9", "[5, 9]"], c: 0, why: { en: "Array destructuring is by position.", ka: "მასივის დესტრუქტურიზაცია პოზიციით ხდება." } },
        { q: { en: "`[...[1, 2], 3]` = ?", ka: "`[...[1, 2], 3]` = ?" }, a: ["[[1, 2], 3]", "[1, 2, 3]", "[3]"], c: 1, why: { en: "Spread puts the elements in, not the array.", ka: "spread ელემენტებს სვამს და არა მასივს." } },
        { q: { en: "In `function f(...args)`, `args` is…", ka: "`function f(...args)`-ში `args` არის…" }, a: [{ en: "an array of all arguments", ka: "ყველა არგუმენტის მასივი" }, { en: "the first argument", ka: "პირველი არგუმენტი" }, { en: "an object", ka: "ობიექტი" }], c: 0, why: { en: "Rest parameters collect into an array.", ka: "rest პარამეტრი მასივად აგროვებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_destructuring.asp" }]
    },

    /* ---------------------------------------------------- 21 */
    {
      id: "dom-select",
      title: { en: "DOM: finding elements", ka: "DOM: ელემენტების პოვნა" },
      from: { en: "Lecture 32", ka: "ლექცია 32" },
      keywords: "dom document getElementById getElementsByClassName getElementsByTagName querySelector querySelectorAll HTMLCollection NodeList",
      theory: {
        en: [
          "The **DOM** (Document Object Model) is how JS sees the HTML page: a **tree of objects**. Through it, JS can find elements, change text and styles, and react to events (click, input…).",
          "Older methods:\n- `document.getElementById(\"id\")`: returns **one** element\n- `document.getElementsByTagName(\"h1\")` and `document.getElementsByClassName(\"x\")`: return an **HTMLCollection** (a list); you need a loop to work with each element",
          "Modern and most popular:\n- `document.querySelector(\"css selector\")`: returns the **first** match. Works with any CSS selector: `\"#id\"`, `\".class\"`, `\"p\"`, `\"nav a\"`\n- `document.querySelectorAll(\"…\")`: returns a **NodeList** of all matches, and `forEach` works on it",
          "If nothing matches, `querySelector` returns `null`: reading `.textContent` of null throws an error, so check your selectors."
        ],
        ka: [
          "**DOM** (Document Object Model) ისაა, როგორ ხედავს JS HTML გვერდს: **ობიექტების ხედ**. მისით JS-ს შეუძლია ელემენტების პოვნა, ტექსტისა და სტილის შეცვლა და მოვლენებზე რეაგირება (click, input…).",
          "ძველი მეთოდები:\n- `document.getElementById(\"id\")`: აბრუნებს **ერთ** ელემენტს\n- `document.getElementsByTagName(\"h1\")` და `document.getElementsByClassName(\"x\")`: აბრუნებს **HTMLCollection**-ს (სიას); თითოეულ ელემენტთან სამუშაოდ ციკლი გჭირდება",
          "თანამედროვე და ყველაზე პოპულარული:\n- `document.querySelector(\"css სელექტორი\")`: აბრუნებს **პირველ** შესაბამის ელემენტს. ნებისმიერ CSS სელექტორთან მუშაობს: `\"#id\"`, `\".class\"`, `\"p\"`, `\"nav a\"`\n- `document.querySelectorAll(\"…\")`: აბრუნებს ყველა შესაბამისის **NodeList**-ს და მასზე `forEach` მუშაობს",
          "თუ არაფერი დაემთხვა, `querySelector` აბრუნებს `null`-ს: null-ის `.textContent`-ის წაკითხვა შეცდომას აგდებს, ამიტომ სელექტორები შეამოწმე."
        ]
      },
      code: {
        lang: "js",
        src: `// <h1 id="title">Hello</h1>
// <p class="text">One</p> <p class="text">Two</p>

const title = document.getElementById("title");

const allH1 = document.getElementsByTagName("h1");
const texts = document.getElementsByClassName("text");
for (let i = 0; i < texts.length; i++) {
  console.log(texts[i]);
}

const first = document.querySelector(".text");     // first .text
const byId = document.querySelector("#title");     // id
const anyP = document.querySelector("p");          // first <p>

const allTexts = document.querySelectorAll(".text");
allTexts.forEach(p => console.log(p.textContent));

const missing = document.querySelector(".nope");
console.log(missing); // null`
      },
      explain: [
        { l: "4", en: "Finds the one element with `id=\"title\"` (no `#` here).", ka: "პოულობს ერთ ელემენტს `id=\"title\"`-ით (აქ `#` არ იწერება)." },
        { l: "6-10", en: "Collections by tag and by class; we loop over them with `for`.", ka: "კოლექციები თეგით და კლასით; მათ `for`-ით გავდივართ." },
        { l: "12-14", en: "`querySelector` uses CSS syntax: `.` for class, `#` for id.", ka: "`querySelector` CSS სინტაქსს იყენებს: `.` კლასისთვის, `#` id-სთვის." },
        { l: "16-17", en: "`querySelectorAll` + `forEach`: the modern way to handle many elements.", ka: "`querySelectorAll` + `forEach`: ბევრ ელემენტთან მუშაობის თანამედროვე გზა." },
        { l: "19-20", en: "No match gives `null`.", ka: "დამთხვევის გარეშე `null` ბრუნდება." }
      ],
      practice: [
        {
          task: { en: "Select the element with id `logo` in two different ways.", ka: "აირჩიე ელემენტი id-ით `logo` ორი სხვადასხვა გზით." },
          solution: { lang: "js", src: `const a = document.getElementById("logo");
const b = document.querySelector("#logo");` }
        },
        {
          task: { en: "Select all links inside `<nav>` and print their text.", ka: "აირჩიე `<nav>`-ის შიგნით ყველა ბმული და მათი ტექსტი დაბეჭდე." },
          solution: { lang: "js", src: `document.querySelectorAll("nav a").forEach(a => console.log(a.textContent));` }
        },
        {
          task: { en: "Count how many products (`.product`) are on the page that have the class `sale`, and print the number.", ka: "დათვალე, რამდენ პროდუქტს (`.product`) აქვს გვერდზე `sale` კლასი და რიცხვი დაბეჭდე." },
          solution: { lang: "js", src: `const onSale = document.querySelectorAll(".product.sale");
console.log(onSale.length);` }
        }
      ],
      tips: [
        { t: "do", en: "Use `querySelector`/`querySelectorAll` everywhere: one syntax for everything.", ka: "ყველგან `querySelector`/`querySelectorAll` გამოიყენე: ერთი სინტაქსი ყველაფრისთვის." },
        { t: "dont", en: "`getElementById(\"#title\")` is wrong: no `#` with getElementById.", ka: "`getElementById(\"#title\")` არასწორია: getElementById-ში `#` არ იწერება." },
        { t: "note", en: "Save elements in variables once; don't search the DOM again inside loops.", ka: "ელემენტები ცვლადებში ერთხელ შეინახე; ციკლის შიგნით DOM-ში ხელახლა ნუ ეძებ." }
      ],
      quiz: [
        { q: { en: "What does `querySelector` return?", ka: "რას აბრუნებს `querySelector`?" }, a: [{ en: "The first matching element", ka: "პირველ შესაბამის ელემენტს" }, { en: "All matches", ka: "ყველა დამთხვევას" }, { en: "An array", ka: "მასივს" }], c: 0, why: { en: "querySelectorAll returns all.", ka: "ყველას querySelectorAll აბრუნებს." } },
        { q: { en: "How do you select class `card` with querySelector?", ka: "როგორ ავირჩიოთ კლასი `card` querySelector-ით?" }, a: ["\"card\"", "\".card\"", "\"#card\""], c: 1, why: { en: "CSS syntax: dot for class.", ka: "CSS სინტაქსი: წერტილი კლასისთვის." } },
        { q: { en: "Which list supports `forEach` directly?", ka: "რომელ სიაზე მუშაობს `forEach` პირდაპირ?" }, a: [{ en: "NodeList from querySelectorAll", ka: "querySelectorAll-ის NodeList" }, { en: "HTMLCollection from getElementsByClassName", ka: "getElementsByClassName-ის HTMLCollection" }], c: 0, why: { en: "HTMLCollection needs a for loop (or Array.from).", ka: "HTMLCollection-ს for ციკლი (ან Array.from) სჭირდება." } },
        { q: { en: "What is the DOM?", ka: "რა არის DOM?" }, a: [{ en: "The page as a tree of objects JS can use", ka: "გვერდი, როგორც ობიექტების ხე, რომელსაც JS იყენებს" }, { en: "A database", ka: "მონაცემთა ბაზა" }, { en: "A CSS framework", ka: "CSS ფრეიმვორკი" }], c: 0, why: { en: "Document Object Model.", ka: "Document Object Model." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_htmldom_elements.asp" }]
    },

    /* ---------------------------------------------------- 22 */
    {
      id: "dom-change",
      title: { en: "DOM: changing text, HTML and styles", ka: "DOM: ტექსტის, HTML-ისა და სტილის შეცვლა" },
      from: { en: "Lectures 32–33", ka: "ლექციები 32–33" },
      keywords: "textContent innerText innerHTML style camelCase setAttribute value src",
      theory: {
        en: [
          "Three ways to read or change what's inside an element:\n- `textContent`: all the text, ignoring styles (even text hidden with `display: none`)\n- `innerText`: only the text the user actually sees (it respects CSS)\n- `innerHTML`: the HTML code inside, so tags are created. **Can be dangerous**: never put text typed by users into innerHTML (they could inject scripts)",
          "Styles: `element.style.color = \"red\"`. CSS properties with a dash become **camelCase**: `font-size` → `fontSize`, `background-color` → `backgroundColor`.",
          "Attributes: `img.src = \"new.jpg\"`, `link.href = \"…\"`, `input.value` (what's typed in an input), or generally `el.setAttribute(\"data-id\", \"5\")`.",
          "Inline styles get heavy when you change a lot. In real projects it's better to toggle CSS classes (next lesson: classList)."
        ],
        ka: [
          "ელემენტის შიგთავსის წაკითხვის ან შეცვლის სამი გზა:\n- `textContent`: მთელი ტექსტი, სტილების გათვალისწინების გარეშე (`display: none`-ით დამალულსაც წაიკითხავს)\n- `innerText`: მხოლოდ ის ტექსტი, რომელსაც მომხმარებელი ხედავს (CSS-ს ითვალისწინებს)\n- `innerHTML`: შიგნით არსებული HTML კოდი, ამიტომ თეგები იქმნება. **შეიძლება საშიში იყოს**: მომხმარებლის დაწერილი ტექსტი innerHTML-ში არასდროს ჩასვა (სკრიპტის ჩადება შეუძლიათ)",
          "სტილი: `element.style.color = \"red\"`. დეფისიანი CSS თვისებები **camelCase**-ად იქცევა: `font-size` → `fontSize`, `background-color` → `backgroundColor`.",
          "ატრიბუტები: `img.src = \"new.jpg\"`, `link.href = \"…\"`, `input.value` (რაც input-ში წერია), ან ზოგადად `el.setAttribute(\"data-id\", \"5\")`.",
          "ბევრი ცვლილებისას inline სტილი კოდს ამძიმებს. რეალურ პროექტებში CSS კლასების გადართვა ჯობია (შემდეგი გაკვეთილი: classList)."
        ]
      },
      code: {
        lang: "js",
        src: `const heading = document.querySelector("h1");
const box = document.querySelector(".box");
const photo = document.querySelector("img");
const input = document.querySelector("#name");

heading.textContent = "Welcome!";
console.log(heading.innerText);

box.innerHTML = "<strong>New</strong> content";

heading.style.color = "red";
heading.style.fontSize = "48px";
box.style.backgroundColor = "#eef0ff";

photo.src = "images/cat.jpg";
photo.alt = "A sleeping cat";

console.log(input.value);
input.value = "";`
      },
      explain: [
        { l: "6", en: "Replaces the heading's text. Safe: tags would show as text.", ka: "სათაურის ტექსტს ცვლის. უსაფრთხოა: თეგები ტექსტად გამოჩნდება." },
        { l: "9", en: "innerHTML creates a real `<strong>` element.", ka: "innerHTML ნამდვილ `<strong>` ელემენტს ქმნის." },
        { l: "11-13", en: "Inline styles; `fontSize` and `backgroundColor` are camelCase.", ka: "inline სტილი; `fontSize` და `backgroundColor` camelCase-ია." },
        { l: "15-16", en: "Changing attributes of an image.", ka: "სურათის ატრიბუტების შეცვლა." },
        { l: "18-19", en: "Read what the user typed, then clear the field.", ka: "წაიკითხე, რაც მომხმარებელმა დაწერა, შემდეგ ველი გაასუფთავე." }
      ],
      practice: [
        {
          task: { en: "Change the text of the first paragraph to \"Updated by JS\".", ka: "პირველი აბზაცის ტექსტი შეცვალე „Updated by JS“-ით." },
          solution: { lang: "js", src: `document.querySelector("p").textContent = "Updated by JS";` }
        },
        {
          task: { en: "Give the body a dark background and white text using JS.", ka: "JS-ით body-ს მუქი ფონი და თეთრი ტექსტი მიეცი." },
          solution: { lang: "js", src: `document.body.style.backgroundColor = "#111";
document.body.style.color = "white";` }
        },
        {
          task: { en: "From `const users = [\"Nino\", \"Saba\", \"Ana\"]`, build a `<ul>` inside `#list` using innerHTML and a loop.", ka: "`const users = [\"Nino\", \"Saba\", \"Ana\"]`-დან ააწყე `<ul>` `#list`-ში innerHTML-ითა და ციკლით." },
          solution: { lang: "js", src: `const users = ["Nino", "Saba", "Ana"];
let html = "<ul>";
users.forEach(u => {
  html += \`<li>\${u}</li>\`;
});
html += "</ul>";
document.querySelector("#list").innerHTML = html;` },
          note: { en: "Build the whole string first and set innerHTML once: it's faster than many small updates.", ka: "ჯერ მთელი სტრინგი ააწყე და innerHTML ერთხელ მიანიჭე: ბევრ პატარა განახლებაზე სწრაფია." }
        }
      ],
      tips: [
        { t: "do", en: "Use `textContent` for plain text; it's fast and safe.", ka: "ჩვეულებრივი ტექსტისთვის `textContent` გამოიყენე; სწრაფი და უსაფრთხოა." },
        { t: "dont", en: "Never do `el.innerHTML = userInput`. Use textContent for user text.", ka: "არასდროს გააკეთო `el.innerHTML = userInput`. მომხმარებლის ტექსტისთვის textContent გამოიყენე." },
        { t: "note", en: "`input.value` is always a string, even for `type=\"number\"`.", ka: "`input.value` ყოველთვის სტრინგია, `type=\"number\"`-ის შემთხვევაშიც." }
      ],
      quiz: [
        { q: { en: "Which property creates real HTML tags from a string?", ka: "რომელი თვისება ქმნის სტრინგიდან ნამდვილ HTML თეგებს?" }, a: ["textContent", "innerText", "innerHTML"], c: 2, why: { en: "innerHTML parses HTML.", ka: "innerHTML HTML-ს კითხულობს და ქმნის." } },
        { q: { en: "In JS, CSS `background-color` is written…", ka: "JS-ში CSS-ის `background-color` იწერება…" }, a: ["background-color", "backgroundColor", "background_color"], c: 1, why: { en: "camelCase in JS.", ka: "JS-ში camelCase-ით." } },
        { q: { en: "How do you read what the user typed in an input?", ka: "როგორ წავიკითხოთ, რა დაწერა მომხმარებელმა input-ში?" }, a: ["input.text", "input.value", "input.innerHTML"], c: 1, why: { en: ".value holds the current text.", ka: ".value მიმდინარე ტექსტს ინახავს." } },
        { q: { en: "Which ignores CSS and also reads hidden text?", ka: "რომელი უგულებელყოფს CSS-ს და დამალულ ტექსტსაც კითხულობს?" }, a: ["textContent", "innerText"], c: 0, why: { en: "innerText only returns visible text.", ka: "innerText მხოლოდ ხილულ ტექსტს აბრუნებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_htmldom_html.asp" }]
    },

    /* ---------------------------------------------------- 23 */
    {
      id: "classlist",
      title: { en: "classList", ka: "classList" },
      from: { en: "Lecture 33", ka: "ლექცია 33" },
      keywords: "classList add remove toggle contains class active dark",
      theory: {
        en: [
          "Writing styles directly on an element (`div.style.border = …`) works, but when we need a big change, the JS gets heavy. That's why real projects use **classList**: the styles are written in `style.css`, and JS only switches classes on and off.",
          "- `el.classList.add(\"active\")`: adds a class\n- `el.classList.remove(\"active\")`: removes a class\n- `el.classList.toggle(\"active\")`: if it has the class, removes it; if not, adds it\n- `el.classList.contains(\"active\")`: returns `true`/`false`",
          "This keeps a clean split: CSS decides **how** things look, JS decides **when**. Dark mode, a burger menu, an open accordion: all are just `toggle` on a class."
        ],
        ka: [
          "სტილის პირდაპირ ელემენტზე წერა (`div.style.border = …`) მუშაობს, მაგრამ როცა დიდი ცვლილება გვჭირდება, JS მძიმდება. ამიტომ რეალურ პროექტებში **classList**-ს ვიყენებთ: სტილები `style.css`-შია დაწერილი, JS კი მხოლოდ კლასებს რთავს და თიშავს.",
          "- `el.classList.add(\"active\")`: კლასს ამატებს\n- `el.classList.remove(\"active\")`: კლასს შლის\n- `el.classList.toggle(\"active\")`: თუ აქვს, შლის; თუ არ აქვს, ამატებს\n- `el.classList.contains(\"active\")`: აბრუნებს `true`/`false`-ს",
          "ასე სუფთა გაყოფა რჩება: CSS წყვეტს, **როგორ** გამოიყურება, JS — **როდის**. dark mode, ბურგერ მენიუ, გახსნილი accordion: ყველა უბრალოდ კლასის `toggle`-ია."
        ]
      },
      code: {
        lang: "js",
        src: `/* style.css
.activeDiv { border: 2px solid #4f46e5; background: #eef0ff; }
.hidden { display: none; }
*/

const div = document.querySelector(".box");
const menu = document.querySelector(".menu");
const burger = document.querySelector(".burger");

div.classList.add("activeDiv");
div.classList.remove("activeDiv");
div.classList.toggle("activeDiv");

if (div.classList.contains("activeDiv")) {
  console.log("box is active");
}

burger.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});`
      },
      explain: [
        { l: "1-4", en: "The look lives in CSS, prepared in advance.", ka: "იერსახე CSS-შია, წინასწარ მომზადებული." },
        { l: "10-12", en: "add, remove and toggle the same class.", ka: "ერთი და იგივე კლასის დამატება, წაშლა და გადართვა." },
        { l: "14", en: "contains asks a yes/no question.", ka: "contains კითხვას სვამს: კი თუ არა." },
        { l: "18-20", en: "Each click on the burger shows or hides the menu.", ka: "ბურგერზე ყოველი დაჭერა მენიუს აჩენს ან მალავს." }
      ],
      practice: [
        {
          task: { en: "Add the class `highlight` to every `<li>` on the page.", ka: "გვერდზე ყველა `<li>`-ს დაამატე კლასი `highlight`." },
          solution: { lang: "js", src: `document.querySelectorAll("li").forEach(li => li.classList.add("highlight"));` }
        },
        {
          task: { en: "Make a button that toggles dark mode by toggling the class `dark` on `<body>`.", ka: "შექმენი ღილაკი, რომელიც dark mode-ს რთავს/თიშავს `<body>`-ზე `dark` კლასის გადართვით." },
          solution: { lang: "js", src: `document.querySelector("#themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});` }
        },
        {
          task: { en: "Tabs: three buttons `.tab`. When one is clicked, only that button gets the class `active` (remove it from the others).", ka: "ტაბები: სამი ღილაკი `.tab`. როცა ერთს დააჭერენ, მხოლოდ ამ ღილაკს ჰქონდეს `active` კლასი (დანარჩენებს მოაშორე)." },
          solution: { lang: "js", src: `const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer classList over `element.style` for anything more than one property.", ka: "ერთზე მეტი თვისებისთვის `element.style`-ს classList ამჯობინე." },
        { t: "dont", en: "No dot in classList: `add(\"active\")`, not `add(\".active\")`.", ka: "classList-ში წერტილი არ იწერება: `add(\"active\")` და არა `add(\".active\")`." },
        { t: "note", en: "If the class isn't defined in your CSS, adding it does nothing visible.", ka: "თუ კლასი შენს CSS-ში განსაზღვრული არ არის, მისი დამატება ხილულს არაფერს შეცვლის." }
      ],
      quiz: [
        { q: { en: "Which method adds a class if missing and removes it if present?", ka: "რომელი მეთოდი ამატებს კლასს, თუ არ აქვს, და შლის, თუ აქვს?" }, a: ["add", "toggle", "switch", "contains"], c: 1, why: { en: "toggle flips it.", ka: "toggle გადართავს." } },
        { q: { en: "What does `classList.contains(\"x\")` return?", ka: "რას აბრუნებს `classList.contains(\"x\")`?" }, a: [{ en: "true or false", ka: "true ან false" }, { en: "the class name", ka: "კლასის სახელს" }, { en: "the element", ka: "ელემენტს" }], c: 0, why: { en: "It's a check.", ka: "ეს შემოწმებაა." } },
        { q: { en: "Why is classList better than many `style` lines?", ka: "რატომ ჯობია classList ბევრ `style` ხაზს?" }, a: [{ en: "Styles stay in CSS; JS only switches", ka: "სტილი CSS-ში რჩება; JS მხოლოდ რთავს/თიშავს" }, { en: "It's the only way", ka: "ეს ერთადერთი გზაა" }, { en: "It's faster to type", ka: "უფრო სწრაფად იწერება" }], c: 0, why: { en: "Separation of look and behavior.", ka: "იერსახისა და ქცევის გაყოფა." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Element/classList" }, { t: "W3Schools", u: "https://www.w3schools.com/jsref/prop_element_classlist.asp" }]
    },

    /* ---------------------------------------------------- 24 */
    {
      id: "dom-create",
      title: { en: "Creating and removing elements", ka: "ელემენტების შექმნა და წაშლა" },
      keywords: "createElement append appendChild prepend remove insertAdjacentHTML clone",
      theory: {
        en: [
          "Besides `innerHTML`, we can build elements piece by piece:\n- `document.createElement(\"li\")`: creates a new element (not on the page yet)\n- set its text/classes: `li.textContent = …; li.classList.add(…)`\n- `parent.append(li)`: adds it at the **end** of the parent; `parent.prepend(li)`: at the **start**",
          "`element.remove()` deletes an element from the page.",
          "Why use createElement instead of innerHTML? It's **safe** with user text (textContent never creates tags), and it doesn't destroy existing elements and their event listeners. innerHTML `+=` rebuilds everything inside the parent each time.",
          "`parent.insertAdjacentHTML(\"beforeend\", html)` is a middle way: it adds HTML without rebuilding what's already there."
        ],
        ka: [
          "`innerHTML`-ის გარდა ელემენტები ნაწილ-ნაწილაც შეგვიძლია ავაწყოთ:\n- `document.createElement(\"li\")`: ახალ ელემენტს ქმნის (ჯერ გვერდზე არ არის)\n- მიეცი ტექსტი/კლასები: `li.textContent = …; li.classList.add(…)`\n- `parent.append(li)`: მშობლის **ბოლოში** ამატებს; `parent.prepend(li)`: **დასაწყისში**",
          "`element.remove()` ელემენტს გვერდიდან შლის.",
          "რატომ createElement და არა innerHTML? მომხმარებლის ტექსტთან **უსაფრთხოა** (textContent თეგებს არასდროს ქმნის) და არსებულ ელემენტებს და მათ event listener-ებს არ ანადგურებს. innerHTML `+=` მშობლის შიგთავსს ყოველ ჯერზე თავიდან აწყობს.",
          "`parent.insertAdjacentHTML(\"beforeend\", html)` შუალედური გზაა: HTML-ს ამატებს ისე, რომ არსებულს თავიდან არ აწყობს."
        ]
      },
      code: {
        lang: "js",
        src: `// <input id="task"> <button id="add">Add</button> <ul id="list"></ul>
const input = document.querySelector("#task");
const list = document.querySelector("#list");

document.querySelector("#add").addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;

  const del = document.createElement("button");
  del.textContent = "✕";
  del.addEventListener("click", () => li.remove());

  li.append(del);
  list.append(li);
  input.value = "";
});`
      },
      explain: [
        { l: "6-7", en: "Read and clean the input; stop if it's empty.", ka: "input-ს წავიკითხავთ და ვასუფთავებთ; თუ ცარიელია, ვჩერდებით." },
        { l: "9-10", en: "A new `<li>` with the user's text (safe with textContent).", ka: "ახალი `<li>` მომხმარებლის ტექსტით (textContent-ით უსაფრთხოა)." },
        { l: "12-14", en: "A delete button whose click removes its own `<li>`.", ka: "წაშლის ღილაკი, რომლის დაჭერაც საკუთარ `<li>`-ს შლის." },
        { l: "16-17", en: "Put the button in the li, then the li in the list.", ka: "ღილაკი li-ში ჩასვი, შემდეგ li სიაში." },
        { l: "18", en: "Clear the input for the next task.", ka: "input-ს ვასუფთავებთ შემდეგი დავალებისთვის." }
      ],
      practice: [
        {
          task: { en: "Create a `<p>` with the text \"Hello\" and add it to the end of body.", ka: "შექმენი `<p>` ტექსტით „Hello“ და body-ის ბოლოში დაამატე." },
          solution: { lang: "js", src: `const p = document.createElement("p");
p.textContent = "Hello";
document.body.append(p);` }
        },
        {
          task: { en: "Remove every element with class `ad` from the page.", ka: "გვერდიდან წაშალე ყველა ელემენტი კლასით `ad`." },
          solution: { lang: "js", src: `document.querySelectorAll(".ad").forEach(el => el.remove());` }
        },
        {
          task: { en: "Extend the to-do list: clicking a task's text toggles a class `done` (CSS: line-through).", ka: "გააფართოვე to-do სია: დავალების ტექსტზე დაჭერა `done` კლასს რთავს/თიშავს (CSS: line-through)." },
          solution: { lang: "js", src: `li.addEventListener("click", (e) => {
  if (e.target === li) li.classList.toggle("done");
});
/* CSS: .done { text-decoration: line-through; opacity: .6; } */` },
          note: { en: "`e.target === li` makes sure a click on the ✕ button doesn't also toggle.", ka: "`e.target === li` უზრუნველყოფს, რომ ✕ ღილაკზე დაჭერამ არ გადართოს." }
        }
      ],
      tips: [
        { t: "do", en: "Use createElement + textContent for anything the user typed.", ka: "მომხმარებლის დაწერილი ყველაფრისთვის createElement + textContent გამოიყენე." },
        { t: "dont", en: "`list.innerHTML += …` in a loop rebuilds the list and removes listeners each time.", ka: "ციკლში `list.innerHTML += …` სიას ყოველ ჯერზე თავიდან აწყობს და listener-ებს შლის." },
        { t: "note", en: "A created element is invisible until you `append` it somewhere.", ka: "შექმნილი ელემენტი უხილავია, სანამ სადმე `append`-ით არ ჩასვამ." }
      ],
      quiz: [
        { q: { en: "Which method creates a new element?", ka: "რომელი მეთოდი ქმნის ახალ ელემენტს?" }, a: ["document.newElement", "document.createElement", "document.add"], c: 1, why: { en: "createElement(\"tag\").", ka: "createElement(\"tag\")." } },
        { q: { en: "Where does `parent.append(child)` put the child?", ka: "სად სვამს `parent.append(child)` შვილს?" }, a: [{ en: "At the end", ka: "ბოლოში" }, { en: "At the start", ka: "დასაწყისში" }, { en: "Replaces everything", ka: "ყველაფერს ცვლის" }], c: 0, why: { en: "prepend = start, append = end.", ka: "prepend = დასაწყისი, append = ბოლო." } },
        { q: { en: "How do you delete an element?", ka: "როგორ წავშალოთ ელემენტი?" }, a: ["el.delete()", "el.remove()", "el.hide()"], c: 1, why: { en: "remove() takes it out of the DOM.", ka: "remove() მას DOM-იდან ამოიღებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_htmldom_nodes.asp" }]
    },

    /* ---------------------------------------------------- 25 */
    {
      id: "events",
      title: { en: "Events and addEventListener", ka: "მოვლენები და addEventListener" },
      from: { en: "Lecture 32", ka: "ლექცია 32" },
      keywords: "event addEventListener click mouseenter mouseleave keydown event object target preventDefault",
      theory: {
        en: [
          "An **event** is something that happens on the page: a click, a key press, the mouse moving over an element, a form being sent.",
          "`element.addEventListener(\"click\", function)` says \"when this happens, run this function\". With it we can change the site when a button is pressed (and not only buttons): dark mode, a burger menu, a carousel…",
          "Common events: `click`, `dblclick`, `mouseenter` / `mouseleave` (hover in/out), `keydown` / `keyup`, `input`, `change`, `submit`, `scroll`, `DOMContentLoaded`.",
          "The function receives an **event object** (often named `e`): `e.target` is the element that was clicked, `e.key` is the pressed key, and `e.preventDefault()` stops the browser's default action (like following a link or reloading on submit)."
        ],
        ka: [
          "**მოვლენა** (event) ისაა, რაც გვერდზე ხდება: დაჭერა, ღილაკის დაჭერა კლავიატურაზე, მაუსის ელემენტზე გადატარება, ფორმის გაგზავნა.",
          "`element.addEventListener(\"click\", function)` ამბობს: „როცა ეს მოხდება, ეს ფუნქცია გაუშვი“. მისით საიტს ღილაკის დაჭერისას ვცვლით (და არა მხოლოდ ღილაკის): dark mode, ბურგერ მენიუ, carousel…",
          "გავრცელებული მოვლენები: `click`, `dblclick`, `mouseenter` / `mouseleave` (hover-ში შესვლა/გამოსვლა), `keydown` / `keyup`, `input`, `change`, `submit`, `scroll`, `DOMContentLoaded`.",
          "ფუნქცია იღებს **event ობიექტს** (ხშირად `e`): `e.target` ის ელემენტია, რომელსაც დააჭირეს, `e.key` დაჭერილი ღილაკია, `e.preventDefault()` კი ბრაუზერის ნაგულისხმევ მოქმედებას აჩერებს (მაგ. ბმულზე გადასვლას ან submit-ზე გვერდის გადატვირთვას)."
        ]
      },
      code: {
        lang: "js",
        src: `const btn = document.querySelector("#btn");
const card = document.querySelector(".card");
const counterText = document.querySelector("#count");

btn.addEventListener("click", () => {
  alert("gilaks daachires!");
});

let count = 0;
document.querySelector("#plus").addEventListener("click", () => {
  count++;
  counterText.textContent = count;
});

card.addEventListener("mouseenter", () => card.classList.add("lift"));
card.addEventListener("mouseleave", () => card.classList.remove("lift"));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") console.log("Escape pressed");
});

document.querySelector("a.external").addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Clicked, but we stayed on the page:", e.target.href);
});`
      },
      explain: [
        { l: "5-7", en: "A click listener with an arrow function.", ka: "click listener arrow ფუნქციით." },
        { l: "9-13", en: "A counter: each click updates the variable and the text.", ka: "მთვლელი: ყოველი დაჭერა ცვლადსაც და ტექსტსაც ანახლებს." },
        { l: "15-16", en: "Hover in and out add/remove a class.", ka: "hover-ში შესვლა და გამოსვლა კლასს ამატებს/შლის." },
        { l: "18-20", en: "Listening on the whole document for keys; `e.key` tells which.", ka: "მთელ დოკუმენტზე ღილაკების მოსმენა; `e.key` გვეუბნება, რომელი." },
        { l: "22-25", en: "`preventDefault` stops the link from opening; `e.target` is the clicked link.", ka: "`preventDefault` ბმულის გახსნას აჩერებს; `e.target` დაჭერილი ბმულია." }
      ],
      practice: [
        {
          task: { en: "When a button is clicked, change the page heading's text to \"Clicked!\".", ka: "ღილაკზე დაჭერისას გვერდის სათაურის ტექსტი შეცვალე „Clicked!“-ით." },
          solution: { lang: "js", src: `document.querySelector("button").addEventListener("click", () => {
  document.querySelector("h1").textContent = "Clicked!";
});` }
        },
        {
          task: { en: "Make a counter with + and − buttons that can't go below 0.", ka: "შექმენი მთვლელი + და − ღილაკებით, რომელიც 0-ზე ქვემოთ არ ჩადის." },
          solution: { lang: "js", src: `let n = 0;
const out = document.querySelector("#out");
document.querySelector("#plus").addEventListener("click", () => { n++; out.textContent = n; });
document.querySelector("#minus").addEventListener("click", () => {
  if (n > 0) n--;
  out.textContent = n;
});` }
        },
        {
          task: { en: "One listener for many buttons: put a click listener on a `.toolbar` and print the `data-action` of whichever button was clicked (event delegation).", ka: "ერთი listener ბევრი ღილაკისთვის: `.toolbar`-ს click listener მიეცი და დაბეჭდე იმ ღილაკის `data-action`, რომელსაც დააჭირეს (event delegation)." },
          solution: { lang: "js", src: `// <div class="toolbar">
//   <button data-action="copy">Copy</button>
//   <button data-action="paste">Paste</button>
// </div>
document.querySelector(".toolbar").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  console.log(btn.dataset.action);
});` },
          note: { en: "Events \"bubble up\" from the clicked element to its parents, so the parent can handle them all. `dataset.action` reads `data-action`.", ka: "მოვლენები დაჭერილი ელემენტიდან მშობლებისკენ „ამოდის“, ამიტომ მშობელს ყველას დამუშავება შეუძლია. `dataset.action` `data-action`-ს კითხულობს." }
        }
      ],
      tips: [
        { t: "do", en: "Use `addEventListener` instead of `onclick=\"…\"` in HTML.", ka: "HTML-ში `onclick=\"…\"`-ის ნაცვლად `addEventListener` გამოიყენე." },
        { t: "dont", en: "`btn.addEventListener(\"click\", doIt())` runs doIt immediately. Pass `doIt` without ().", ka: "`btn.addEventListener(\"click\", doIt())` doIt-ს ეგრევე უშვებს. გადაეცი `doIt` ()-ის გარეშე." },
        { t: "note", en: "Event names have no \"on\": `\"click\"`, not `\"onclick\"`.", ka: "მოვლენის სახელს „on“ არ აქვს: `\"click\"` და არა `\"onclick\"`." }
      ],
      quiz: [
        { q: { en: "Which event fires when the mouse enters an element?", ka: "რომელი მოვლენა ხდება, როცა მაუსი ელემენტზე შედის?" }, a: ["mouseenter", "click", "hover", "mousein"], c: 0, why: { en: "There's no \"hover\" event; use mouseenter.", ka: "„hover“ მოვლენა არ არსებობს; mouseenter გამოიყენე." } },
        { q: { en: "What is `e.target`?", ka: "რა არის `e.target`?" }, a: [{ en: "The element the event happened on", ka: "ელემენტი, რომელზეც მოვლენა მოხდა" }, { en: "The page", ka: "გვერდი" }, { en: "The function", ka: "ფუნქცია" }], c: 0, why: { en: "e.g. the clicked button.", ka: "მაგ. დაჭერილი ღილაკი." } },
        { q: { en: "What does `e.preventDefault()` do on a link click?", ka: "რას აკეთებს `e.preventDefault()` ბმულზე დაჭერისას?" }, a: [{ en: "Stops navigating to the link", ka: "ბმულზე გადასვლას აჩერებს" }, { en: "Deletes the link", ka: "ბმულს შლის" }, { en: "Opens a new tab", ka: "ახალ ჩანართს ხსნის" }], c: 0, why: { en: "It cancels the browser's default action.", ka: "ბრაუზერის ნაგულისხმევ მოქმედებას აუქმებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_htmldom_eventlistener.asp" }]
    },

    /* ---------------------------------------------------- 26 */
    {
      id: "input-events",
      title: { en: "Input events and forms", ka: "input მოვლენები და ფორმები" },
      from: { en: "Lecture 36", ka: "ლექცია 36" },
      keywords: "input keyup keydown change submit preventDefault debounce form age calculation",
      theory: {
        en: [
          "Input fields have several important events:\n- `keydown`: at the moment a key is pressed\n- `keyup`: after the key is released\n- `input`: on **every change** of the value (typing, pasting, deleting). The most used\n- `change`: the value changed **and** the field lost focus (good for `type=\"date\"`, selects, checkboxes)",
          "`submit` fires when a form is sent. We must call `event.preventDefault()`, otherwise the page reloads and our JS work is lost. Then we usually collect the values into an object, like a `customer`.",
          "**Debounce**: so an event doesn't run too often (for example, searching while typing), we wait until the user stops for a moment: on every `input`, cancel the previous timer with `clearTimeout` and start a new `setTimeout`."
        ],
        ka: [
          "input ველებს რამდენიმე მნიშვნელოვანი მოვლენა აქვს:\n- `keydown`: ღილაკის დაჭერის მომენტში\n- `keyup`: ღილაკის აშვების შემდეგ\n- `input`: მნიშვნელობის **ყოველი ცვლილებისას** (წერა, ჩასმა, წაშლა). ყველაზე ხშირად გამოიყენება\n- `change`: მნიშვნელობა შეიცვალა **და** ველმა ფოკუსი დაკარგა (კარგია `type=\"date\"`-ისთვის, select-ისთვის, checkbox-ისთვის)",
          "`submit` ფორმის გაგზავნისას ხდება. აუცილებელია `event.preventDefault()`, თორემ გვერდი გადაიტვირთება და ჩვენი JS-ის ნამუშევარი დაიკარგება. შემდეგ მნიშვნელობებს ჩვეულებრივ ობიექტში ვაგროვებთ, მაგ. `customer`-ში.",
          "**Debounce**: რომ მოვლენა ზედმეტად ხშირად არ გაეშვას (მაგ. ძებნა წერისას), ველოდებით, სანამ მომხმარებელი წამით არ შეჩერდება: ყოველ `input`-ზე წინა ტაიმერს `clearTimeout`-ით ვაუქმებთ და ახალ `setTimeout`-ს ვიწყებთ."
        ]
      },
      code: {
        lang: "js",
        src: `const form = document.querySelector("form");
const nameInput = document.querySelector("#name");
const dob = document.querySelector("#dob");
const preview = document.querySelector("#preview");
let userAge = 0;

nameInput.addEventListener("input", () => {
  preview.textContent = nameInput.value;
});

dob.addEventListener("change", () => {
  const today = new Date();
  const [year, month, day] = dob.value.split("-");
  const birth = new Date(year, month - 1, day);
  userAge = today.getFullYear() - birth.getFullYear();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const customer = { name: nameInput.value, dateOfBirth: dob.value, age: userAge };
  console.log(customer);
  form.reset();
});

let timer;
nameInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => console.log("search for:", nameInput.value), 300);
});`
      },
      explain: [
        { l: "7-9", en: "Live preview: updates on every keystroke.", ka: "ცოცხალი პრევიუ: ყოველ დაჭერაზე ახლდება." },
        { l: "11-16", en: "When a date is chosen: split \"2004-07-21\" into parts and compute the age (month − 1 because months start at 0).", ka: "როცა თარიღი აირჩიეს: „2004-07-21“ ნაწილებად იყოფა და ასაკი ითვლება (month − 1, რადგან თვეები 0-დან იწყება)." },
        { l: "18-23", en: "On submit: stop the reload, collect the data into an object, reset the form.", ka: "submit-ზე: გადატვირთვას ვაჩერებთ, მონაცემებს ობიექტში ვაგროვებთ და ფორმას ვასუფთავებთ." },
        { l: "25-29", en: "Debounce: the search runs only 300ms after the user stops typing.", ka: "Debounce: ძებნა მხოლოდ მაშინ ეშვება, როცა მომხმარებელი წერას 300 მწ-ით შეწყვეტს." }
      ],
      practice: [
        {
          task: { en: "Show the number of characters typed in a textarea live, like \"42 / 200\".", ka: "textarea-ში დაწერილი სიმბოლოების რაოდენობა ცოცხლად აჩვენე, მაგ. „42 / 200“." },
          solution: { lang: "js", src: `const ta = document.querySelector("textarea");
const counter = document.querySelector("#counter");
ta.addEventListener("input", () => {
  counter.textContent = \`\${ta.value.length} / 200\`;
});` }
        },
        {
          task: { en: "Handle a login form: prevent reload and print `{ email, password }`.", ka: "დაამუშავე შესვლის ფორმა: გადატვირთვა შეაჩერე და დაბეჭდე `{ email, password }`." },
          solution: { lang: "js", src: `form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = {
    email: form.querySelector("#email").value,
    password: form.querySelector("#password").value
  };
  console.log(data);
});` }
        },
        {
          task: { en: "Show a red message under the email input while it doesn't contain \"@\", and disable the submit button until it's valid.", ka: "email-ის ქვეშ აჩვენე წითელი შეტყობინება, სანამ „@“-ს არ შეიცავს, და submit ღილაკი გამორთე, სანამ ვალიდური არ გახდება." },
          solution: { lang: "js", src: `const email = document.querySelector("#email");
const msg = document.querySelector("#emailMsg");
const submit = document.querySelector("button[type=submit]");

email.addEventListener("input", () => {
  const ok = email.value.includes("@");
  msg.textContent = ok ? "" : "Email must contain @";
  submit.disabled = !ok;
});` }
        }
      ],
      tips: [
        { t: "do", en: "Listen to `submit` on the form, not `click` on the button: Enter also sends forms.", ka: "ფორმაზე `submit` მოუსმინე და არა ღილაკზე `click`: Enter-იც აგზავნის ფორმას." },
        { t: "dont", en: "Forgetting `preventDefault()` on submit: the page reloads and you see nothing.", ka: "submit-ზე `preventDefault()`-ის დავიწყება: გვერდი გადაიტვირთება და ვერაფერს დაინახავ." },
        { t: "note", en: "`form.reset()` clears every field in the form at once.", ka: "`form.reset()` ფორმის ყველა ველს ერთდროულად ასუფთავებს." }
      ],
      quiz: [
        { q: { en: "Which event fires on every change while typing?", ka: "რომელი მოვლენა ხდება წერისას ყოველ ცვლილებაზე?" }, a: ["change", "input", "submit", "blur"], c: 1, why: { en: "change waits for the field to lose focus.", ka: "change ელოდება, სანამ ველი ფოკუსს დაკარგავს." } },
        { q: { en: "Why call `preventDefault()` in a submit handler?", ka: "რატომ ვიძახებთ `preventDefault()`-ს submit-ის დამმუშავებელში?" }, a: [{ en: "To stop the page from reloading", ka: "გვერდის გადატვირთვის შესაჩერებლად" }, { en: "To send the form faster", ka: "ფორმის უფრო სწრაფად გასაგზავნად" }, { en: "To clear the form", ka: "ფორმის გასასუფთავებლად" }], c: 0, why: { en: "The default is to send and reload.", ka: "ნაგულისხმევად ფორმა იგზავნება და გვერდი გადაიტვირთება." } },
        { q: { en: "What is debounce for?", ka: "რისთვისაა debounce?" }, a: [{ en: "Running a handler only after the user pauses", ka: "დამმუშავებლის გაშვება მხოლოდ მომხმარებლის შეჩერების შემდეგ" }, { en: "Making events faster", ka: "მოვლენების აჩქარება" }, { en: "Removing events", ka: "მოვლენების წაშლა" }], c: 0, why: { en: "It avoids running too often.", ka: "ზედმეტად ხშირ გაშვებას აცილებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/input_event" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_validation.asp" }]
    },

    /* ---------------------------------------------------- 27 */
    {
      id: "date",
      title: { en: "Date", ka: "Date" },
      from: { en: "Lecture 35", ka: "ლექცია 35" },
      keywords: "Date new Date getFullYear getMonth getDate getHours setFullYear toLocaleDateString toLocaleTimeString timestamp",
      theory: {
        en: [
          "`Date` is an object for dates and times. Internally it stores time as milliseconds since 1 January 1970.",
          "`new Date()` = right now. A specific date: `new Date(2009, 10, 5, 10, 30, 0)` (year, month, day, hour, minute, second). **Months are counted from 0**: January = 0, December = 11.",
          "Getters: `getFullYear()`, `getMonth()` (0–11), `getDate()` (day of the month), `getDay()` (day of the week, 0 = Sunday), `getHours()` (0–23), `getMinutes()`, `getSeconds()`. Avoid the old `getYear()`: it subtracts 1900.",
          "Setters change a date: `setFullYear(2030)`, `setMonth(0)`, `setDate(21)`, `setHours(18)`… Readable output: `toLocaleDateString()` (only the date), `toLocaleTimeString()` (only the time), `toLocaleString()` (both). Pass `\"ka-GE\"` for Georgian format."
        ],
        ka: [
          "`Date` ობიექტია თარიღებისა და დროისთვის. შიგნით დროს 1970 წლის 1 იანვრიდან გასული მილიწამებით ინახავს.",
          "`new Date()` = ახლა. კონკრეტული თარიღი: `new Date(2009, 10, 5, 10, 30, 0)` (წელი, თვე, დღე, საათი, წუთი, წამი). **თვეები 0-დან ითვლება**: იანვარი = 0, დეკემბერი = 11.",
          "getter-ები: `getFullYear()`, `getMonth()` (0–11), `getDate()` (თვის მერამდენე დღეა), `getDay()` (კვირის დღე, 0 = კვირა), `getHours()` (0–23), `getMinutes()`, `getSeconds()`. ძველ `getYear()`-ს მოერიდე: 1900-ს აკლებს.",
          "setter-ები თარიღს ცვლის: `setFullYear(2030)`, `setMonth(0)`, `setDate(21)`, `setHours(18)`… წაკითხვადი გამოტანა: `toLocaleDateString()` (მხოლოდ თარიღი), `toLocaleTimeString()` (მხოლოდ დრო), `toLocaleString()` (ორივე). ქართული ფორმატისთვის გადაეცი `\"ka-GE\"`."
        ]
      },
      code: {
        lang: "js",
        src: `const now = new Date();
const date = new Date(2009, 10, 5, 10, 30, 0); // 5 November 2009, 10:30

console.log(date.getFullYear()); // 2009
console.log(date.getMonth());    // 10 (= November!)
console.log(date.getDate());     // 5
console.log(date.getHours());    // 10

date.setFullYear(2030);
date.setMonth(0);    // January
date.setDate(21);

console.log(date.toLocaleDateString("ka-GE"));
console.log(now.toLocaleTimeString());
console.log(now.toLocaleString());

// days until New Year
const newYear = new Date(now.getFullYear() + 1, 0, 1);
const days = Math.ceil((newYear - now) / (1000 * 60 * 60 * 24));
console.log(days + " days left");`
      },
      explain: [
        { l: "2", en: "Month 10 is November, because January is 0.", ka: "მე-10 თვე ნოემბერია, რადგან იანვარი 0-ია." },
        { l: "4-7", en: "Reading parts of the date.", ka: "თარიღის ნაწილების წაკითხვა." },
        { l: "9-11", en: "Changing parts of the date: now 21 January 2030.", ka: "თარიღის ნაწილების შეცვლა: ახლა 2030 წლის 21 იანვარი." },
        { l: "13-15", en: "Formatted for people; \"ka-GE\" gives the Georgian order.", ka: "ადამიანისთვის დაფორმატებული; „ka-GE“ ქართულ თანმიმდევრობას იძლევა." },
        { l: "18-19", en: "Subtracting dates gives milliseconds; divide to get days.", ka: "თარიღების გამოკლება მილიწამებს იძლევა; დღეების მისაღებად გაყავი." }
      ],
      practice: [
        {
          task: { en: "Print today's date and the current year.", ka: "დაბეჭდე დღევანდელი თარიღი და მიმდინარე წელი." },
          solution: { lang: "js", src: `const d = new Date();
console.log(d.toLocaleDateString(), d.getFullYear());` }
        },
        {
          task: { en: "Show a live clock on the page that updates every second.", ka: "გვერდზე აჩვენე ცოცხალი საათი, რომელიც ყოველ წამს ახლდება." },
          solution: { lang: "js", src: `const clock = document.querySelector("#clock");
setInterval(() => {
  clock.textContent = new Date().toLocaleTimeString();
}, 1000);` }
        },
        {
          task: { en: "Write `getAge(\"2004-07-21\")` that returns the exact age, taking into account whether the birthday has happened this year.", ka: "დაწერე `getAge(\"2004-07-21\")`, რომელიც ზუსტ ასაკს აბრუნებს და ითვალისწინებს, წელს დაბადების დღე უკვე იყო თუ არა." },
          solution: { lang: "js", src: `function getAge(dobString) {
  const [y, m, d] = dobString.split("-").map(Number);
  const today = new Date();
  let age = today.getFullYear() - y;
  const hadBirthday =
    today.getMonth() + 1 > m ||
    (today.getMonth() + 1 === m && today.getDate() >= d);
  if (!hadBirthday) age--;
  return age;
}` }
        }
      ],
      tips: [
        { t: "do", en: "Remember: months 0–11, days 1–31.", ka: "დაიმახსოვრე: თვეები 0–11, დღეები 1–31." },
        { t: "dont", en: "`new date()` (lowercase) is an error: the class is `Date`.", ka: "`new date()` (პატარა ასოთი) შეცდომაა: კლასის სახელია `Date`." },
        { t: "note", en: "`input type=\"date\"` gives a string \"YYYY-MM-DD\"; split it or pass it to `new Date()`.", ka: "`input type=\"date\"` სტრინგს „YYYY-MM-DD“ იძლევა; დაყავი ან `new Date()`-ს გადაეცი." }
      ],
      quiz: [
        { q: { en: "What does `getMonth()` return for March?", ka: "რას აბრუნებს `getMonth()` მარტისთვის?" }, a: ["3", "2", "\"March\""], c: 1, why: { en: "Months start at 0: Jan 0, Feb 1, Mar 2.", ka: "თვეები 0-დან იწყება: იან 0, თებ 1, მარ 2." } },
        { q: { en: "Which method gives only the time in a readable format?", ka: "რომელი მეთოდი იძლევა მხოლოდ დროს წაკითხვადი ფორმატით?" }, a: ["toLocaleDateString", "toLocaleTimeString", "getTime"], c: 1, why: { en: "Time string.", ka: "დროის სტრინგი." } },
        { q: { en: "Why avoid `getYear()`?", ka: "რატომ ვერიდებით `getYear()`-ს?" }, a: [{ en: "It's outdated and subtracts 1900", ka: "მოძველებულია და 1900-ს აკლებს" }, { en: "It's too slow", ka: "ზედმეტად ნელია" }], c: 0, why: { en: "Use getFullYear() instead.", ka: "მის ნაცვლად getFullYear() გამოიყენე." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_dates.asp" }]
    },

    /* ---------------------------------------------------- 28 */
    {
      id: "timers",
      title: { en: "setTimeout and setInterval", ka: "setTimeout და setInterval" },
      from: { en: "Lecture 35", ka: "ლექცია 35" },
      keywords: "setTimeout setInterval clearTimeout clearInterval delay milliseconds async timer",
      theory: {
        en: [
          "`setTimeout` and `setInterval` are browser APIs that run a function **with a delay**, at some moment in the future. Time is given in **milliseconds** (1000 ms = 1 second).",
          "- `setTimeout(fn, ms)`: runs fn **once** after ms\n- `setInterval(fn, ms)`: runs fn **again and again** every ms",
          "Pass the function name **without** `()`: `setTimeout(hi, 4000)`. To give arguments, list them after the time: `setTimeout(sayHello, 1000, \"andro\", \"qutateladze\")`, or use an arrow function.",
          "Both return an ID. `clearTimeout(id)` cancels a timeout that hasn't run yet; `clearInterval(id)` stops an interval. These timers are **asynchronous**: the rest of the code keeps running while they wait."
        ],
        ka: [
          "`setTimeout` და `setInterval` ბრაუზერის API-ებია, რომლებიც ფუნქციას **დაყოვნებით**, მომავალში რაღაც მომენტში უშვებენ. დრო **მილიწამებში** იწერება (1000 მწ = 1 წამი).",
          "- `setTimeout(fn, ms)`: fn-ს ms-ის შემდეგ **ერთხელ** უშვებს\n- `setInterval(fn, ms)`: fn-ს ყოველ ms-ში **ისევ და ისევ** უშვებს",
          "ფუნქციის სახელი `()`-ის **გარეშე** გადაეცი: `setTimeout(hi, 4000)`. არგუმენტების გადასაცემად დროის შემდეგ ჩამოწერე: `setTimeout(sayHello, 1000, \"andro\", \"qutateladze\")`, ან arrow ფუნქცია გამოიყენე.",
          "ორივე ID-ს აბრუნებს. `clearTimeout(id)` ჯერ შეუსრულებელ timeout-ს აუქმებს; `clearInterval(id)` interval-ს აჩერებს. ეს ტაიმერები **ასინქრონულია**: სანამ ელოდებიან, დანარჩენი კოდი გრძელდება."
        ]
      },
      code: {
        lang: "js",
        src: `function hi() {
  console.log("hi");
}
setTimeout(hi, 4000); // after 4 seconds (note: hi, not hi())

setTimeout(() => console.log("B"), 200);
console.log("A"); // prints first: timers don't block

const sayHello = (name, lastname) => console.log(\`Hello \${name} \${lastname}\`);
const helloId = setTimeout(sayHello, 1000, "andro", "qutateladze");
clearTimeout(helloId); // cancelled before it ran

let count = 0;
const id = setInterval(() => {
  count++;
  console.log("tick", count);
  if (count >= 10) {
    clearInterval(id);
  }
}, 1000);`
      },
      explain: [
        { l: "4", en: "We hand over the function itself; the browser calls it after 4 s.", ka: "თავად ფუნქციას ვაწვდით; ბრაუზერი მას 4 წამში გამოიძახებს." },
        { l: "6-7", en: "\"A\" prints before \"B\": the timeout waits in the background.", ka: "„A“ „B“-მდე იბეჭდება: timeout ფონზე ელოდება." },
        { l: "10", en: "Arguments after the delay are passed to the function.", ka: "დაყოვნების შემდეგ ჩამოწერილი არგუმენტები ფუნქციას გადაეცემა." },
        { l: "11", en: "clearTimeout stops it before it ever runs.", ka: "clearTimeout მას გაშვებამდე აჩერებს." },
        { l: "14-20", en: "An interval that ticks every second and stops itself after 10 ticks.", ka: "interval, რომელიც ყოველ წამს „ითვლის“ და 10-ის შემდეგ თავად ჩერდება." }
      ],
      practice: [
        {
          task: { en: "Show an alert \"Time's up!\" after 3 seconds.", ka: "3 წამის შემდეგ აჩვენე alert „დრო ამოიწურა!“." },
          solution: { lang: "js", src: `setTimeout(() => alert("დრო ამოიწურა!"), 3000);` }
        },
        {
          task: { en: "Count down from 5 to 0 on the page, one number per second.", ka: "გვერდზე დაითვალე 5-დან 0-მდე, ყოველ წამს ერთი რიცხვი." },
          solution: { lang: "js", src: `let n = 5;
const out = document.querySelector("#out");
out.textContent = n;
const id = setInterval(() => {
  n--;
  out.textContent = n;
  if (n === 0) clearInterval(id);
}, 1000);` }
        },
        {
          task: { en: "Build an auto-playing slideshow that changes the image every 3 seconds, with a Pause/Play button.", ka: "ააწყე ავტომატური სლაიდშოუ, რომელიც სურათს ყოველ 3 წამში ცვლის, Pause/Play ღილაკით." },
          solution: { lang: "js", src: `const images = ["a.jpg", "b.jpg", "c.jpg"];
const img = document.querySelector("#slide");
const btn = document.querySelector("#toggle");
let i = 0;
let id = null;

function next() {
  i = (i + 1) % images.length;
  img.src = images[i];
}
function play() { id = setInterval(next, 3000); btn.textContent = "Pause"; }
function pause() { clearInterval(id); id = null; btn.textContent = "Play"; }

btn.addEventListener("click", () => (id ? pause() : play()));
play();` },
          note: { en: "`% images.length` makes the index go back to 0 after the last image.", ka: "`% images.length` ინდექსს ბოლო სურათის შემდეგ ისევ 0-ზე აბრუნებს." }
        }
      ],
      tips: [
        { t: "do", en: "Always keep the interval ID so you can stop it.", ka: "interval-ის ID ყოველთვის შეინახე, რომ გაჩერება შეძლო." },
        { t: "dont", en: "Forgetting to clear intervals: they keep running in the background (in Angular, clear them in ngOnDestroy).", ka: "interval-ის გაჩერების დავიწყება: ფონზე აგრძელებს მუშაობას (Angular-ში ngOnDestroy-ში გააჩერე)." },
        { t: "note", en: "A delay of 0 still runs *after* the current code finishes.", ka: "0-იანი დაყოვნებაც კი მიმდინარე კოდის დასრულების *შემდეგ* ეშვება." }
      ],
      quiz: [
        { q: { en: "Which runs a function repeatedly?", ka: "რომელი უშვებს ფუნქციას განმეორებით?" }, a: ["setTimeout", "setInterval"], c: 1, why: { en: "Interval = every N ms.", ka: "Interval = ყოველ N მწ-ში." } },
        { q: { en: "How many ms are 2 seconds?", ka: "რამდენი მილიწამია 2 წამი?" }, a: ["20", "200", "2000"], c: 2, why: { en: "1 s = 1000 ms.", ka: "1 წმ = 1000 მწ." } },
        { q: { en: "How do you stop an interval?", ka: "როგორ შევაჩეროთ interval?" }, a: ["clearInterval(id)", "stopInterval(id)", "setInterval(0)"], c: 0, why: { en: "Pass the ID returned by setInterval.", ka: "გადაეცი setInterval-ის დაბრუნებული ID." } },
        { q: { en: "`setTimeout(() => log(\"B\"), 0); log(\"A\");` prints…", ka: "`setTimeout(() => log(\"B\"), 0); log(\"A\");` ბეჭდავს…" }, a: ["A then B", "B then A"], c: 0, why: { en: "Timers always wait for the current code to finish.", ka: "ტაიმერი ყოველთვის მიმდინარე კოდის დასრულებას ელოდება." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_timing.asp" }]
    },

    /* ---------------------------------------------------- 29 */
    {
      id: "json",
      title: { en: "JSON", ka: "JSON" },
      from: { en: "Lecture 37", ka: "ლექცია 37" },
      keywords: "JSON stringify parse server client format",
      theory: {
        en: [
          "**JSON** (JavaScript Object Notation) is a **text format** for storing data and sending it between the server and the client. It looks like a JS object, but keys must be in double quotes: `{\"clientName\": \"andro\", \"age\": 21}`.",
          "- `JSON.stringify(obj)`: turns an object (or array) into a JSON **string**, to send to a server or save in storage\n- `JSON.parse(text)`: turns a JSON string back into an **object**, when we receive it from a server",
          "JSON supports strings, numbers, booleans, `null`, arrays and objects. It does **not** store functions, `undefined` or Dates (Dates become strings)."
        ],
        ka: [
          "**JSON** (JavaScript Object Notation) **ტექსტური ფორმატია** მონაცემების შესანახად და სერვერსა და კლიენტს შორის გადასაცემად. JS ობიექტს ჰგავს, მაგრამ key-ები ორმაგ ბრჭყალებში უნდა იყოს: `{\"clientName\": \"andro\", \"age\": 21}`.",
          "- `JSON.stringify(obj)`: ობიექტს (ან მასივს) JSON **სტრინგად** აქცევს, სერვერზე გასაგზავნად ან საცავში შესანახად\n- `JSON.parse(text)`: JSON სტრინგს ისევ **ობიექტად** აქცევს, როცა სერვერიდან ვიღებთ",
          "JSON მხარს უჭერს სტრინგებს, რიცხვებს, boolean-ებს, `null`-ს, მასივებს და ობიექტებს. ის **არ** ინახავს ფუნქციებს, `undefined`-ს და Date-ებს (Date სტრინგად იქცევა)."
        ]
      },
      code: {
        lang: "js",
        src: `const obj = {
  clientName: "andro",
  age: 21,
  skills: ["html", "css"]
};

const text = JSON.stringify(obj);
console.log(typeof text); // "string"
console.log(text);        // {"clientName":"andro","age":21,"skills":["html","css"]}

const pretty = JSON.stringify(obj, null, 2); // indented, easy to read

const received = '{"clientName": "andro", "age": 21}';
console.log(typeof received);  // "string"
const user = JSON.parse(received);
console.log(user.clientName);  // "andro"`
      },
      explain: [
        { l: "7-9", en: "stringify gives a string; notice the double quotes around keys.", ka: "stringify სტრინგს იძლევა; შენიშნე ორმაგი ბრჭყალები key-ებზე." },
        { l: "11", en: "The extra arguments add indentation (2 spaces) for readability.", ka: "დამატებითი არგუმენტები წაკითხვადობისთვის დაშორებას (2 სფეისი) ამატებს." },
        { l: "13-14", en: "Data from a server arrives as text.", ka: "სერვერიდან მონაცემები ტექსტად მოდის." },
        { l: "15-16", en: "parse turns it into an object so we can use `.clientName`.", ka: "parse მას ობიექტად აქცევს, რომ `.clientName` გამოვიყენოთ." }
      ],
      practice: [
        {
          task: { en: "Convert `{ city: \"Tbilisi\", population: 1200000 }` to JSON and print it.", ka: "გადაიყვანე `{ city: \"Tbilisi\", population: 1200000 }` JSON-ად და დაბეჭდე." },
          solution: { lang: "js", src: `console.log(JSON.stringify({ city: "Tbilisi", population: 1200000 }));` }
        },
        {
          task: { en: "Parse `'[{\"name\":\"Nino\"},{\"name\":\"Saba\"}]'` and print each name.", ka: "გაპარსე `'[{\"name\":\"Nino\"},{\"name\":\"Saba\"}]'` და თითოეული სახელი დაბეჭდე." },
          solution: { lang: "js", src: `const list = JSON.parse('[{"name":"Nino"},{"name":"Saba"}]');
list.forEach(p => console.log(p.name));` }
        },
        {
          task: { en: "Make a deep copy of a nested object using JSON, then show that changing the copy doesn't change the original.", ka: "JSON-ით ჩადგმული ობიექტის სრული ასლი შექმენი და აჩვენე, რომ ასლის შეცვლა ორიგინალს არ ცვლის." },
          solution: { lang: "js", src: `const original = { name: "A", address: { city: "Tbilisi" } };
const copy = JSON.parse(JSON.stringify(original));
copy.address.city = "Batumi";
console.log(original.address.city); // "Tbilisi"` },
          note: { en: "Works for plain data. Modern alternative: `structuredClone(original)`.", ka: "ჩვეულებრივი მონაცემებისთვის მუშაობს. თანამედროვე ალტერნატივა: `structuredClone(original)`." }
        }
      ],
      tips: [
        { t: "do", en: "Wrap `JSON.parse` in try/catch when the text might be broken.", ka: "`JSON.parse` try/catch-ში ჩასვი, როცა ტექსტი შეიძლება დაზიანებული იყოს." },
        { t: "dont", en: "Single quotes or trailing commas are invalid JSON: `{'a': 1,}` fails.", ka: "ერთმაგი ბრჭყალები ან ბოლო მძიმე JSON-ში დაუშვებელია: `{'a': 1,}` შეცდომას იძლევა." },
        { t: "note", en: "JSON is used by every API, in both JS and C# (System.Text.Json).", ka: "JSON-ს ყველა API იყენებს, JS-შიც და C#-შიც (System.Text.Json)." }
      ],
      quiz: [
        { q: { en: "Which turns an object into a JSON string?", ka: "რომელი აქცევს ობიექტს JSON სტრინგად?" }, a: ["JSON.parse", "JSON.stringify", "JSON.toString"], c: 1, why: { en: "stringify = to string.", ka: "stringify = სტრინგად." } },
        { q: { en: "What type does `JSON.parse('{\"a\":1}')` return?", ka: "რა ტიპს აბრუნებს `JSON.parse('{\"a\":1}')`?" }, a: ["string", "object", "number"], c: 1, why: { en: "parse creates an object.", ka: "parse ობიექტს ქმნის." } },
        { q: { en: "In JSON, keys must be in…", ka: "JSON-ში key-ები უნდა იყოს…" }, a: [{ en: "double quotes", ka: "ორმაგ ბრჭყალებში" }, { en: "single quotes", ka: "ერთმაგ ბრჭყალებში" }, { en: "no quotes", ka: "ბრჭყალების გარეშე" }], c: 0, why: { en: "JSON is stricter than JS.", ka: "JSON JS-ზე მკაცრია." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_json.asp" }]
    },

    /* ---------------------------------------------------- 30 */
    {
      id: "fetch",
      title: { en: "Fetch API: GET, POST, DELETE", ka: "Fetch API: GET, POST, DELETE" },
      from: { en: "Lecture 37", ka: "ლექცია 37" },
      keywords: "fetch api request get post put delete then promise response json headers body",
      theory: {
        en: [
          "`fetch()` connects to a server (sends an **API request**). The HTTP methods say what we want:\n- `GET`: get data\n- `POST`: add new data\n- `PUT`: update existing data\n- `DELETE`: delete data",
          "`fetch(url)` returns a **Promise**: a \"promise\" that the answer will come later. We handle it with `.then()`. `response.json()` also returns a Promise and turns the JSON text into an object, so we need a second `.then()`. `.catch()` catches errors (no internet, server down).",
          "For POST we pass an options object: `method: \"POST\"`, `headers` (we send JSON: `\"Content-Type\": \"application/json\"`) and `body: JSON.stringify(data)`.",
          "In class we used the public test API **jsonplaceholder.typicode.com** and the Step restaurant API (`restaurant.stepprojects.ge`) for a basket: add with POST, remove with DELETE."
        ],
        ka: [
          "`fetch()` სერვერთან კავშირისთვის გამოიყენება (**API request**-ს აგზავნის). HTTP მეთოდები ამბობს, რა გვინდა:\n- `GET`: მონაცემების წამოღება\n- `POST`: ახალი მონაცემის დამატება\n- `PUT`: არსებულის განახლება\n- `DELETE`: წაშლა",
          "`fetch(url)` **Promise**-ს აბრუნებს: „დაპირებას“, რომ პასუხი მოგვიანებით მოვა. მას `.then()`-ით ვამუშავებთ. `response.json()`-იც Promise-ს აბრუნებს და JSON ტექსტს ობიექტად აქცევს, ამიტომ მეორე `.then()` გვჭირდება. `.catch()` შეცდომებს იჭერს (ინტერნეტი არ არის, სერვერი დაეცა).",
          "POST-ისთვის პარამეტრების ობიექტს ვაწვდით: `method: \"POST\"`, `headers` (JSON-ს ვაგზავნით: `\"Content-Type\": \"application/json\"`) და `body: JSON.stringify(data)`.",
          "კლასში ვიყენებდით სატესტო API-ს **jsonplaceholder.typicode.com** და Step-ის რესტორნის API-ს (`restaurant.stepprojects.ge`) კალათისთვის: POST-ით დამატება, DELETE-ით წაშლა."
        ]
      },
      code: {
        lang: "js",
        src: `const API_URL = "https://jsonplaceholder.typicode.com/posts";

// GET: load posts and show them
fetch(API_URL)
  .then(response => response.json())
  .then(posts => {
    posts.slice(0, 5).forEach(post => {
      document.body.innerHTML += \`<div><h3>\${post.title}</h3><p>\${post.body}</p></div>\`;
    });
  })
  .catch(error => console.log("Error:", error));

// POST: add a product to the basket
function addToCart(id, price) {
  const order = { quantity: 1, price: price, productId: id };

  fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
    method: "POST",
    headers: { "Accept": "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(order)
  })
    .then(response => response.text())
    .then(data => alert("Product added to basket!"))
    .catch(e => console.log("Error:", e));
}

// DELETE
function deleteProduct(productId) {
  fetch(\`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/\${productId}\`, { method: "DELETE" })
    .then(response => response.text())
    .then(info => console.log("deleted", info));
}`
      },
      explain: [
        { l: "4-5", en: "A GET request (the default); convert the response from JSON.", ka: "GET მოთხოვნა (ნაგულისხმევი); პასუხს JSON-იდან გარდავქმნით." },
        { l: "6-10", en: "We get an array of post objects and build HTML for the first five.", ka: "ვიღებთ პოსტის ობიექტების მასივს და პირველი ხუთისთვის HTML-ს ვაწყობთ." },
        { l: "11", en: "Any network error lands in catch.", ka: "ქსელის ნებისმიერი შეცდომა catch-ში ხვდება." },
        { l: "15-21", en: "POST: method, headers saying we send JSON, and the body as a JSON string.", ka: "POST: მეთოდი, headers, რომ JSON-ს ვაგზავნით, და body JSON სტრინგად." },
        { l: "22-24", en: "This API answers with plain text, so we use `.text()` instead of `.json()`.", ka: "ეს API ჩვეულებრივი ტექსტით პასუხობს, ამიტომ `.json()`-ის ნაცვლად `.text()`-ს ვიყენებთ." },
        { l: "29", en: "DELETE: the product ID is part of the URL.", ka: "DELETE: პროდუქტის ID URL-ის ნაწილია." }
      ],
      practice: [
        {
          task: { en: "Fetch `https://jsonplaceholder.typicode.com/users` and print every user's name.", ka: "წამოიღე `https://jsonplaceholder.typicode.com/users` და ყველა მომხმარებლის სახელი დაბეჭდე." },
          solution: { lang: "js", src: `fetch("https://jsonplaceholder.typicode.com/users")
  .then(r => r.json())
  .then(users => users.forEach(u => console.log(u.name)));` }
        },
        {
          task: { en: "Send a POST to `https://jsonplaceholder.typicode.com/posts` with `{ title, body, userId: 1 }` and print the answer.", ka: "გააგზავნე POST `https://jsonplaceholder.typicode.com/posts`-ზე `{ title, body, userId: 1 }`-ით და პასუხი დაბეჭდე." },
          solution: { lang: "js", src: `fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Hi", body: "My first post", userId: 1 })
})
  .then(r => r.json())
  .then(data => console.log(data)); // includes a new id` }
        },
        {
          task: { en: "Load users and render them as cards in `#users`; show \"Loading…\" while waiting and an error message if it fails.", ka: "ჩატვირთე მომხმარებლები და `#users`-ში ბარათებად აჩვენე; ლოდინისას აჩვენე „Loading…“, შეცდომისას — შეტყობინება." },
          solution: { lang: "js", src: `const box = document.querySelector("#users");
box.textContent = "Loading…";

fetch("https://jsonplaceholder.typicode.com/users")
  .then(r => {
    if (!r.ok) throw new Error("Server error " + r.status);
    return r.json();
  })
  .then(users => {
    box.innerHTML = users.map(u => \`
      <div class="card"><h3>\${u.name}</h3><p>\${u.email}</p></div>\`).join("");
  })
  .catch(err => { box.textContent = "Could not load users."; console.error(err); });` },
          note: { en: "fetch only rejects on network errors; a 404/500 still \"succeeds\", so check `r.ok`.", ka: "fetch მხოლოდ ქსელის შეცდომაზე იშლება; 404/500 მაინც „წარმატებულია“, ამიტომ `r.ok` შეამოწმე." }
        }
      ],
      tips: [
        { t: "do", en: "Check the Network tab in DevTools to see each request, its status and the response.", ka: "DevTools-ის Network ჩანართში ნახე თითოეული მოთხოვნა, მისი სტატუსი და პასუხი." },
        { t: "dont", en: "Forgetting `JSON.stringify` on the body sends `[object Object]`.", ka: "body-ზე `JSON.stringify`-ის დავიწყება `[object Object]`-ს აგზავნის." },
        { t: "note", en: "Code after `fetch(...)` runs before the answer arrives. Use the data only inside `.then` (or after `await`).", ka: "`fetch(...)`-ის შემდეგ კოდი პასუხის მოსვლამდე ეშვება. მონაცემები მხოლოდ `.then`-ში (ან `await`-ის შემდეგ) გამოიყენე." }
      ],
      quiz: [
        { q: { en: "Which HTTP method adds new data?", ka: "რომელი HTTP მეთოდი ამატებს ახალ მონაცემს?" }, a: ["GET", "POST", "DELETE", "PUT"], c: 1, why: { en: "POST creates; PUT updates.", ka: "POST ქმნის; PUT ანახლებს." } },
        { q: { en: "What does `fetch()` return?", ka: "რას აბრუნებს `fetch()`?" }, a: [{ en: "A Promise", ka: "Promise-ს" }, { en: "The data directly", ka: "პირდაპირ მონაცემებს" }, { en: "A string", ka: "სტრინგს" }], c: 0, why: { en: "The answer comes later, so we get a promise.", ka: "პასუხი მოგვიანებით მოდის, ამიტომ დაპირებას ვიღებთ." } },
        { q: { en: "Why `\"Content-Type\": \"application/json\"` in a POST?", ka: "რატომ `\"Content-Type\": \"application/json\"` POST-ში?" }, a: [{ en: "To tell the server the body is JSON", ka: "სერვერს ვეუბნებით, რომ body JSON-ია" }, { en: "To receive JSON", ka: "JSON-ის მისაღებად" }, { en: "It's decoration", ka: "დეკორაციაა" }], c: 0, why: { en: "Content-Type describes what we send.", ka: "Content-Type აღწერს, რას ვაგზავნით." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" }, { t: "JSONPlaceholder", u: "https://jsonplaceholder.typicode.com/" }]
    },

    /* ---------------------------------------------------- 31 */
    {
      id: "async-await",
      title: { en: "async / await and try / catch", ka: "async / await და try / catch" },
      from: { en: "Lecture 39", ka: "ლექცია 39" },
      keywords: "async await promise try catch finally error handling",
      theory: {
        en: [
          "`async/await` is a nicer way to write code with Promises. It does the same as `.then()`, but reads top to bottom like normal code.",
          "Mark the function with `async`. Inside it, `await` waits for a Promise and gives you its result: `const response = await fetch(url); const data = await response.json();`.",
          "With async code, errors are handled with `try / catch`, which is essential in async functions: the `try` block holds the code that should succeed; if anything fails (no internet, the API is down), JS jumps to `catch(error)`. An optional `finally` runs in both cases (e.g. hide a loading spinner).",
          "`await` only works inside an `async` function (or at the top level of a module)."
        ],
        ka: [
          "`async/await` Promise-ებთან სამუშაო კოდის უფრო ლამაზი ჩაწერაა. ის იგივეს აკეთებს, რასაც `.then()`, მაგრამ ზემოდან ქვემოთ ჩვეულებრივი კოდივით იკითხება.",
          "ფუნქციას `async` მიუწერე. მის შიგნით `await` Promise-ს ელოდება და მის შედეგს გაძლევს: `const response = await fetch(url); const data = await response.json();`.",
          "ასინქრონულ კოდში შეცდომებს `try / catch`-ით ვამუშავებთ, რაც async ფუნქციებში აუცილებელია: `try` ბლოკში წერია კოდი, რომელიც უნდა შესრულდეს; თუ რამე ჩავარდა (ინტერნეტი არ არის, API დაეცა), JS `catch(error)`-ზე გადადის. არჩევითი `finally` ორივე შემთხვევაში სრულდება (მაგ. loading-ის დასამალად).",
          "`await` მხოლოდ `async` ფუნქციის შიგნით მუშაობს (ან მოდულის ზედა დონეზე)."
        ]
      },
      code: {
        lang: "js",
        src: `const API_URL = "https://hotelbooking.stepprojects.ge/api/Rooms/GetAll";
const favContainer = document.querySelector("#rooms");

async function getFavRooms(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();

    const firstSixRooms = data.slice(0, 6);
    firstSixRooms.forEach(room => {
      favContainer.innerHTML += \`
        <div class="room">
          <img src="\${room.images[0].source}" alt="\${room.name}">
          <p>\${room.name}</p>
          <div>\${room.pricePerNight} a night</div>
        </div>\`;
    });
  } catch (error) {
    console.error(error);
    favContainer.textContent = "Could not load rooms.";
  } finally {
    console.log("request finished");
  }
}

getFavRooms(API_URL);`
      },
      explain: [
        { l: "4", en: "`async` makes the function able to use `await`.", ka: "`async` ფუნქციას `await`-ის გამოყენების საშუალებას აძლევს." },
        { l: "6-7", en: "Wait for the response, then wait for the JSON. Same as two `.then()`.", ka: "ველოდებით პასუხს, შემდეგ JSON-ს. იგივეა, რაც ორი `.then()`." },
        { l: "9-17", en: "Take the first six rooms and build a card for each.", ka: "პირველ ექვს ოთახს ვიღებთ და თითოეულისთვის ბარათს ვაწყობთ." },
        { l: "18-20", en: "If anything above fails, we show a friendly message.", ka: "თუ ზემოთ რამე ჩავარდა, მეგობრულ შეტყობინებას ვაჩვენებთ." },
        { l: "21-22", en: "`finally` runs whether it worked or not.", ka: "`finally` სრულდება, იმუშავა თუ არა." }
      ],
      practice: [
        {
          task: { en: "Rewrite with async/await: `fetch(url).then(r => r.json()).then(d => console.log(d));`", ka: "async/await-ით გადაწერე: `fetch(url).then(r => r.json()).then(d => console.log(d));`" },
          solution: { lang: "js", src: `async function load() {
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);
}
load();` }
        },
        {
          task: { en: "Add try/catch so that a failed request prints \"Network error\".", ka: "დაამატე try/catch ისე, რომ წარუმატებელმა მოთხოვნამ „Network error“ დაბეჭდოს." },
          solution: { lang: "js", src: `async function load() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.log("Network error");
  }
}` }
        },
        {
          task: { en: "Write `async function getUser(id)` that returns the user object from jsonplaceholder, throws an Error if `res.ok` is false, and use it with await to print the user's email.", ka: "დაწერე `async function getUser(id)`, რომელიც jsonplaceholder-იდან მომხმარებლის ობიექტს აბრუნებს, Error-ს აგდებს, თუ `res.ok` false-ია, და await-ით გამოიყენე მომხმარებლის email-ის დასაბეჭდად." },
          solution: { lang: "js", src: `async function getUser(id) {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
  if (!res.ok) throw new Error("User not found: " + res.status);
  return res.json();
}

async function main() {
  try {
    const user = await getUser(3);
    console.log(user.email);
  } catch (e) {
    console.error(e.message);
  }
}
main();` },
          note: { en: "An async function always returns a Promise, so the caller also uses await (or .then).", ka: "async ფუნქცია ყოველთვის Promise-ს აბრუნებს, ამიტომ გამომძახებელიც await-ს (ან .then-ს) იყენებს." }
        }
      ],
      tips: [
        { t: "do", en: "Always wrap awaits that touch the network in try/catch.", ka: "ქსელთან დაკავშირებული await-ები ყოველთვის try/catch-ში ჩასვი." },
        { t: "dont", en: "Forgetting `await`: you get a Promise object instead of data (`data.slice is not a function`).", ka: "`await`-ის დავიწყება: მონაცემის ნაცვლად Promise ობიექტს მიიღებ (`data.slice is not a function`)." },
        { t: "note", en: "`await` pauses only this function; the rest of the page keeps working.", ka: "`await` მხოლოდ ამ ფუნქციას აჩერებს; გვერდის დანარჩენი ნაწილი მუშაობას აგრძელებს." }
      ],
      quiz: [
        { q: { en: "Where can `await` be used?", ka: "სად შეიძლება `await`-ის გამოყენება?" }, a: [{ en: "Inside an async function", ka: "async ფუნქციის შიგნით" }, { en: "Anywhere", ka: "ყველგან" }, { en: "Only in loops", ka: "მხოლოდ ციკლებში" }], c: 0, why: { en: "(Also at the top level of ES modules.)", ka: "(ასევე ES მოდულის ზედა დონეზე.)" } },
        { q: { en: "When does `catch` run?", ka: "როდის სრულდება `catch`?" }, a: [{ en: "When something in try throws an error", ka: "როცა try-ში რაიმე შეცდომას აგდებს" }, { en: "Always", ka: "ყოველთვის" }, { en: "Never", ka: "არასდროს" }], c: 0, why: { en: "finally is the one that always runs.", ka: "ყოველთვის finally სრულდება." } },
        { q: { en: "`async/await` vs `.then()`:", ka: "`async/await` და `.then()`:" }, a: [{ en: "Same result, easier to read", ka: "იგივე შედეგი, უფრო ადვილად იკითხება" }, { en: "await is faster", ka: "await უფრო სწრაფია" }, { en: ".then is deprecated", ka: ".then მოძველებულია" }], c: 0, why: { en: "Both work with Promises.", ka: "ორივე Promise-ებთან მუშაობს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_async.asp" }]
    },

    /* ---------------------------------------------------- 32 */
    {
      id: "storage",
      title: { en: "localStorage and sessionStorage", ka: "localStorage და sessionStorage" },
      from: { en: "Lecture 38", ka: "ლექცია 38" },
      keywords: "localStorage sessionStorage setItem getItem removeItem clear JSON storage browser",
      theory: {
        en: [
          "The browser has two simple places to save data:\n- `sessionStorage`: data lives until the **tab is closed**\n- `localStorage`: data stays **permanently** (until the user clears the browser cache)",
          "Both have the same methods:\n- `setItem(\"key\", \"value\")`: save\n- `getItem(\"key\")`: read (returns `null` if missing)\n- `removeItem(\"key\")`: delete one item; `clear()`: delete everything",
          "Storage keeps **only strings**. To save an object or array, convert it with `JSON.stringify`, and read it back with `JSON.parse`.",
          "Use it for small things: theme, language, a cart, \"remember me\". Never store passwords or secret tokens: any script on the page can read it."
        ],
        ka: [
          "ბრაუზერს მონაცემების შენახვის ორი მარტივი ადგილი აქვს:\n- `sessionStorage`: მონაცემი **ტაბის დახურვამდე** ინახება\n- `localStorage`: მონაცემი **მუდმივად** რჩება (სანამ მომხმარებელი ბრაუზერის cache-ს არ წაშლის)",
          "ორივეს ერთნაირი მეთოდები აქვს:\n- `setItem(\"key\", \"value\")`: შენახვა\n- `getItem(\"key\")`: წამოღება (თუ არ არის, აბრუნებს `null`-ს)\n- `removeItem(\"key\")`: ერთის წაშლა; `clear()`: ყველაფრის წაშლა",
          "საცავი **მხოლოდ სტრინგებს** ინახავს. ობიექტის ან მასივის შესანახად `JSON.stringify`-ით გარდაქმენი, წასაკითხად კი `JSON.parse` გამოიყენე.",
          "პატარა რამეებისთვის გამოიყენე: თემა, ენა, კალათა, „დამიმახსოვრე“. პაროლები ან საიდუმლო ტოკენები არასდროს შეინახო: გვერდზე ნებისმიერ სკრიპტს მათი წაკითხვა შეუძლია."
        ]
      },
      code: {
        lang: "js",
        src: `// sessionStorage: until the tab is closed
sessionStorage.setItem("leqtori", "andro");
let leqtori = sessionStorage.getItem("leqtori");
sessionStorage.removeItem("leqtori");

// localStorage: stays after closing the browser
localStorage.setItem("user", "andro");
let user = localStorage.getItem("user");

// objects need JSON
const cart = [{ id: 1, name: "Pizza", qty: 2 }];
localStorage.setItem("cart", JSON.stringify(cart));

const saved = JSON.parse(localStorage.getItem("cart")) || [];
console.log(saved[0].name); // "Pizza"`
      },
      explain: [
        { l: "2-4", en: "Save, read and delete one value in sessionStorage.", ka: "sessionStorage-ში ერთი მნიშვნელობის შენახვა, წაკითხვა და წაშლა." },
        { l: "7-8", en: "The same with localStorage, but it survives a restart.", ka: "იგივე localStorage-ით, მაგრამ გადატვირთვის შემდეგაც რჩება." },
        { l: "11-12", en: "An array must be turned into text before saving.", ka: "მასივი შენახვამდე ტექსტად უნდა გადაიქცეს." },
        { l: "14", en: "Parse it back; `|| []` gives an empty cart if nothing was saved yet.", ka: "უკან გარდავქმნით; `|| []` ცარიელ კალათას იძლევა, თუ ჯერ არაფერია შენახული." }
      ],
      practice: [
        {
          task: { en: "Save the user's name in localStorage and greet them on the next visit.", ka: "შეინახე მომხმარებლის სახელი localStorage-ში და შემდეგ ვიზიტზე მიესალმე." },
          solution: { lang: "js", src: `let name = localStorage.getItem("name");
if (!name) {
  name = prompt("Your name?");
  localStorage.setItem("name", name);
}
alert("Welcome back, " + name);` }
        },
        {
          task: { en: "Count how many times the page was opened (survives reloads).", ka: "დათვალე, რამდენჯერ გაიხსნა გვერდი (გადატვირთვის შემდეგაც)." },
          solution: { lang: "js", src: `const visits = Number(localStorage.getItem("visits") || 0) + 1;
localStorage.setItem("visits", visits);
console.log("Visits:", visits);` }
        },
        {
          task: { en: "Make the to-do list from the DOM lesson persistent: save the tasks array on every change and render it on load.", ka: "DOM-ის გაკვეთილის to-do სია მუდმივი გახადე: ყოველ ცვლილებაზე დავალებების მასივი შეინახე და ჩატვირთვისას გამოიტანე." },
          solution: { lang: "js", src: `let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function render() {
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = t;
    li.addEventListener("click", () => { tasks.splice(i, 1); save(); render(); });
    list.append(li);
  });
}
addBtn.addEventListener("click", () => {
  tasks.push(input.value.trim());
  save(); render();
  input.value = "";
});
render();` }
        }
      ],
      tips: [
        { t: "do", en: "Give keys clear names with a prefix: `shop.cart`, `shop.theme`.", ka: "key-ებს მკაფიო სახელები და პრეფიქსი მიეცი: `shop.cart`, `shop.theme`." },
        { t: "dont", en: "`localStorage.setItem(\"cart\", cart)` with an array saves \"[object Object]\". Use JSON.stringify.", ka: "`localStorage.setItem(\"cart\", cart)` მასივით „[object Object]“-ს ინახავს. JSON.stringify გამოიყენე." },
        { t: "note", en: "See and edit stored data in DevTools → Application → Local Storage.", ka: "შენახული მონაცემები DevTools → Application → Local Storage-ში ნახე და შეცვალე." }
      ],
      quiz: [
        { q: { en: "Which storage is cleared when the tab is closed?", ka: "რომელი საცავი სუფთავდება ტაბის დახურვისას?" }, a: ["localStorage", "sessionStorage"], c: 1, why: { en: "session = this browsing session.", ka: "session = ეს სესია." } },
        { q: { en: "What can storage hold directly?", ka: "რა შეიძლება საცავმა პირდაპირ შეინახოს?" }, a: [{ en: "Only strings", ka: "მხოლოდ სტრინგები" }, { en: "Any object", ka: "ნებისმიერი ობიექტი" }, { en: "Only numbers", ka: "მხოლოდ რიცხვები" }], c: 0, why: { en: "Use JSON for objects.", ka: "ობიექტებისთვის JSON გამოიყენე." } },
        { q: { en: "What does `getItem` return for a missing key?", ka: "რას აბრუნებს `getItem` არარსებული key-სთვის?" }, a: ["undefined", "null", "\"\""], c: 1, why: { en: "null.", ka: "null." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" }, { t: "W3Schools", u: "https://www.w3schools.com/jsref/prop_win_localstorage.asp" }]
    },

    /* ---------------------------------------------------- 33 */
    {
      id: "theme-language",
      title: { en: "Project: theme and language switcher", ka: "პროექტი: თემისა და ენის გადამრთველი" },
      from: { en: "Lecture 38", ka: "ლექცია 38" },
      keywords: "dark mode theme switcher language switcher data-theme data-language translations localStorage multi-language",
      theory: {
        en: [
          "This project combines everything: DOM, events, objects and localStorage. It's exactly how this website works.",
          "**Theme switcher (dark/light)**: in CSS, `:root` holds the default (light) variables, and `[data-theme=\"dark\"]` overrides them. JS only changes the `data-theme` attribute on `<html>` and saves the choice in localStorage. On load, it reads the saved theme and applies it.",
          "**Language switcher**: create a `translations` object with one object per language (`en`, `ka`), each with the same keys. In HTML, mark elements with `data-language=\"key\"`. A function `applyLanguage(lang)` finds all marked elements and sets their text from the translations, then saves the language."
        ],
        ka: [
          "ეს პროექტი ყველაფერს აერთიანებს: DOM-ს, მოვლენებს, ობიექტებს და localStorage-ს. სწორედ ასე მუშაობს ეს საიტიც.",
          "**თემის გადამრთველი (dark/light)**: CSS-ში `:root` ნაგულისხმევ (light) ცვლადებს ინახავს, `[data-theme=\"dark\"]` კი მათ გადაფარავს. JS მხოლოდ `<html>`-ის `data-theme` ატრიბუტს ცვლის და არჩევანს localStorage-ში ინახავს. ჩატვირთვისას შენახულ თემას კითხულობს და იყენებს.",
          "**ენის გადამრთველი**: შექმენი `translations` ობიექტი, თითო ობიექტით თითო ენისთვის (`en`, `ka`), ერთნაირი key-ებით. HTML-ში ელემენტებს მიუწერე `data-language=\"key\"`. ფუნქცია `applyLanguage(lang)` პოულობს ყველა მონიშნულ ელემენტს, თარგმანიდან ტექსტს უსვამს და ენას ინახავს."
        ]
      },
      code: {
        lang: "js",
        src: `/* CSS
:root { --bg: white; --text: black; }
[data-theme="dark"] { --bg: #121212; --text: #f5f5f5; }
body { background: var(--bg); color: var(--text); }

HTML
<button id="themeBtn">Theme</button>
<button data-lang="ka">KA</button> <button data-lang="en">EN</button>
<h1 data-language="title"></h1>
<p data-language="description"></p>
*/

// ---- theme ----
const html = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) html.setAttribute("data-theme", savedTheme);

document.querySelector("#themeBtn").addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

// ---- language ----
const translations = {
  en: { title: "Welcome", description: "This is a description" },
  ka: { title: "გამარჯობა", description: "ეს არის აღწერა" }
};

function applyLanguage(lang) {
  document.querySelectorAll("[data-language]").forEach(el => {
    const key = el.getAttribute("data-language");
    el.textContent = translations[lang][key];
  });
  localStorage.setItem("language", lang);
}

document.querySelectorAll("[data-lang]").forEach(btn =>
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang))
);

applyLanguage(localStorage.getItem("language") || "en");`
      },
      explain: [
        { l: "2-4", en: "Two sets of CSS variables; the page reads whichever is active.", ka: "CSS ცვლადების ორი ნაკრები; გვერდი იმას კითხულობს, რომელიც აქტიურია." },
        { l: "14-16", en: "On load: apply the saved theme if there is one.", ka: "ჩატვირთვისას: შენახული თემა გამოვიყენოთ, თუ არსებობს." },
        { l: "18-23", en: "On click: flip dark/light, set the attribute, save it.", ka: "დაჭერისას: dark/light გადავრთოთ, ატრიბუტი დავაყენოთ და შევინახოთ." },
        { l: "26-29", en: "The translations object: same keys in both languages.", ka: "თარგმანების ობიექტი: ორივე ენაში ერთნაირი key-ები." },
        { l: "31-37", en: "Fill every `[data-language]` element from the right language, then remember it.", ka: "ყველა `[data-language]` ელემენტს სწორი ენიდან ვავსებთ და ენას ვიმახსოვრებთ." },
        { l: "43", en: "On load: the saved language, or English by default.", ka: "ჩატვირთვისას: შენახული ენა, ან ნაგულისხმევად ინგლისური." }
      ],
      practice: [
        {
          task: { en: "Add a third key `button` (\"Press me\" / \"დამაჭირე\") to translations and use it on a button.", ka: "თარგმანებს დაამატე მესამე key `button` („Press me“ / „დამაჭირე“) და ღილაკზე გამოიყენე." },
          solution: { lang: "js", src: `// translations.en.button = "Press me";
// translations.ka.button = "დამაჭირე";
// <button data-language="button"></button>` }
        },
        {
          task: { en: "If there is no saved theme, use the system preference (`prefers-color-scheme`).", ka: "თუ შენახული თემა არ არის, სისტემის პარამეტრი გამოიყენე (`prefers-color-scheme`)." },
          solution: { lang: "js", src: `const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const theme = localStorage.getItem("theme") || (prefersDark ? "dark" : "light");
html.setAttribute("data-theme", theme);` }
        },
        {
          task: { en: "Highlight the active language button with a class `active`, and set `<html lang>` to the chosen language.", ka: "აქტიური ენის ღილაკი `active` კლასით გამოყავი და `<html lang>` არჩეულ ენაზე დააყენე." },
          solution: { lang: "js", src: `function applyLanguage(lang) {
  document.querySelectorAll("[data-language]").forEach(el => {
    el.textContent = translations[lang][el.dataset.language];
  });
  document.querySelectorAll("[data-lang]").forEach(b =>
    b.classList.toggle("active", b.dataset.lang === lang)
  );
  document.documentElement.lang = lang;
  localStorage.setItem("language", lang);
}` },
          note: { en: "`classList.toggle(name, condition)` adds the class when the condition is true and removes it otherwise.", ka: "`classList.toggle(name, condition)` კლასს ამატებს, როცა პირობა true-ა, თორემ შლის." }
        }
      ],
      tips: [
        { t: "do", en: "Apply the saved theme as early as possible (in the head) to avoid a white flash.", ka: "შენახული თემა რაც შეიძლება ადრე (head-ში) გამოიყენე, რომ თეთრი „ციმციმი“ არ გამოჩნდეს." },
        { t: "dont", en: "Hard-coding text in HTML that should be translated: it won't switch.", ka: "სათარგმნი ტექსტის HTML-ში პირდაპირ ჩაწერა: არ გადაირთვება." },
        { t: "note", en: "`el.dataset.language` is a shortcut for `el.getAttribute(\"data-language\")`.", ka: "`el.dataset.language` არის `el.getAttribute(\"data-language\")`-ის მოკლე ფორმა." }
      ],
      quiz: [
        { q: { en: "Where is the dark theme's look defined?", ka: "სად არის განსაზღვრული მუქი თემის იერსახე?" }, a: [{ en: "In CSS, under `[data-theme=\"dark\"]`", ka: "CSS-ში, `[data-theme=\"dark\"]`-ის ქვეშ" }, { en: "In JS", ka: "JS-ში" }, { en: "In localStorage", ka: "localStorage-ში" }], c: 0, why: { en: "JS only switches the attribute.", ka: "JS მხოლოდ ატრიბუტს ცვლის." } },
        { q: { en: "Why save the choice in localStorage?", ka: "რატომ ვინახავთ არჩევანს localStorage-ში?" }, a: [{ en: "So it's remembered after reload", ka: "რომ გადატვირთვის შემდეგ დამახსოვრებული იყოს" }, { en: "It's required by CSS", ka: "CSS-ს ეს სჭირდება" }], c: 0, why: { en: "Otherwise every visit starts from the default.", ka: "თორემ ყოველი ვიზიტი ნაგულისხმევით დაიწყება." } },
        { q: { en: "In the translations object, what must match between languages?", ka: "თარგმანების ობიექტში რა უნდა ემთხვეოდეს ენებს შორის?" }, a: [{ en: "The keys", ka: "key-ები" }, { en: "The values", ka: "მნიშვნელობები" }, { en: "The length of the text", ka: "ტექსტის სიგრძე" }], c: 0, why: { en: "HTML refers to keys; values are the translations.", ka: "HTML key-ებს მიმართავს; მნიშვნელობები თარგმანებია." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*" }]
    },

    /* ---------------------------------------------------- 34 */
    {
      id: "filereader",
      title: { en: "FileReader: image preview", ka: "FileReader: სურათის პრევიუ" },
      from: { en: "Lecture 39", ka: "ლექცია 39" },
      keywords: "FileReader input file files readAsDataURL onload preview upload image",
      theory: {
        en: [
          "`FileReader` reads a file that the user picked, **inside the browser**. We use it mostly for an **image preview** before uploading it to the server.",
          "Steps:\n- an `<input type=\"file\">` gives us the chosen file: `input.files[0]`\n- create `new FileReader()`\n- set `reader.onload`: it runs when reading is finished, and `event.target.result` holds the data\n- start reading: `reader.readAsDataURL(file)`. A data URL is the image as text, which can go straight into `img.src`",
          "Reading is asynchronous: the result is available only inside `onload`."
        ],
        ka: [
          "`FileReader` მომხმარებლის მიერ არჩეულ ფაილს **ბრაუზერში** კითხულობს. ძირითადად **სურათის პრევიუსთვის** ვიყენებთ, სერვერზე ატვირთვამდე.",
          "ნაბიჯები:\n- `<input type=\"file\">` არჩეულ ფაილს გვაძლევს: `input.files[0]`\n- შექმენი `new FileReader()`\n- დააყენე `reader.onload`: ეშვება, როცა წაკითხვა დასრულდება, და `event.target.result` მონაცემებს ინახავს\n- წაკითხვის დაწყება: `reader.readAsDataURL(file)`. data URL სურათია ტექსტის სახით, რომელიც პირდაპირ `img.src`-ში ჩაჯდება",
          "წაკითხვა ასინქრონულია: შედეგი მხოლოდ `onload`-ის შიგნითაა ხელმისაწვდომი."
        ]
      },
      code: {
        lang: "js",
        src: `// <input type="file" id="imginput" accept="image/*">
// <img id="preview" alt="Preview">

const imgInput = document.getElementById("imginput");
const preview = document.getElementById("preview");

imgInput.addEventListener("change", () => {
  const file = imgInput.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (event) {
    preview.src = event.target.result;
  };

  reader.readAsDataURL(file);
});`
      },
      explain: [
        { l: "1", en: "`accept=\"image/*\"` lets the user choose only images.", ka: "`accept=\"image/*\"` მომხმარებელს მხოლოდ სურათების არჩევის საშუალებას აძლევს." },
        { l: "7-9", en: "When a file is chosen, take the first one; stop if the user cancelled.", ka: "ფაილის არჩევისას პირველს ვიღებთ; თუ მომხმარებელმა გააუქმა, ვჩერდებით." },
        { l: "11", en: "A new reader object.", ka: "ახალი reader ობიექტი." },
        { l: "13-15", en: "When reading finishes, the data URL goes into the image.", ka: "წაკითხვის დასრულებისას data URL სურათში ჩაისმება." },
        { l: "17", en: "Start reading the file as a data URL.", ka: "ფაილის data URL-ად წაკითხვის დაწყება." }
      ],
      practice: [
        {
          task: { en: "Show the chosen file's name and size (in KB) below the input.", ka: "input-ის ქვეშ აჩვენე არჩეული ფაილის სახელი და ზომა (KB-ში)." },
          solution: { lang: "js", src: `imgInput.addEventListener("change", () => {
  const f = imgInput.files[0];
  if (f) info.textContent = \`\${f.name} (\${Math.round(f.size / 1024)} KB)\`;
});` }
        },
        {
          task: { en: "Refuse files bigger than 2 MB with a message.", ka: "2 MB-ზე დიდ ფაილებზე უარი თქვი შეტყობინებით." },
          solution: { lang: "js", src: `if (file.size > 2 * 1024 * 1024) {
  alert("Max 2 MB");
  imgInput.value = "";
  return;
}` }
        },
        {
          task: { en: "Allow choosing several images (`multiple`) and show a preview for each in a gallery.", ka: "დაუშვი რამდენიმე სურათის არჩევა (`multiple`) და გალერეაში თითოეულის პრევიუ აჩვენე." },
          solution: { lang: "js", src: `// <input type="file" id="many" accept="image/*" multiple> <div id="gallery"></div>
document.querySelector("#many").addEventListener("change", (e) => {
  const gallery = document.querySelector("#gallery");
  gallery.innerHTML = "";
  [...e.target.files].forEach(file => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = document.createElement("img");
      img.src = ev.target.result;
      img.width = 120;
      gallery.append(img);
    };
    reader.readAsDataURL(file);
  });
});` }
        }
      ],
      tips: [
        { t: "do", en: "Use `accept` on the input to filter file types.", ka: "ფაილის ტიპების გასაფილტრად input-ზე `accept` გამოიყენე." },
        { t: "dont", en: "Don't save big data URLs in localStorage: it has a small limit (about 5 MB).", ka: "დიდ data URL-ებს localStorage-ში ნუ შეინახავ: მცირე ლიმიტი აქვს (დაახლოებით 5 MB)." },
        { t: "note", en: "`URL.createObjectURL(file)` is a faster alternative for previews.", ka: "`URL.createObjectURL(file)` პრევიუსთვის უფრო სწრაფი ალტერნატივაა." }
      ],
      quiz: [
        { q: { en: "How do you get the chosen file from an input?", ka: "როგორ ავიღოთ input-იდან არჩეული ფაილი?" }, a: ["input.value", "input.files[0]", "input.file"], c: 1, why: { en: "`files` is a list of chosen files.", ka: "`files` არჩეული ფაილების სიაა." } },
        { q: { en: "Which method turns an image into something `img.src` accepts?", ka: "რომელი მეთოდი აქცევს სურათს ისეთ რამედ, რასაც `img.src` იღებს?" }, a: ["readAsText", "readAsDataURL", "readAsImage"], c: 1, why: { en: "A data URL works as an image source.", ka: "data URL სურათის წყაროდ მუშაობს." } },
        { q: { en: "Where is the result available?", ka: "სად არის შედეგი ხელმისაწვდომი?" }, a: [{ en: "Inside `onload`", ka: "`onload`-ის შიგნით" }, { en: "Right after readAsDataURL", ka: "readAsDataURL-ის შემდეგ ეგრევე" }], c: 0, why: { en: "Reading is asynchronous.", ka: "წაკითხვა ასინქრონულია." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/API/FileReader" }]
    },

    /* ---------------------------------------------------- 35 */
    {
      id: "classes",
      title: { en: "Classes and inheritance", ka: "კლასები და მემკვიდრეობა" },
      from: { en: "Lecture 40", ka: "ლექცია 40" },
      keywords: "class constructor new this method instance extends super inheritance OOP",
      theory: {
        en: [
          "A **class** is a template for creating objects. Instead of writing many similar objects by hand, we create a class and make **instances** from it with `new`.",
          "The `constructor` is a method that runs automatically when a new object is created (`new User()` runs it). The process: an empty object is created → `this` points to it → values are stored on `this` → the finished object is returned.",
          "Functions written inside a class are **methods**; every instance can use them.",
          "**Inheritance**: one class takes the properties and methods of another with `extends`. In the child's constructor, `super(...)` calls the **parent's** constructor, and must come before using `this`."
        ],
        ka: [
          "**კლასი** ობიექტების შესაქმნელი შაბლონია. ბევრი მსგავსი ობიექტის ხელით შექმნის ნაცვლად, ვქმნით კლასს და მისგან `new`-ით ვაკეთებთ **instance**-ებს.",
          "`constructor` მეთოდია, რომელიც ახალი ობიექტის შექმნისას ავტომატურად ეშვება (`new User()` მას უშვებს). პროცესი: იქმნება ცარიელი ობიექტი → `this` ამ ახალ ობიექტზე მიუთითებს → მნიშვნელობები `this`-ზე ინახება → ბრუნდება დასრულებული ობიექტი.",
          "კლასში აღწერილი ფუნქციები **მეთოდებია**; ყველა instance-ს შეუძლია მათი გამოყენება.",
          "**მემკვიდრეობითობა** (inheritance): ერთი კლასი მეორის თვისებებსა და მეთოდებს `extends`-ით იღებს. შვილის constructor-ში `super(...)` **მშობლის** constructor-ს იძახებს და `this`-ის გამოყენებამდე უნდა დაიწეროს."
        ]
      },
      code: {
        lang: "js",
        src: `class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return \`hello \${this.name}\`;
  }

  birthYear() {
    return new Date().getFullYear() - this.age;
  }
}

const user1 = new User("andro", 21);
const user2 = new User("kaxa", 15);
console.log(user1.greet());      // "hello andro"
console.log(user2.birthYear());

class Car {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }
  info() { return \`\${this.brand} \${this.model}\`; }
}

class SuperCar extends Car {
  constructor(brand, model, topSpeed) {
    super(brand, model);
    this.topSpeed = topSpeed;
  }
  stats() { return \`top speed \${this.topSpeed}\`; }
}

const lambo = new SuperCar("Lamborghini", "Egoista", 350);
console.log(lambo.info());   // from Car
console.log(lambo.stats());  // its own`
      },
      explain: [
        { l: "2-5", en: "The constructor stores the arguments on the new object (`this`).", ka: "constructor არგუმენტებს ახალ ობიექტზე (`this`) ინახავს." },
        { l: "7-13", en: "Two methods every User has.", ka: "ორი მეთოდი, რომელიც ყველა User-ს აქვს." },
        { l: "16-17", en: "Two instances from one template.", ka: "ორი instance ერთი შაბლონიდან." },
        { l: "29", en: "`extends Car`: SuperCar gets everything Car has.", ka: "`extends Car`: SuperCar იღებს ყველაფერს, რაც Car-ს აქვს." },
        { l: "31", en: "`super` runs Car's constructor to set brand and model.", ka: "`super` Car-ის constructor-ს უშვებს brand-ისა და model-ის დასაყენებლად." },
        { l: "37-39", en: "The child uses the parent's method and its own.", ka: "შვილი მშობლის მეთოდსაც იყენებს და საკუთარსაც." }
      ],
      practice: [
        {
          task: { en: "Create a class `Product` with name and price and a method `label()` returning \"name: price ₾\".", ka: "შექმენი კლასი `Product` name-ით და price-ით და მეთოდით `label()`, რომელიც აბრუნებს „name: price ₾“-ს." },
          solution: { lang: "js", src: `class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  label() { return \`\${this.name}: \${this.price} ₾\`; }
}
console.log(new Product("Milk", 3.2).label());` }
        },
        {
          task: { en: "Create `Student` with name and a grades array, and a method `average()`.", ka: "შექმენი `Student` name-ით და grades მასივით და მეთოდით `average()`." },
          solution: { lang: "js", src: `class Student {
  constructor(name, grades) {
    this.name = name;
    this.grades = grades;
  }
  average() {
    return this.grades.reduce((s, g) => s + g, 0) / this.grades.length;
  }
}` }
        },
        {
          task: { en: "Make `Animal` with `speak()` returning \"...\", and `Dog extends Animal` overriding `speak()` to return \"Woof!\". Create both and call speak.", ka: "შექმენი `Animal` `speak()`-ით, რომელიც აბრუნებს „...“-ს, და `Dog extends Animal`, რომელიც `speak()`-ს გადაწერს და „Woof!“-ს აბრუნებს. შექმენი ორივე და გამოიძახე speak." },
          solution: { lang: "js", src: `class Animal {
  constructor(name) { this.name = name; }
  speak() { return "..."; }
}
class Dog extends Animal {
  speak() { return "Woof!"; }
}
console.log(new Animal("x").speak()); // "..."
console.log(new Dog("Rex").speak());  // "Woof!"` },
          note: { en: "Dog has no constructor, so it automatically uses Animal's.", ka: "Dog-ს constructor არ აქვს, ამიტომ ავტომატურად Animal-ისას იყენებს." }
        }
      ],
      tips: [
        { t: "do", en: "Class names start with a capital letter: `User`, `SuperCar`.", ka: "კლასის სახელი დიდი ასოთი იწყება: `User`, `SuperCar`." },
        { t: "dont", en: "Using `this` before `super()` in a child constructor is an error.", ka: "შვილის constructor-ში `super()`-მდე `this`-ის გამოყენება შეცდომაა." },
        { t: "note", en: "C# classes work the same way, so this lesson prepares you for the back-end too.", ka: "C#-ის კლასები იგივე პრინციპით მუშაობს, ამიტომ ეს გაკვეთილი back-end-ისთვისაც გამზადებს." }
      ],
      quiz: [
        { q: { en: "What runs automatically when you write `new User()`?", ka: "რა ეშვება ავტომატურად, როცა წერ `new User()`-ს?" }, a: ["constructor", "init", "super", "create"], c: 0, why: { en: "The constructor builds the object.", ka: "constructor ობიექტს აწყობს." } },
        { q: { en: "What does `super(...)` call?", ka: "რას იძახებს `super(...)`?" }, a: [{ en: "The parent's constructor", ka: "მშობლის constructor-ს" }, { en: "The child's method", ka: "შვილის მეთოდს" }, { en: "A super function", ka: "სუპერ ფუნქციას" }], c: 0, why: { en: "It sets up the inherited part.", ka: "მემკვიდრეობით მიღებულ ნაწილს აწყობს." } },
        { q: { en: "Which keyword makes a class inherit from another?", ka: "რომელი სიტყვით იღებს კლასი მემკვიდრეობას?" }, a: ["inherits", "extends", "implements", ":"], c: 1, why: { en: "class A extends B.", ka: "class A extends B." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_classes.asp" }]
    },

    /* ---------------------------------------------------- 36 */
    {
      id: "encapsulation",
      title: { en: "Encapsulation: private and protected", ka: "ენკაფსულაცია: private და protected" },
      from: { en: "Lecture 40", ka: "ლექცია 40" },
      keywords: "encapsulation private # protected _ getter setter get set bank account",
      theory: {
        en: [
          "**Encapsulation** means controlling access to an object's data: the inside is protected, and the outside world uses only safe methods.",
          "**Private (`#`)**: a field written with `#` can't be reached from outside the class at all: `acc.#balance` is an error. Only the class's own methods can read or change it.",
          "**Protected (`_`)**: a convention, not a rule. A name starting with `_` means \"for internal use\": technically you can reach it from outside, but you **shouldn't**. Child classes use it.",
          "**Getters** (`get`) let you read a calculated value like a property, without `()`: `get total() { … }` → `cart.total`. We'll use getters a lot in Angular."
        ],
        ka: [
          "**ენკაფსულაცია** ნიშნავს ობიექტის მონაცემებზე წვდომის კონტროლს: შიგნით არსებული დაცულია, გარე სამყარო კი მხოლოდ უსაფრთხო მეთოდებს იყენებს.",
          "**Private (`#`)**: `#`-ით დაწერილ ველს კლასის გარედან საერთოდ ვერ მივწვდებით: `acc.#balance` შეცდომაა. მის წაკითხვას ან შეცვლას მხოლოდ კლასის საკუთარი მეთოდები ახერხებს.",
          "**Protected (`_`)**: შეთანხმებაა და არა წესი. `_`-ით დაწყებული სახელი ნიშნავს „შიდა გამოყენებისთვის“: ტექნიკურად გარედანაც ხელმისაწვდომია, მაგრამ **არ უნდა** გამოიყენო. შვილი კლასები იყენებენ.",
          "**Getter**-ები (`get`) გამოთვლილ მნიშვნელობას თვისებასავით, `()`-ის გარეშე გაკითხებენ: `get total() { … }` → `cart.total`. getter-ებს Angular-ში ხშირად გამოვიყენებთ."
        ]
      },
      code: {
        lang: "js",
        src: `class BankAccount {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }

  withdraw(amount) {
    if (amount > this.#balance) return console.log("not enough money");
    this.#balance -= amount;
  }

  get balance() {
    return this.#balance;
  }
}

const acc = new BankAccount(500);
acc.deposit(200);
acc.withdraw(1000);          // "not enough money"
console.log(acc.balance);    // 700 (getter, no parentheses)
// acc.#balance = 1000000;  // ❌ SyntaxError: private field

class Animal {
  constructor(food) { this._food = food; }
}
class Dog extends Animal {
  info() { return \`dog eats \${this._food}\`; }
}`
      },
      explain: [
        { l: "2", en: "Declare the private field at the top of the class.", ka: "private ველს კლასის თავში ვაცხადებთ." },
        { l: "8-15", en: "The only ways to change the balance, with checks (no negative deposits, no overdraft).", ka: "ბალანსის შეცვლის ერთადერთი გზები, შემოწმებით (უარყოფითი შეტანა და ზედმეტი გატანა არ შეიძლება)." },
        { l: "17-19", en: "A getter: read-only access from outside.", ka: "getter: გარედან მხოლოდ წაკითხვის წვდომა." },
        { l: "25", en: "No `()`: a getter is used like a property.", ka: "`()`-ის გარეშე: getter თვისებასავით გამოიყენება." },
        { l: "26", en: "Direct access to `#balance` from outside is impossible.", ka: "`#balance`-ზე გარედან პირდაპირი წვდომა შეუძლებელია." },
        { l: "28-33", en: "`_food` is \"protected\" by convention; the child class reads it.", ka: "`_food` შეთანხმებით „protected“-ია; შვილი კლასი მას კითხულობს." }
      ],
      practice: [
        {
          task: { en: "Make a class `Counter` with a private `#count`, methods `increment()` and `reset()`, and a getter `value`.", ka: "შექმენი კლასი `Counter` private `#count`-ით, მეთოდებით `increment()` და `reset()` და getter-ით `value`." },
          solution: { lang: "js", src: `class Counter {
  #count = 0;
  increment() { this.#count++; }
  reset() { this.#count = 0; }
  get value() { return this.#count; }
}` }
        },
        {
          task: { en: "Add a getter `fullName` to `class Person { constructor(first, last) }`.", ka: "დაამატე getter `fullName` კლასს `class Person { constructor(first, last) }`." },
          solution: { lang: "js", src: `class Person {
  constructor(first, last) { this.first = first; this.last = last; }
  get fullName() { return \`\${this.first} \${this.last}\`; }
}
console.log(new Person("Nino", "Beridze").fullName);` }
        },
        {
          task: { en: "Build a `Cart` class: private `#items` array, `add(item)`, `remove(index)`, and a getter `total` that sums the prices.", ka: "ააწყე `Cart` კლასი: private `#items` მასივი, `add(item)`, `remove(index)` და getter `total`, რომელიც ფასებს აჯამებს." },
          solution: { lang: "js", src: `class Cart {
  #items = [];
  add(item) { this.#items.push(item); }
  remove(index) { this.#items.splice(index, 1); }
  get total() {
    return this.#items.reduce((sum, i) => sum + i.price, 0);
  }
}
const cart = new Cart();
cart.add({ name: "Pizza", price: 18 });
cart.add({ name: "Cola", price: 3 });
console.log(cart.total); // 21` }
        }
      ],
      tips: [
        { t: "do", en: "Keep data private and expose methods that check the input.", ka: "მონაცემები private შეინახე და ისეთი მეთოდები გაიტანე, რომლებიც შეყვანილს ამოწმებს." },
        { t: "dont", en: "`_name` is not real protection: anyone can still change it.", ka: "`_name` ნამდვილი დაცვა არ არის: ნებისმიერს მაინც შეუძლია შეცვლა." },
        { t: "note", en: "C# has real `private`/`protected` keywords; JS uses `#` for private.", ka: "C#-ს ნამდვილი `private`/`protected` სიტყვები აქვს; JS private-ისთვის `#`-ს იყენებს." }
      ],
      quiz: [
        { q: { en: "How do you declare a truly private field in JS?", ka: "როგორ გამოვაცხადოთ JS-ში ნამდვილად private ველი?" }, a: ["_field", "#field", "private field", "$field"], c: 1, why: { en: "# makes it private.", ka: "# ხდის მას private-ად." } },
        { q: { en: "What does `_food` mean?", ka: "რას ნიშნავს `_food`?" }, a: [{ en: "\"internal, please don't use from outside\" (convention)", ka: "„შიდა, გარედან ნუ გამოიყენებ“ (შეთანხმება)" }, { en: "It's impossible to access", ka: "წვდომა შეუძლებელია" }], c: 0, why: { en: "It's only a naming convention.", ka: "ეს მხოლოდ სახელდების შეთანხმებაა." } },
        { q: { en: "How do you use a getter `get total()`?", ka: "როგორ გამოვიყენოთ getter `get total()`?" }, a: ["cart.total()", "cart.total", "cart.get(total)"], c: 1, why: { en: "Like a property, without parentheses.", ka: "თვისებასავით, ფრჩხილების გარეშე." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_properties" }]
    },

    /* ---------------------------------------------------- 37 */
    {
      id: "modules",
      title: { en: "Modules: import / export", ka: "მოდულები: import / export" },
      keywords: "module import export default named type module es6",
      theory: {
        en: [
          "As a project grows, we split JS into **modules**: separate files that share code with `export` and `import`.",
          "- **named export**: `export function sum() {}` / `export const PI = 3.14;` → `import { sum, PI } from \"./math.js\";` (names in curly braces must match)\n- **default export**: one main thing per file: `export default class Cart {}` → `import Cart from \"./cart.js\";` (any name, no braces)",
          "In the browser, the main script needs `type=\"module\"`: `<script type=\"module\" src=\"main.js\"></script>`. Modules run in strict mode and are deferred automatically. (They need a local server like Live Server, not a double-clicked file.)",
          "Angular is built entirely from modules: every component, service and interface is imported where it's used."
        ],
        ka: [
          "პროექტის ზრდასთან ერთად JS-ს **მოდულებად** ვყოფთ: ცალკე ფაილებად, რომლებიც კოდს `export`-ითა და `import`-ით აზიარებს.",
          "- **named export**: `export function sum() {}` / `export const PI = 3.14;` → `import { sum, PI } from \"./math.js\";` (ფიგურულ ფრჩხილებში სახელები უნდა ემთხვეოდეს)\n- **default export**: ფაილში ერთი მთავარი რამ: `export default class Cart {}` → `import Cart from \"./cart.js\";` (ნებისმიერი სახელი, ფრჩხილების გარეშე)",
          "ბრაუზერში მთავარ სკრიპტს `type=\"module\"` სჭირდება: `<script type=\"module\" src=\"main.js\"></script>`. მოდულები strict mode-ში მუშაობს და ავტომატურად defer-დება. (მათ ლოკალური სერვერი სჭირდებათ, მაგ. Live Server, და არა ორჯერ დაკლიკებული ფაილი.)",
          "Angular მთლიანად მოდულებით არის აწყობილი: ყველა კომპონენტი, სერვისი და interface იქ იმპორტდება, სადაც გამოიყენება."
        ]
      },
      code: {
        lang: "js",
        src: `// ----- math.js -----
export const PI = 3.14159;
export function circleArea(r) {
  return PI * r * r;
}

// ----- cart.js -----
export default class Cart {
  items = [];
  add(item) { this.items.push(item); }
}

// ----- main.js -----
import { PI, circleArea } from "./math.js";
import Cart from "./cart.js";

console.log(PI, circleArea(2));
const cart = new Cart();
cart.add("pizza");

// ----- index.html -----
// <script type="module" src="main.js"></script>`
      },
      explain: [
        { l: "2-5", en: "Two named exports from math.js.", ka: "ორი named export math.js-იდან." },
        { l: "8-11", en: "One default export from cart.js.", ka: "ერთი default export cart.js-იდან." },
        { l: "14", en: "Named imports: names in braces, path starts with `./`.", ka: "named import: სახელები ფრჩხილებში, მისამართი `./`-ით იწყება." },
        { l: "15", en: "Default import: no braces.", ka: "default import: ფრჩხილების გარეშე." },
        { l: "22", en: "The entry script must be a module.", ka: "შესასვლელი სკრიპტი მოდული უნდა იყოს." }
      ],
      practice: [
        {
          task: { en: "Create `utils.js` exporting `capitalize(str)` and import it in `main.js`.", ka: "შექმენი `utils.js`, რომელიც `capitalize(str)`-ს აექსპორტებს, და `main.js`-ში დააიმპორტე." },
          solution: { lang: "js", src: `// utils.js
export function capitalize(s) {
  return s[0].toUpperCase() + s.slice(1);
}
// main.js
import { capitalize } from "./utils.js";
console.log(capitalize("tbilisi"));` }
        },
        {
          task: { en: "Rename an import: import `circleArea` as `area`.", ka: "იმპორტს სახელი გადაარქვი: `circleArea` დააიმპორტე `area`-დ." },
          solution: { lang: "js", src: `import { circleArea as area } from "./math.js";` }
        },
        {
          task: { en: "Split the to-do app into `storage.js` (load/save), `render.js` (draw the list) and `main.js` (events).", ka: "to-do აპლიკაცია დაყავი: `storage.js` (load/save), `render.js` (სიის დახატვა) და `main.js` (მოვლენები)." },
          solution: { lang: "js", src: `// storage.js
export const load = () => JSON.parse(localStorage.getItem("tasks")) || [];
export const save = (tasks) => localStorage.setItem("tasks", JSON.stringify(tasks));

// render.js
export function render(list, tasks) {
  list.innerHTML = "";
  tasks.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    list.append(li);
  });
}

// main.js
import { load, save } from "./storage.js";
import { render } from "./render.js";
const tasks = load();
render(document.querySelector("#list"), tasks);` }
        }
      ],
      tips: [
        { t: "do", en: "One responsibility per file (storage, rendering, API).", ka: "თითო ფაილს თითო პასუხისმგებლობა (საცავი, გამოტანა, API)." },
        { t: "dont", en: "Opening a module page by double-click (file://) gives a CORS error. Use Live Server.", ka: "მოდულიანი გვერდის ორჯერ დაკლიკებით (file://) გახსნა CORS შეცდომას იძლევა. Live Server გამოიყენე." },
        { t: "note", en: "In the browser include the `.js` extension in import paths.", ka: "ბრაუზერში import-ის მისამართში `.js` გაფართოება ჩაწერე." }
      ],
      quiz: [
        { q: { en: "How do you import a default export?", ka: "როგორ დავაიმპორტოთ default export?" }, a: ["import { Cart } from \"./cart.js\"", "import Cart from \"./cart.js\"", "require Cart"], c: 1, why: { en: "Default imports have no braces.", ka: "default import-ს ფრჩხილები არ აქვს." } },
        { q: { en: "What attribute does the script tag need for modules?", ka: "რა ატრიბუტი სჭირდება script თეგს მოდულებისთვის?" }, a: ["type=\"module\"", "module=\"true\"", "defer only"], c: 0, why: { en: "type=\"module\".", ka: "type=\"module\"." } },
        { q: { en: "How many default exports can one file have?", ka: "რამდენი default export შეიძლება ჰქონდეს ერთ ფაილს?" }, a: ["1", { en: "unlimited", ka: "შეუზღუდავი" }, "0"], c: 0, why: { en: "Only one; named exports are unlimited.", ka: "მხოლოდ ერთი; named export-ები შეუზღუდავია." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" }, { t: "W3Schools", u: "https://www.w3schools.com/js/js_modules.asp" }]
    },

    /* ---------------------------------------------------- 38 */
    {
      id: "sweetalert",
      title: { en: "SweetAlert2", ka: "SweetAlert2" },
      from: { en: "Lecture 34", ka: "ლექცია 34" },
      keywords: "sweetalert swal fire alert modal popup cdn then result isConfirmed",
      theory: {
        en: [
          "**SweetAlert2** is a modern replacement for `alert`, `confirm` and `prompt`. The difference: we can style it, add icons, inputs and buttons, and it doesn't freeze the page.",
          "We add it through a **CDN** link (in the `<head>`, or a script before `</body>`). On their site (sweetalert2.github.io → Examples) you can see and copy every variant.",
          "We open a popup with `Swal.fire({ … })`: `title`, `text`, `icon` (`\"success\"`, `\"error\"`, `\"warning\"`, `\"info\"`, `\"question\"`), `input` (`\"text\"`, `\"email\"`…), `showCancelButton`…",
          "`Swal.fire` returns a **Promise**. With `.then((result) => { … })` we act on the answer: `result.isConfirmed` (OK was pressed) and `result.value` (what was typed)."
        ],
        ka: [
          "**SweetAlert2** `alert`-ის, `confirm`-ისა და `prompt`-ის თანამედროვე ალტერნატივაა. განსხვავება ისაა, რომ მისი გასტილვა შეგვიძლია, იკონებს, ინპუტებს და ღილაკებს ვამატებთ, და გვერდს არ ყინავს.",
          "მას **CDN** ბმულით ვამატებთ (`<head>`-ში, ან სკრიპტი `</body>`-ს წინ). მათ საიტზე (sweetalert2.github.io → Examples) ყველა ვარიანტს ნახავ და დააკოპირებ.",
          "popup-ს `Swal.fire({ … })`-ით ვხსნით: `title`, `text`, `icon` (`\"success\"`, `\"error\"`, `\"warning\"`, `\"info\"`, `\"question\"`), `input` (`\"text\"`, `\"email\"`…), `showCancelButton`…",
          "`Swal.fire` **Promise**-ს აბრუნებს. `.then((result) => { … })`-ით პასუხზე ვმოქმედებთ: `result.isConfirmed` (OK-ს დააჭირეს) და `result.value` (რაც დაწერეს)."
        ]
      },
      code: {
        lang: "js",
        src: `// <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

let userName = "";

Swal.fire({
  title: "Enter your name",
  input: "text",
  showCancelButton: true
}).then((result) => {
  if (result.isConfirmed && result.value.trim() !== "") {
    userName = result.value.trim();
    Swal.fire({ title: \`Hello, \${userName}!\`, icon: "success" });
  } else {
    Swal.fire({ title: "No text provided", icon: "error" });
  }
});

function confirmDelete() {
  Swal.fire({
    title: "Delete this item?",
    text: "You can't undo this.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete"
  }).then(result => {
    if (result.isConfirmed) console.log("deleted");
  });
}`
      },
      explain: [
        { l: "1", en: "The CDN script that makes `Swal` available.", ka: "CDN სკრიპტი, რომელიც `Swal`-ს ხელმისაწვდომს ხდის." },
        { l: "5-9", en: "A popup with a text input and a Cancel button.", ka: "popup ტექსტური ველით და Cancel ღილაკით." },
        { l: "9-16", en: "`.then` receives the result: confirmed and not empty → success popup, else an error popup.", ka: "`.then` შედეგს იღებს: დადასტურებული და არა ცარიელი → წარმატების popup, თორემ შეცდომის popup." },
        { l: "18-28", en: "A reusable confirm dialog before deleting.", ka: "მრავალჯერადი დადასტურების დიალოგი წაშლამდე." }
      ],
      practice: [
        {
          task: { en: "Show a success popup \"Saved!\" when a button is clicked.", ka: "ღილაკზე დაჭერისას აჩვენე წარმატების popup „Saved!“." },
          solution: { lang: "js", src: `btn.addEventListener("click", () => {
  Swal.fire({ title: "Saved!", icon: "success" });
});` }
        },
        {
          task: { en: "Ask for an email with `input: \"email\"` and print it.", ka: "`input: \"email\"`-ით მოითხოვე email და დაბეჭდე." },
          solution: { lang: "js", src: `Swal.fire({ title: "Your email", input: "email" })
  .then(r => { if (r.isConfirmed) console.log(r.value); });` }
        },
        {
          task: { en: "Replace the `confirm()` in your to-do app: ask with SweetAlert before deleting a task, and delete only if confirmed.", ka: "შენს to-do აპლიკაციაში `confirm()` შეცვალე: დავალების წაშლამდე SweetAlert-ით იკითხე და წაშალე მხოლოდ დადასტურების შემთხვევაში." },
          solution: { lang: "js", src: `del.addEventListener("click", () => {
  Swal.fire({
    title: "Delete task?",
    icon: "question",
    showCancelButton: true
  }).then(r => {
    if (r.isConfirmed) li.remove();
  });
});` }
        }
      ],
      tips: [
        { t: "do", en: "Copy examples from the official docs and change only the texts.", ka: "მაგალითები ოფიციალური დოკუმენტაციიდან დააკოპირე და მხოლოდ ტექსტები შეცვალე." },
        { t: "dont", en: "Code after `Swal.fire(...)` doesn't wait for the answer. Put dependent code inside `.then`.", ka: "`Swal.fire(...)`-ის შემდეგ კოდი პასუხს არ ელოდება. დამოკიდებული კოდი `.then`-ში ჩასვი." },
        { t: "note", en: "It works with async/await too: `const r = await Swal.fire(…)`.", ka: "async/await-თანაც მუშაობს: `const r = await Swal.fire(…)`." }
      ],
      quiz: [
        { q: { en: "Which call opens a SweetAlert popup?", ka: "რომელი გამოძახება ხსნის SweetAlert popup-ს?" }, a: ["Swal.open()", "Swal.fire()", "alert.sweet()"], c: 1, why: { en: "Swal.fire({...}).", ka: "Swal.fire({...})." } },
        { q: { en: "How do you know the user pressed OK?", ka: "როგორ გავიგოთ, რომ მომხმარებელმა OK დააჭირა?" }, a: ["result.isConfirmed", "result.ok", "result === true"], c: 0, why: { en: "isConfirmed is true for OK.", ka: "OK-ზე isConfirmed true-ა." } },
        { q: { en: "Why is SweetAlert better than `alert()` for real sites?", ka: "რატომ ჯობია SweetAlert `alert()`-ს რეალური საიტებისთვის?" }, a: [{ en: "It can be styled and doesn't block the page", ka: "სტილდება და გვერდს არ ბლოკავს" }, { en: "It's built into the browser", ka: "ბრაუზერშია ჩაშენებული" }], c: 0, why: { en: "It's a library you include.", ka: "ეს ბიბლიოთეკაა, რომელსაც თავად აერთებ." } }
      ],
      links: [{ t: "SweetAlert2", u: "https://sweetalert2.github.io/#examples" }, { t: "Download", u: "https://sweetalert2.github.io/#download" }]
    }
  ]
});
