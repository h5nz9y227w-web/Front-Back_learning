/* =========================================================
   CSS — Front-end track
   Based on class notes (frontend__მასალა, lectures 3–5, 8–10, 12, 14–17, 19)
   + MDN / W3Schools for the gaps. Template: data/_template.js
   ========================================================= */
Course.subject({
  id: "css",
  track: "front",
  title: { en: "CSS", ka: "CSS" },
  tagline: { en: "Colors, fonts, spacing, Flexbox, Grid, animations, responsive design.", ka: "ფერები, შრიფტები, დაშორებები, Flexbox, Grid, ანიმაციები, რესპონსიული დიზაინი." },
  intro: {
    en: "CSS decides how HTML **looks**: colors, sizes, spacing and layout. We go from the first selector to Flexbox, Grid, animations, SCSS and Bootstrap.",
    ka: "CSS წყვეტს, როგორ **გამოიყურება** HTML: ფერები, ზომები, დაშორებები და განლაგება. პირველი სელექტორიდან Flexbox-მდე, Grid-მდე, ანიმაციებამდე, SCSS-მდე და Bootstrap-მდე მივდივართ."
  },

  lessons: [
    /* ---------------------------------------------------- 1 */
    {
      id: "add-css",
      title: { en: "Three ways to add CSS", ka: "CSS-ის დამატების სამი გზა" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "inline internal external style link stylesheet rule property value",
      theory: {
        en: [
          "A CSS **rule** has a selector (what to style) and declarations in curly braces: `property: value;`. For example `p { color: red; }` makes every paragraph red.",
          "There are three ways to add CSS:\n- **inline**: inside a tag with the `style=\"\"` attribute\n- **internal**: a `<style>` tag inside `<head>`\n- **external**: `<link rel=\"stylesheet\" href=\"style.css\">` in `<head>`, and the code lives in a separate `style.css` file",
          "In real projects we use **external** CSS: one file styles every page, and HTML stays clean. Inline styles are hard to reuse and override everything else, so keep them for quick tests."
        ],
        ka: [
          "CSS **წესს** (rule) აქვს სელექტორი (რას ვასტილავთ) და ფიგურულ ფრჩხილებში დეკლარაციები: `თვისება: მნიშვნელობა;`. მაგალითად `p { color: red; }` ყველა აბზაცს წითელს ხდის.",
          "CSS-ის დამატების სამი გზა არსებობს:\n- **inline**: თეგის შიგნით, `style=\"\"` ატრიბუტით\n- **internal**: `<head>`-ში `<style>` თეგი\n- **external**: `<head>`-ში `<link rel=\"stylesheet\" href=\"style.css\">`, კოდი კი ცალკე `style.css` ფაილშია",
          "რეალურ პროექტებში **external** CSS-ს ვიყენებთ: ერთი ფაილი ყველა გვერდს ასტილავს და HTML სუფთა რჩება. inline სტილი ძნელად მეორდება და ყველაფერს გადაფარავს, ამიტომ ის მხოლოდ სწრაფი ტესტებისთვის დატოვე."
        ]
      },
      code: {
        lang: "html",
        src: `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- 3. external: the best way -->
  <link rel="stylesheet" href="css/style.css">

  <!-- 2. internal -->
  <style>
    h1 { color: navy; }
  </style>
</head>
<body>
  <h1>Hello</h1>
  <!-- 1. inline -->
  <p style="color: green; font-size: 20px;">Inline style</p>
</body>
</html>`
      },
      explain: [
        { l: "5", en: "Connects an external file. The path is relative to this HTML file.", ka: "გარე ფაილს აკავშირებს. მისამართი ამ HTML ფაილის მიმართ ფარდობითია." },
        { l: "8-10", en: "Internal CSS: works only for this page.", ka: "შიდა CSS: მხოლოდ ამ გვერდზე მუშაობს." },
        { l: "9", en: "A rule: selector `h1`, property `color`, value `navy`.", ka: "წესი: სელექტორი `h1`, თვისება `color`, მნიშვნელობა `navy`." },
        { l: "15", en: "Inline CSS: only this one paragraph; two declarations separated by `;`.", ka: "inline CSS: მხოლოდ ეს ერთი აბზაცი; ორი დეკლარაცია `;`-ით გამოყოფილი." }
      ],
      practice: [
        {
          task: { en: "Make all `<h2>` headings orange using internal CSS.", ka: "internal CSS-ით ყველა `<h2>` ნარინჯისფერი გახადე." },
          solution: { lang: "html", src: `<style>
  h2 { color: orange; }
</style>` }
        },
        {
          task: { en: "Create `css/style.css`, connect it to your page and give the body a light gray background.", ka: "შექმენი `css/style.css`, დააკავშირე გვერდთან და body-ს ღია ნაცრისფერი ფონი მიეცი." },
          solution: { lang: "css", src: `/* css/style.css */
body {
  background-color: #f4f4f4;
}` },
          note: { en: "In the HTML head: `<link rel=\"stylesheet\" href=\"css/style.css\">`", ka: "HTML-ის head-ში: `<link rel=\"stylesheet\" href=\"css/style.css\">`" }
        },
        {
          task: { en: "The same paragraph gets `color: blue` from the external file and `style=\"color: red\"` inline. Which color wins, and why?", ka: "ერთსა და იმავე აბზაცს გარე ფაილიდან `color: blue` აქვს, inline-ად კი `style=\"color: red\"`. რომელი ფერი იმარჯვებს და რატომ?" },
          note: { en: "Red. Inline styles are the most specific, so they beat rules from style sheets. That's exactly why we avoid them.", ka: "წითელი. inline სტილი ყველაზე სპეციფიკურია და სტილის ფაილის წესებს ჯობნის. სწორედ ამიტომ ვერიდებით მას." }
        }
      ],
      tips: [
        { t: "do", en: "One external file (or a few) for the whole site.", ka: "მთელი საიტისთვის ერთი (ან რამდენიმე) გარე ფაილი." },
        { t: "dont", en: "Forgetting the `;` between declarations breaks the next line silently.", ka: "დეკლარაციებს შორის `;`-ის დავიწყება შემდეგ ხაზს ჩუმად „ტეხავს“." },
        { t: "note", en: "If styles don't apply, open DevTools (F12) → Network and check that `style.css` loads (no 404).", ka: "თუ სტილი არ მოქმედებს, გახსენი DevTools (F12) → Network და შეამოწმე, `style.css` იტვირთება თუ არა (404-ის გარეშე)." }
      ],
      quiz: [
        { q: { en: "Which way is best for a real website?", ka: "რომელი გზაა საუკეთესო რეალური საიტისთვის?" }, a: ["inline", "internal", "external"], c: 2, why: { en: "One file styles all pages and is easy to maintain.", ka: "ერთი ფაილი ყველა გვერდს ასტილავს და ადვილად სამართავია." } },
        { q: { en: "How do you connect `style.css`?", ka: "როგორ დავაკავშიროთ `style.css`?" }, a: ["<style src=\"style.css\">", "<link rel=\"stylesheet\" href=\"style.css\">", "<css>style.css</css>", "<script src=\"style.css\">"], c: 1, why: { en: "`<link rel=\"stylesheet\">` in the head.", ka: "`<link rel=\"stylesheet\">` head-ში." } },
        { q: { en: "In `p { color: red; }`, what is `color`?", ka: "`p { color: red; }`-ში რა არის `color`?" }, a: [{ en: "selector", ka: "სელექტორი" }, { en: "property", ka: "თვისება" }, { en: "value", ka: "მნიშვნელობა" }], c: 1, why: { en: "`p` = selector, `color` = property, `red` = value.", ka: "`p` = სელექტორი, `color` = თვისება, `red` = მნიშვნელობა." } },
        { q: { en: "Where does the internal `<style>` tag go?", ka: "სად იწერება შიდა `<style>` თეგი?" }, a: ["<head>", "<footer>", { en: "inside `<p>`", ka: "`<p>`-ის შიგნით" }], c: 0, why: { en: "Style tags belong in the head.", ka: "style თეგი head-ს ეკუთვნის." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_howto.asp" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "selectors",
      title: { en: "Selectors", ka: "სელექტორები" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "selector class id universal group descendant child attribute * > ,",
      theory: {
        en: [
          "A **selector** chooses which elements a rule applies to. In class: \"tag name styles all of them, class styles a group, id styles one\".",
          "- `p` : every `<p>` (type selector)\n- `.card` : every element with `class=\"card\"`\n- `#logo` : the element with `id=\"logo\"`\n- `*` : every element (universal)\n- `h1, h2` : both (a group, separated by commas)\n- `nav a` : every `<a>` anywhere **inside** `<nav>` (descendant)\n- `ul > li` : only `<li>` that are **direct** children of `<ul>`\n- `input[type=\"email\"]` : by attribute",
          "You can combine them: `button.primary` means a `<button>` that also has class `primary` (no space!). With a space, `.menu .item` means an `.item` inside a `.menu`."
        ],
        ka: [
          "**სელექტორი** (selector) ირჩევს, რომელ ელემენტებზე მოქმედებს წესი. კლასში ასე ვთქვით: „თეგის სახელი ყველას ასტილავს, class — ჯგუფს, id — ერთს“.",
          "- `p` : ყველა `<p>` (ტიპის სელექტორი)\n- `.card` : ყველა ელემენტი `class=\"card\"`-ით\n- `#logo` : ელემენტი `id=\"logo\"`-ით\n- `*` : ყველა ელემენტი (უნივერსალური)\n- `h1, h2` : ორივე (ჯგუფი, მძიმით გამოყოფილი)\n- `nav a` : ყველა `<a>` `<nav>`-ის **შიგნით** (descendant)\n- `ul > li` : მხოლოდ ის `<li>`, რომლებიც `<ul>`-ის **პირდაპირი** შვილებია\n- `input[type=\"email\"]` : ატრიბუტით",
          "შეგიძლია გააერთიანო: `button.primary` ნიშნავს `<button>`-ს, რომელსაც ასევე აქვს კლასი `primary` (სფეისის გარეშე!). სფეისით `.menu .item` ნიშნავს `.item`-ს `.menu`-ს შიგნით."
        ]
      },
      code: {
        lang: "css",
        src: `* { box-sizing: border-box; }

h1, h2 { font-family: Georgia, serif; }

.card { padding: 16px; border: 1px solid #ddd; }

#logo { width: 120px; }

nav a { color: #333; text-decoration: none; }

ul > li { margin-bottom: 6px; }

button.primary { background: #4f46e5; color: white; }

input[type="email"] { border-color: teal; }`
      },
      explain: [
        { l: "1", en: "Universal selector: applies to everything.", ka: "უნივერსალური სელექტორი: ყველაფერზე მოქმედებს." },
        { l: "3", en: "A group: both h1 and h2 get the same font.", ka: "ჯგუფი: h1-ს და h2-ს ერთი შრიფტი აქვს." },
        { l: "9", en: "Descendant: links inside nav only, no matter how deep.", ka: "Descendant: მხოლოდ nav-ის შიგნით მყოფი ბმულები, რა სიღრმეზეც არ უნდა იყოს." },
        { l: "11", en: "Child: only direct `<li>` children of a `<ul>`.", ka: "Child: მხოლოდ `<ul>`-ის პირდაპირი `<li>` შვილები." },
        { l: "13", en: "Buttons that ALSO have class `primary`.", ka: "ღილაკები, რომლებსაც ასევე აქვთ კლასი `primary`." },
        { l: "15", en: "Attribute selector: only email inputs.", ka: "ატრიბუტის სელექტორი: მხოლოდ email ინპუტები." }
      ],
      practice: [
        {
          task: { en: "Make links inside `<footer>` gray, without affecting other links.", ka: "`<footer>`-ის შიგნით მყოფი ბმულები ნაცრისფერი გახადე ისე, რომ სხვა ბმულებს არ შეეხოს." },
          solution: { lang: "css", src: `footer a { color: gray; }` }
        },
        {
          task: { en: "Give `h1`, `h2` and `h3` the same color with ONE rule.", ka: "`h1`-ს, `h2`-ს და `h3`-ს ერთი წესით ერთი ფერი მიეცი." },
          solution: { lang: "css", src: `h1, h2, h3 { color: #222; }` }
        },
        {
          task: { en: "Write a selector for: paragraphs with class `note` that are direct children of an element with class `box`.", ka: "დაწერე სელექტორი: `note` კლასის აბზაცები, რომლებიც `box` კლასის ელემენტის პირდაპირი შვილებია." },
          solution: { lang: "css", src: `.box > p.note { font-style: italic; }` }
        }
      ],
      tips: [
        { t: "do", en: "Style mostly with classes. They're reusable and easy to override.", ka: "ძირითადად კლასებით გასტილე. ისინი მრავალჯერადია და ადვილად გადაიფარება." },
        { t: "dont", en: "`.btn.big` (no space) and `.btn .big` (space) mean different things.", ka: "`.btn.big` (სფეისის გარეშე) და `.btn .big` (სფეისით) სხვადასხვა რამეს ნიშნავს." },
        { t: "note", en: "Very long selectors (`body div ul li a span`) are fragile. Keep them short.", ka: "ძალიან გრძელი სელექტორები (`body div ul li a span`) მყიფეა. მოკლედ დაწერე." }
      ],
      quiz: [
        { q: { en: "`nav a` selects…", ka: "`nav a` ირჩევს…" }, a: [{ en: "links anywhere inside nav", ka: "ბმულებს nav-ის შიგნით ნებისმიერ სიღრმეზე" }, { en: "nav and a", ka: "nav-ს და a-ს" }, { en: "only direct children", ka: "მხოლოდ პირდაპირ შვილებს" }], c: 0, why: { en: "A space = descendant at any depth.", ka: "სფეისი = შთამომავალი ნებისმიერ სიღრმეზე." } },
        { q: { en: "Which selector targets every element?", ka: "რომელი სელექტორი ირჩევს ყველა ელემენტს?" }, a: ["#", "*", ".", "all"], c: 1, why: { en: "`*` is the universal selector.", ka: "`*` უნივერსალური სელექტორია." } },
        { q: { en: "How do you apply one rule to h1 AND p?", ka: "როგორ გავავრცელოთ ერთი წესი h1-ზე და p-ზე?" }, a: ["h1 p", "h1, p", "h1 + p", "h1.p"], c: 1, why: { en: "Commas make a group.", ka: "მძიმე ჯგუფს ქმნის." } },
        { q: { en: "`ul > li` selects…", ka: "`ul > li` ირჩევს…" }, a: [{ en: "only direct li children of ul", ka: "მხოლოდ ul-ის პირდაპირ li შვილებს" }, { en: "every li on the page", ka: "გვერდზე ყველა li-ს" }, { en: "li after ul", ka: "li-ს ul-ის შემდეგ" }], c: 0, why: { en: "`>` = direct child only.", ka: "`>` = მხოლოდ პირდაპირი შვილი." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_selectors.asp" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "cascade",
      title: { en: "Cascade, specificity, inheritance", ka: "კასკადი, სპეციფიკურობა, მემკვიდრეობა" },
      keywords: "cascade specificity inheritance important override which rule wins",
      theory: {
        en: [
          "When two rules style the same element, CSS has to choose. It decides in this order:",
          "- **Specificity**: the more specific selector wins. Roughly: inline style > `#id` > `.class` / `:hover` / `[attr]` > tag name.\n- **Order** (the cascade): if specificity is equal, the rule written **later** wins.",
          "**Inheritance**: some properties pass from parent to children automatically, mostly text ones (`color`, `font-family`, `font-size`, `line-height`). Box properties (`margin`, `border`, `background`) are **not** inherited. That's why setting `font-family` on `body` changes the whole page.",
          "`!important` forces a declaration to win. Avoid it: it starts a war that only more `!important` can win."
        ],
        ka: [
          "როცა ორი წესი ერთსა და იმავე ელემენტს ასტილავს, CSS-მა უნდა აირჩიოს. ის ასე წყვეტს:",
          "- **სპეციფიკურობა** (specificity): უფრო სპეციფიკური სელექტორი იმარჯვებს. დაახლოებით: inline სტილი > `#id` > `.class` / `:hover` / `[attr]` > თეგის სახელი.\n- **თანმიმდევრობა** (კასკადი): თუ სპეციფიკურობა თანაბარია, **ბოლოს** დაწერილი წესი იმარჯვებს.",
          "**მემკვიდრეობა** (inheritance): ზოგი თვისება მშობლიდან შვილებზე ავტომატურად გადადის, ძირითადად ტექსტის თვისებები (`color`, `font-family`, `font-size`, `line-height`). ბლოკის თვისებები (`margin`, `border`, `background`) **არ** გადადის. ამიტომაა, რომ `body`-ზე `font-family`-ის დაყენება მთელ გვერდს ცვლის.",
          "`!important` დეკლარაციას გამარჯვებას აიძულებს. ნუ გამოიყენებ: ის ომს იწყებს, რომელსაც მხოლოდ კიდევ უფრო მეტი `!important` თუ მოიგებს."
        ]
      },
      code: {
        lang: "html",
        src: `<p id="intro" class="lead">Which color am I?</p>

<style>
  body { color: #333; font-family: Arial, sans-serif; }

  p { color: black; }
  .lead { color: blue; }
  #intro { color: green; }

  .lead { color: purple; }
</style>`
      },
      explain: [
        { l: "4", en: "`body` color and font are inherited by the paragraph… unless something more direct overrides them.", ka: "`body`-ის ფერს და შრიფტს აბზაცი იმემკვიდრებს… თუ რამე უფრო პირდაპირი არ გადაფარავს." },
        { l: "6", en: "A tag selector: the weakest of the three.", ka: "თეგის სელექტორი: სამიდან ყველაზე სუსტი." },
        { l: "7, 10", en: "Two class rules: same specificity, so line 10 (later) beats line 7.", ka: "ორი კლასის წესი: თანაბარი სპეციფიკურობა, ამიტომ მე-10 ხაზი (ბოლო) მე-7-ს ჯობნის." },
        { l: "8", en: "But `#intro` is more specific than any class, so the text is **green**.", ka: "მაგრამ `#intro` ნებისმიერ კლასზე სპეციფიკურია, ამიტომ ტექსტი **მწვანეა**." }
      ],
      practice: [
        {
          task: { en: "`.btn { color: white }` and later `button { color: black }`. A `<button class=\"btn\">`: which color, and why?", ka: "`.btn { color: white }` და შემდეგ `button { color: black }`. `<button class=\"btn\">` — რომელი ფერი და რატომ?" },
          note: { en: "White. The class is more specific than the tag, so order doesn't matter here.", ka: "თეთრი. კლასი თეგზე სპეციფიკურია, ამიტომ თანმიმდევრობას აქ მნიშვნელობა არ აქვს." }
        },
        {
          task: { en: "Set one font for the whole page with a single rule.", ka: "ერთი წესით მთელ გვერდს ერთი შრიფტი მიეცი." },
          solution: { lang: "css", src: `body { font-family: "Inter", "Noto Sans Georgian", sans-serif; }` },
          note: { en: "Every element inherits `font-family` from body.", ka: "ყველა ელემენტი `font-family`-ს body-სგან იმემკვიდრებს." }
        },
        {
          task: { en: "A Bootstrap rule `.btn-primary { background: blue }` beats your `.my-btn { background: red }` on `<button class=\"btn-primary my-btn\">`. Fix it without `!important`.", ka: "Bootstrap-ის წესი `.btn-primary { background: blue }` ჯობნის შენს `.my-btn { background: red }`-ს `<button class=\"btn-primary my-btn\">`-ზე. გაასწორე `!important`-ის გარეშე." },
          solution: { lang: "css", src: `/* option 1: load your CSS file AFTER bootstrap.css */
/* option 2: make your selector more specific */
.btn-primary.my-btn { background: red; }` }
        }
      ],
      tips: [
        { t: "do", en: "In DevTools, crossed-out declarations show which rule lost. It's the fastest way to debug.", ka: "DevTools-ში გადახაზული დეკლარაციები აჩვენებს, რომელმა წესმა წააგო. ეს გამართვის ყველაზე სწრაფი გზაა." },
        { t: "dont", en: "Avoid `!important` except to override third-party code you can't change.", ka: "`!important`-ს მოერიდე, გარდა სხვისი კოდის გადაფარვისა, რომელსაც ვერ შეცვლი." },
        { t: "note", en: "Keep specificity low and flat (mostly single classes): your CSS stays predictable.", ka: "სპეციფიკურობა დაბალი და თანაბარი შეინარჩუნე (ძირითადად ერთი კლასი): CSS პროგნოზირებადი დარჩება." }
      ],
      quiz: [
        { q: { en: "Which selector is the most specific?", ka: "რომელი სელექტორია ყველაზე სპეციფიკური?" }, a: ["p", ".text", "#main", "*"], c: 2, why: { en: "id > class > tag > universal.", ka: "id > class > თეგი > უნივერსალური." } },
        { q: { en: "Two rules with equal specificity: which wins?", ka: "ორი წესი თანაბარი სპეციფიკურობით: რომელი იმარჯვებს?" }, a: [{ en: "The first one", ka: "პირველი" }, { en: "The last one", ka: "ბოლო" }, { en: "Neither", ka: "არცერთი" }], c: 1, why: { en: "That's the cascade: later rules override earlier ones.", ka: "ეს კასკადია: გვიანდელი წესი ადრეულს გადაფარავს." } },
        { q: { en: "Which property is inherited by children?", ka: "რომელ თვისებას იმემკვიდრებენ შვილები?" }, a: ["margin", "border", "color", "background"], c: 2, why: { en: "Text properties like color and font are inherited.", ka: "ტექსტის თვისებები, როგორიცაა ფერი და შრიფტი, მემკვიდრეობით გადადის." } },
        { q: { en: "Why avoid `!important`?", ka: "რატომ ვერიდებით `!important`-ს?" }, a: [{ en: "It makes styles hard to override later", ka: "სტილს შემდეგში ძნელად გადასაფარს ხდის" }, { en: "It's slow", ka: "ნელია" }, { en: "Browsers ignore it", ka: "ბრაუზერები უგულებელყოფენ" }], c: 0, why: { en: "You'd need another `!important` to beat it.", ka: "მის დასამარცხებლად კიდევ ერთი `!important` დაგჭირდება." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_specificity.asp" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "colors",
      title: { en: "Colors and opacity", ka: "ფერები და გამჭვირვალობა" },
      from: { en: "Lectures 3–4", ka: "ლექციები 3–4" },
      keywords: "color background-color hex rgb rgba hsl opacity transparent ფერი",
      theory: {
        en: [
          "`color` changes the **text** color; `background-color` changes the color **behind** the element.",
          "Ways to write a color:\n- a name: `red`, `teal`, `white`\n- HEX: `#4f46e5` (red-green-blue in hexadecimal, 00 to ff each)\n- RGB: `rgb(79, 70, 229)` (each 0 to 255)\n- with transparency: `rgba(0, 0, 0, 0.5)` or `#00000080`\n- HSL: `hsl(243, 75%, 59%)` (hue 0–360, saturation, lightness): easy to make lighter/darker",
          "`opacity` (0 to 1) makes the **whole element** transparent, including its text and children. `0` = invisible, `1` = fully visible. If you only want a see-through background, use `rgba()` instead."
        ],
        ka: [
          "`color` **ტექსტის** ფერს ცვლის; `background-color` — ელემენტის **უკანა** ფონის ფერს.",
          "ფერის ჩაწერის გზები:\n- სახელი: `red`, `teal`, `white`\n- HEX: `#4f46e5` (წითელი-მწვანე-ლურჯი თექვსმეტობითში, თითო 00-დან ff-მდე)\n- RGB: `rgb(79, 70, 229)` (თითო 0-დან 255-მდე)\n- გამჭვირვალობით: `rgba(0, 0, 0, 0.5)` ან `#00000080`\n- HSL: `hsl(243, 75%, 59%)` (ტონი 0–360, გაჯერება, სიღია): ადვილია ღია/მუქი ვარიანტის შექმნა",
          "`opacity` (0-დან 1-მდე) **მთელ ელემენტს** გამჭვირვალეს ხდის, მის ტექსტსა და შვილებთან ერთად. `0` = უხილავი, `1` = სრულად ხილული. თუ მხოლოდ გამჭვირვალე ფონი გინდა, `rgba()` გამოიყენე."
        ]
      },
      code: {
        lang: "css",
        src: `.title   { color: #1c1c22; }
.button  { background-color: rgb(79, 70, 229); color: white; }
.overlay { background-color: rgba(0, 0, 0, 0.5); }
.badge   { background-color: hsl(150, 60%, 90%); color: hsl(150, 60%, 25%); }

.ghost   { opacity: 0.4; }
.hidden  { opacity: 0; }`
      },
      explain: [
        { l: "1", en: "A HEX color for text.", ka: "HEX ფერი ტექსტისთვის." },
        { l: "2", en: "RGB background with white text on top.", ka: "RGB ფონი და ზემოდან თეთრი ტექსტი." },
        { l: "3", en: "Black at 50%: a dark see-through layer, text inside stays solid.", ka: "50%-იანი შავი: მუქი გამჭვირვალე ფენა, შიგნით ტექსტი მკვეთრი რჩება." },
        { l: "4", en: "Same hue (150 = green), different lightness: a matching pair.", ka: "ერთი ტონი (150 = მწვანე), სხვადასხვა სიღია: შეხამებული წყვილი." },
        { l: "6-7", en: "`opacity` fades the whole element, text included.", ka: "`opacity` მთელ ელემენტს აფერმკრთალებს, ტექსტის ჩათვლით." }
      ],
      practice: [
        {
          task: { en: "Make a box with a dark blue background and white text.", ka: "შექმენი ბლოკი მუქი ლურჯი ფონით და თეთრი ტექსტით." },
          solution: { lang: "css", src: `.box { background-color: #1e3a8a; color: #ffffff; padding: 16px; }` }
        },
        {
          task: { en: "Put a 60% black overlay over a hero section, keeping the heading fully white.", ka: "hero სექციას 60%-იანი შავი ფენა დაადე ისე, რომ სათაური სრულად თეთრი დარჩეს." },
          solution: { lang: "css", src: `.hero-overlay { background-color: rgba(0, 0, 0, 0.6); }
.hero-overlay h1 { color: white; }` },
          note: { en: "With `opacity: 0.6` the heading would fade too.", ka: "`opacity: 0.6`-ით სათაურიც გაფერმკრთალდებოდა." }
        },
        {
          task: { en: "Using HSL, create 3 shades of the same purple: light background, normal button, dark text.", ka: "HSL-ით შექმენი ერთი იასამნისფერის 3 ელფერი: ღია ფონი, ჩვეულებრივი ღილაკი, მუქი ტექსტი." },
          solution: { lang: "css", src: `.light  { background: hsl(265, 80%, 95%); }
.normal { background: hsl(265, 80%, 55%); }
.dark   { color: hsl(265, 80%, 25%); }` }
        }
      ],
      tips: [
        { t: "do", en: "Pick colors with the DevTools color picker or Figma and paste HEX values.", ka: "ფერები DevTools-ის ფერის ამრჩევით ან Figma-თი აირჩიე და HEX მნიშვნელობები ჩასვი." },
        { t: "dont", en: "Light gray text on white is hard to read. Keep enough contrast.", ka: "თეთრზე ღია ნაცრისფერი ტექსტი ძნელად იკითხება. საკმარისი კონტრასტი შეინარჩუნე." },
        { t: "note", en: "`opacity: 0` hides an element but it still takes space and can be clicked.", ka: "`opacity: 0` ელემენტს მალავს, მაგრამ ის ადგილს მაინც იკავებს და დაჭერაც შეიძლება." }
      ],
      quiz: [
        { q: { en: "Which property changes the text color?", ka: "რომელი თვისება ცვლის ტექსტის ფერს?" }, a: ["text-color", "color", "font-color", "background-color"], c: 1, why: { en: "Just `color`.", ka: "უბრალოდ `color`." } },
        { q: { en: "What does the 4th number in `rgba(0,0,0,0.5)` mean?", ka: "რას ნიშნავს მე-4 რიცხვი `rgba(0,0,0,0.5)`-ში?" }, a: [{ en: "Transparency (alpha)", ka: "გამჭვირვალობას (ალფა)" }, { en: "Brightness", ka: "სიკაშკაშეს" }, { en: "Blue amount", ka: "ლურჯის რაოდენობას" }], c: 0, why: { en: "a = alpha, 0 to 1.", ka: "a = ალფა, 0-დან 1-მდე." } },
        { q: { en: "`opacity: 0.5` on a card affects…", ka: "`opacity: 0.5` ბარათზე მოქმედებს…" }, a: [{ en: "only the background", ka: "მხოლოდ ფონზე" }, { en: "the whole card including text", ka: "მთელ ბარათზე, ტექსტის ჩათვლით" }, { en: "only the border", ka: "მხოლოდ ჩარჩოზე" }], c: 1, why: { en: "Opacity applies to the element and everything inside.", ka: "opacity ელემენტზე და მის ყველა შიგთავსზე მოქმედებს." } },
        { q: { en: "`#ffffff` is…", ka: "`#ffffff` არის…" }, a: [{ en: "black", ka: "შავი" }, { en: "white", ka: "თეთრი" }, { en: "red", ka: "წითელი" }], c: 1, why: { en: "All channels at maximum = white.", ka: "ყველა არხი მაქსიმუმზე = თეთრი." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_colors.asp" }]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: "units",
      title: { en: "Units: px, %, em, rem, vw, vh", ka: "ერთეულები: px, %, em, rem, vw, vh" },
      from: { en: "Lecture 4", ka: "ლექცია 4" },
      keywords: "px percent em rem vw vh unit size ერთეული ზომა",
      theory: {
        en: [
          "CSS sizes need a unit:\n- `px`: pixels, a fixed size\n- `%`: a percentage of the **parent** element's size\n- `vw` / `vh`: 1% of the screen (viewport) width / height. `100vh` = full screen height\n- `rem`: relative to the **root** (`<html>`) font size, usually 16px. `2rem` = 32px\n- `em`: relative to the font size of the element itself (or its parent, for font-size)",
          "`rem` is great for font sizes and spacing: if the user makes the browser text bigger, the whole layout scales with it. `%` and `vw` are great for widths that should stretch with the screen.",
          "`em` can surprise you: nested `em` font sizes multiply (1.2em inside 1.2em = 1.44×). That's why `rem` is usually safer."
        ],
        ka: [
          "CSS-ში ზომას ერთეული სჭირდება:\n- `px`: პიქსელი, ფიქსირებული ზომა\n- `%`: **მშობელი** ელემენტის ზომის პროცენტი\n- `vw` / `vh`: ეკრანის (viewport) სიგანის / სიმაღლის 1%. `100vh` = ეკრანის სრული სიმაღლე\n- `rem`: **root** (`<html>`) ელემენტის შრიფტის ზომის მიხედვით, ჩვეულებრივ 16px. `2rem` = 32px\n- `em`: თავად ელემენტის (ან font-size-ის შემთხვევაში მშობლის) შრიფტის ზომის მიხედვით",
          "`rem` შრიფტის ზომებისა და დაშორებებისთვის შესანიშნავია: თუ მომხმარებელი ბრაუზერში ტექსტს გაადიდებს, მთელი განლაგება მასთან ერთად გაიზრდება. `%` და `vw` კარგია სიგანისთვის, რომელიც ეკრანთან ერთად უნდა გაიჭიმოს.",
          "`em` შეიძლება მოულოდნელი იყოს: ჩადგმული `em` შრიფტის ზომები მრავლდება (1.2em 1.2em-ში = 1.44×). ამიტომ `rem` ჩვეულებრივ უფრო უსაფრთხოა."
        ]
      },
      code: {
        lang: "css",
        src: `html { font-size: 16px; }

.hero      { height: 100vh; }
.container { width: 90%; max-width: 1200px; margin: 0 auto; }
.sidebar   { width: 25%; }

h1   { font-size: 2.5rem; }
p    { font-size: 1rem; margin-bottom: 1.5rem; }
.btn { padding: 0.5em 1em; }
.btn.big { font-size: 1.25rem; }

.logo { width: 120px; }`
      },
      explain: [
        { l: "1", en: "The root size: 1rem = 16px.", ka: "root ზომა: 1rem = 16px." },
        { l: "3", en: "The hero fills exactly one screen height.", ka: "hero ზუსტად ერთი ეკრანის სიმაღლეს იკავებს." },
        { l: "4", en: "90% of the parent, but never wider than 1200px; `margin: 0 auto` centers it.", ka: "მშობლის 90%, მაგრამ არასდროს 1200px-ზე ფართო; `margin: 0 auto` ცენტრში აყენებს." },
        { l: "7", en: "2.5 × 16 = 40px.", ka: "2.5 × 16 = 40px." },
        { l: "9-10", en: "Padding in `em` grows with the button's own font, so the big button gets bigger padding automatically.", ka: "`em`-ში padding ღილაკის შრიფტთან ერთად იზრდება, ამიტომ დიდ ღილაკს padding-იც ავტომატურად ეზრდება." },
        { l: "12", en: "A logo usually has a fixed size: px is fine.", ka: "ლოგოს ჩვეულებრივ ფიქსირებული ზომა აქვს: px სავსებით კარგია." }
      ],
      practice: [
        {
          task: { en: "Make a section exactly as tall as the screen.", ka: "გახადე სექცია ზუსტად ეკრანის სიმაღლის." },
          solution: { lang: "css", src: `section.full { height: 100vh; }` }
        },
        {
          task: { en: "If `html { font-size: 16px }`, how many pixels are `1.5rem`, `0.75rem` and `3rem`?", ka: "თუ `html { font-size: 16px }`, რამდენი პიქსელია `1.5rem`, `0.75rem` და `3rem`?" },
          note: { en: "24px, 12px, 48px.", ka: "24px, 12px, 48px." }
        },
        {
          task: { en: "Make a centered content column: 92% wide on phones but max 960px on big screens, with 2rem spacing below.", ka: "შექმენი ცენტრში მდგარი კონტენტის სვეტი: ტელეფონზე 92% სიგანის, დიდ ეკრანზე მაქსიმუმ 960px, ქვემოთ 2rem დაშორებით." },
          solution: { lang: "css", src: `.content {
  width: 92%;
  max-width: 960px;
  margin: 0 auto 2rem;
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use `rem` for font sizes and spacing, `%`/`max-width` for layout widths.", ka: "შრიფტისა და დაშორებებისთვის `rem`, განლაგების სიგანისთვის `%`/`max-width` გამოიყენე." },
        { t: "dont", en: "Don't forget the unit: `width: 100` does nothing. Only `0` can be written without a unit.", ka: "ერთეული არ დაგავიწყდეს: `width: 100` არაფერს აკეთებს. ერთეულის გარეშე მხოლოდ `0` შეიძლება." },
        { t: "note", en: "`100vh` on phones can be taller than the visible area (address bar). `100dvh` fixes that in modern browsers.", ka: "ტელეფონზე `100vh` შეიძლება ხილულ არეზე მაღალი იყოს (მისამართის ზოლის გამო). თანამედროვე ბრაუზერებში ამას `100dvh` ასწორებს." }
      ],
      quiz: [
        { q: { en: "`rem` is relative to…", ka: "`rem` დამოკიდებულია…" }, a: [{ en: "the root (html) font size", ka: "root (html) შრიფტის ზომაზე" }, { en: "the parent width", ka: "მშობლის სიგანეზე" }, { en: "the screen", ka: "ეკრანზე" }], c: 0, why: { en: "r = root.", ka: "r = root." } },
        { q: { en: "`50%` width means 50% of…", ka: "`50%` სიგანე ნიშნავს 50%-ს…" }, a: [{ en: "the screen", ka: "ეკრანის" }, { en: "the parent element", ka: "მშობელი ელემენტის" }, { en: "the font size", ka: "შრიფტის ზომის" }], c: 1, why: { en: "Percentages refer to the containing (parent) block.", ka: "პროცენტი მშობელ ბლოკს ეხება." } },
        { q: { en: "Which makes an element as tall as the screen?", ka: "რომელი ხდის ელემენტს ეკრანის სიმაღლის?" }, a: ["height: 100%", "height: 100vh", "height: 100rem", "height: screen"], c: 1, why: { en: "vh = viewport height.", ka: "vh = viewport-ის სიმაღლე." } },
        { q: { en: "With root 16px, `2rem` = ?", ka: "როცა root 16px-ია, `2rem` = ?" }, a: ["16px", "18px", "32px", "2px"], c: 2, why: { en: "2 × 16.", ka: "2 × 16." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_units.asp" }]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: "text-fonts",
      title: { en: "Text and font properties", ka: "ტექსტისა და შრიფტის თვისებები" },
      from: { en: "Lectures 3–4, 10", ka: "ლექციები 3–4, 10" },
      keywords: "font-size font-weight font-style font-family text-align text-decoration line-height letter-spacing text-transform",
      theory: {
        en: [
          "The main text properties:\n- `font-family`: the font, with fallbacks: `\"Inter\", sans-serif`\n- `font-size`: size\n- `font-weight`: thickness (`400` normal, `700` bold, or `bold`)\n- `font-style`: `normal`, `italic`, `oblique`\n- `text-align`: horizontal alignment: `left`, `center`, `right`, `justify`\n- `text-decoration`: `none`, `underline`, `line-through` (often used to remove the underline from links)\n- `line-height`: space between lines (1.5–1.7 is comfortable for reading)\n- `letter-spacing`, `text-transform: uppercase`",
          "Always list a generic family at the end (`serif`, `sans-serif`, `monospace`): if the first font is missing, the browser uses the next one.",
          "For Georgian text, choose a font that has Georgian letters (e.g. Noto Sans Georgian, FiraGO, BPG fonts), otherwise the browser falls back to a system font."
        ],
        ka: [
          "ტექსტის ძირითადი თვისებები:\n- `font-family`: შრიფტი, სათადარიგოებით: `\"Inter\", sans-serif`\n- `font-size`: ზომა\n- `font-weight`: სისქე (`400` ჩვეულებრივი, `700` მსხვილი, ან `bold`)\n- `font-style`: `normal`, `italic`, `oblique`\n- `text-align`: ჰორიზონტალური გასწორება: `left`, `center`, `right`, `justify`\n- `text-decoration`: `none`, `underline`, `line-through` (ხშირად ბმულიდან ხაზგასმის მოსაშორებლად)\n- `line-height`: ხაზებს შორის მანძილი (კითხვისთვის 1.5–1.7 კომფორტულია)\n- `letter-spacing`, `text-transform: uppercase`",
          "ბოლოს ყოველთვის ზოგადი ოჯახი ჩაწერე (`serif`, `sans-serif`, `monospace`): თუ პირველი შრიფტი არ არის, ბრაუზერი შემდეგს გამოიყენებს.",
          "ქართული ტექსტისთვის აირჩიე შრიფტი, რომელსაც ქართული ასოები აქვს (მაგ. Noto Sans Georgian, FiraGO, BPG შრიფტები), თორემ ბრაუზერი სისტემურ შრიფტზე გადავა."
        ]
      },
      code: {
        lang: "css",
        src: `body {
  font-family: "Noto Sans Georgian", Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #222;
}

h1 {
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.5px;
}

.label   { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 1px; }
.old     { text-decoration: line-through; }
.quote   { font-style: italic; }
nav a    { text-decoration: none; }
nav a:hover { text-decoration: underline; }`
      },
      explain: [
        { l: "2", en: "First choice, then fallbacks, ending with a generic family.", ka: "პირველი არჩევანი, შემდეგ სათადარიგოები, ბოლოს ზოგადი ოჯახი." },
        { l: "4", en: "A unitless line-height: 1.6 × the font size.", ka: "ერთეულის გარეშე line-height: შრიფტის ზომა × 1.6." },
        { l: "10-11", en: "Bold and centered heading.", ka: "მსხვილი და ცენტრში მდგარი სათაური." },
        { l: "15", en: "Small uppercase labels with a little extra spacing.", ka: "პატარა, დიდი ასოებით დაწერილი წარწერები ოდნავ მეტი დაშორებით." },
        { l: "18-19", en: "Remove the underline from links, show it again on hover.", ka: "ბმულს ხაზგასმას ვაშორებთ და hover-ზე ისევ ვაჩენთ." }
      ],
      practice: [
        {
          task: { en: "Center all `h2` headings and make them 28px.", ka: "ყველა `h2` ცენტრში დააყენე და 28px გახადე." },
          solution: { lang: "css", src: `h2 { text-align: center; font-size: 28px; }` }
        },
        {
          task: { en: "Remove the underline from menu links and make them bold.", ka: "მენიუს ბმულებს ხაზგასმა მოაშორე და მსხვილი გახადე." },
          solution: { lang: "css", src: `nav a { text-decoration: none; font-weight: 700; }` }
        },
        {
          task: { en: "Style a blog article for comfortable reading: Georgian-friendly font, 18px, line-height 1.7, max 70 characters per line.", ka: "გასტილე ბლოგის სტატია კომფორტული კითხვისთვის: ქართულის მხარდაჭერით, 18px, line-height 1.7, ხაზზე მაქსიმუმ 70 სიმბოლო." },
          solution: { lang: "css", src: `article {
  font-family: "Noto Sans Georgian", sans-serif;
  font-size: 18px;
  line-height: 1.7;
  max-width: 70ch;
}` },
          note: { en: "`ch` = the width of the \"0\" character, handy for line length.", ka: "`ch` = სიმბოლო „0“-ის სიგანე, ხაზის სიგრძისთვის მოსახერხებელია." }
        }
      ],
      tips: [
        { t: "do", en: "Use 2–3 font sizes and 2 weights per page: it looks calmer.", ka: "გვერდზე 2–3 შრიფტის ზომა და 2 სისქე გამოიყენე: უფრო მშვიდად გამოიყურება." },
        { t: "dont", en: "`text-align: justify` creates ugly gaps on narrow screens.", ka: "`text-align: justify` ვიწრო ეკრანზე უშნო ხვრელებს ქმნის." },
        { t: "note", en: "`text-align` aligns the *content* of a block. To center the block itself, use `margin: 0 auto` or Flexbox.", ka: "`text-align` ბლოკის *შიგთავსს* ასწორებს. თავად ბლოკის ცენტრში დასაყენებლად `margin: 0 auto` ან Flexbox გამოიყენე." }
      ],
      quiz: [
        { q: { en: "Which removes the underline from links?", ka: "რომელი აშორებს ბმულს ხაზგასმას?" }, a: ["font-style: none", "text-decoration: none", "underline: false", "link-style: none"], c: 1, why: { en: "text-decoration controls underlines.", ka: "ხაზგასმას text-decoration მართავს." } },
        { q: { en: "`font-weight: 700` means…", ka: "`font-weight: 700` ნიშნავს…" }, a: [{ en: "bold", ka: "მსხვილს" }, { en: "700px", ka: "700px-ს" }, { en: "italic", ka: "დახრილს" }], c: 0, why: { en: "400 = normal, 700 = bold.", ka: "400 = ჩვეულებრივი, 700 = მსხვილი." } },
        { q: { en: "Why end `font-family` with `sans-serif`?", ka: "რატომ ვამთავრებთ `font-family`-ს `sans-serif`-ით?" }, a: [{ en: "As a fallback if other fonts are missing", ka: "სათადარიგოდ, თუ სხვა შრიფტები არ არის" }, { en: "It's required syntax", ka: "ეს სავალდებულო სინტაქსია" }, { en: "It makes text bold", ka: "ტექსტს ამსხვილებს" }], c: 0, why: { en: "The browser always has some sans-serif font.", ka: "ბრაუზერს ყოველთვის აქვს რომელიმე sans-serif შრიფტი." } },
        { q: { en: "Which property sets the space between lines?", ka: "რომელი თვისება ადგენს ხაზებს შორის მანძილს?" }, a: ["letter-spacing", "line-height", "word-spacing", "margin"], c: 1, why: { en: "line-height.", ka: "line-height." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Fundamentals" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_text.asp" }]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: "font-face",
      title: { en: "Custom fonts: @font-face and Google Fonts", ka: "საკუთარი შრიფტები: @font-face და Google Fonts" },
      from: { en: "Lecture 4", ka: "ლექცია 4" },
      keywords: "@font-face font-family src url google fonts woff2 შრიფტი",
      theory: {
        en: [
          "`@font-face` lets us install our **own font file** on the website. Inside it:\n- `font-family`: the name we give the font, to use later\n- `src`: the address of the font file, where the browser gets it from",
          "After that we use the name like any other font: `font-family: \"MyFont\", sans-serif;`. The best file format for the web is `.woff2` (small and fast).",
          "**Google Fonts** is a free library: choose a font at fonts.google.com, copy the `<link>` into your `<head>`, then use the `font-family` they show you. Many fonts there support Georgian (filter by the Georgian language)."
        ],
        ka: [
          "`@font-face` საშუალებას გვაძლევს, საიტზე **საკუთარი შრიფტის ფაილი** დავაყენოთ. მის შიგნით:\n- `font-family`: სახელი, რომელსაც შრიფტს ვარქმევთ, რომ შემდეგ გამოვიყენოთ\n- `src`: შრიფტის ფაილის მისამართი, საიდანაც ბრაუზერი მას აიღებს",
          "ამის შემდეგ სახელს სხვა შრიფტივით ვიყენებთ: `font-family: \"MyFont\", sans-serif;`. ვებისთვის საუკეთესო ფორმატია `.woff2` (პატარა და სწრაფი).",
          "**Google Fonts** უფასო ბიბლიოთეკაა: აირჩიე შრიფტი fonts.google.com-ზე, დააკოპირე `<link>` შენს `<head>`-ში და გამოიყენე `font-family`, რომელსაც გაჩვენებენ. იქ ბევრ შრიფტს ქართულის მხარდაჭერა აქვს (გაფილტრე Georgian ენით)."
        ]
      },
      code: {
        lang: "css",
        src: `/* 1. our own font file */
@font-face {
  font-family: "BPG Nino";
  src: url("../fonts/bpg-nino.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}

h1 {
  font-family: "BPG Nino", sans-serif;
}

/* 2. Google Fonts: this line goes in the HTML <head>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;700&display=swap" rel="stylesheet">
*/
body {
  font-family: "Noto Sans Georgian", sans-serif;
}`
      },
      explain: [
        { l: "2-7", en: "Registers a font named \"BPG Nino\" from a file in the `fonts` folder.", ka: "არეგისტრირებს შრიფტს სახელით „BPG Nino“ `fonts` საქაღალდის ფაილიდან." },
        { l: "4", en: "The path is relative to the CSS file, so `../` climbs out of `css/`.", ka: "მისამართი CSS ფაილის მიმართ ფარდობითია, ამიტომ `../` `css/`-დან ამოდის." },
        { l: "6", en: "`swap`: show a fallback font immediately, then switch when ours loads (no invisible text).", ka: "`swap`: ეგრევე სათადარიგო შრიფტი გამოჩნდეს და ჩვენი ჩატვირთვისას შეიცვალოს (უხილავი ტექსტის გარეშე)." },
        { l: "9-11", en: "Use the registered name.", ka: "დარეგისტრირებული სახელის გამოყენება." },
        { l: "14", en: "The Google Fonts link (weights 400 and 700).", ka: "Google Fonts-ის ბმული (სისქეები 400 და 700)." }
      ],
      practice: [
        {
          task: { en: "Add the Google font \"Roboto\" to your page and use it for the body.", ka: "დაამატე Google შრიფტი „Roboto“ და გამოიყენე body-სთვის." },
          solution: { lang: "html", src: `<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
<style>
  body { font-family: "Roboto", sans-serif; }
</style>` }
        },
        {
          task: { en: "You have `fonts/title.woff2`. Register it as \"Title\" and use it for h1 only.", ka: "გაქვს `fonts/title.woff2`. დაარეგისტრირე „Title“ სახელით და მხოლოდ h1-სთვის გამოიყენე." },
          solution: { lang: "css", src: `@font-face {
  font-family: "Title";
  src: url("fonts/title.woff2") format("woff2");
}
h1 { font-family: "Title", serif; }` }
        },
        {
          task: { en: "Your custom font doesn't load. Name three things to check.", ka: "შენი შრიფტი არ იტვირთება. დაასახელე სამი რამ, რაც უნდა შეამოწმო." },
          note: { en: "1) The path in `src` (relative to the CSS file!). 2) The name in `font-family` matches exactly. 3) DevTools → Network: is the file 404? Also check the file isn't `.ttf` named `.woff2`.", ka: "1) `src`-ის მისამართი (CSS ფაილის მიმართ!). 2) `font-family`-ში სახელი ზუსტად ემთხვევა. 3) DevTools → Network: ფაილი 404 ხომ არ არის? ასევე შეამოწმე, `.ttf` ფაილს `.woff2` ხომ არ ჰქვია." }
        }
      ],
      tips: [
        { t: "do", en: "Load only the weights you use (e.g. 400 and 700): each weight is a separate download.", ka: "ჩატვირთე მხოლოდ ის სისქეები, რომლებსაც იყენებ (მაგ. 400 და 700): თითოეული ცალკე ჩამოტვირთვაა." },
        { t: "dont", en: "Don't use 4 different fonts on one site; 1–2 is enough.", ka: "ერთ საიტზე 4 სხვადასხვა შრიფტს ნუ გამოიყენებ; 1–2 საკმარისია." },
        { t: "note", en: "Check a font's license before using it on a commercial site.", ka: "კომერციულ საიტზე შრიფტის გამოყენებამდე მისი ლიცენზია შეამოწმე." }
      ],
      quiz: [
        { q: { en: "What does `src` do inside `@font-face`?", ka: "რას აკეთებს `src` `@font-face`-ში?" }, a: [{ en: "Gives the font file's address", ka: "შრიფტის ფაილის მისამართს იძლევა" }, { en: "Sets the size", ka: "ზომას ადგენს" }, { en: "Names the font", ka: "შრიფტს სახელს არქმევს" }], c: 0, why: { en: "`font-family` names it; `src` points to the file.", ka: "`font-family` სახელს არქმევს; `src` ფაილზე მიუთითებს." } },
        { q: { en: "Best font file format for the web?", ka: "საუკეთესო შრიფტის ფორმატი ვებისთვის?" }, a: [".ttf", ".woff2", ".otf", ".doc"], c: 1, why: { en: "woff2 is compressed and supported everywhere.", ka: "woff2 შეკუმშულია და ყველგან მუშაობს." } },
        { q: { en: "Where does the Google Fonts `<link>` go?", ka: "სად იწერება Google Fonts-ის `<link>`?" }, a: ["<head>", { en: "inside CSS", ka: "CSS-ში" }, "<footer>"], c: 0, why: { en: "It's a stylesheet link, so it goes in the head.", ka: "ეს სტილის ფაილის ბმულია, ამიტომ head-ში იწერება." } },
        { q: { en: "`font-display: swap` means…", ka: "`font-display: swap` ნიშნავს…" }, a: [{ en: "show a fallback font until ours loads", ka: "სანამ ჩვენი შრიფტი ჩაიტვირთება, სათადარიგო ჩანდეს" }, { en: "swap bold and italic", ka: "მსხვილი და დახრილი შეიცვალოს" }, { en: "hide text", ka: "ტექსტი დაიმალოს" }], c: 0, why: { en: "Text stays readable while loading.", ka: "ჩატვირთვისას ტექსტი წაკითხვადი რჩება." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face" }, { t: "Google Fonts", u: "https://fonts.google.com/?subset=georgian" }]
    },

    /* ---------------------------------------------------- 8 */
    {
      id: "box-model",
      title: { en: "The box model", ka: "ბოქს-მოდელი (box model)" },
      from: { en: "Lectures 4–5", ka: "ლექციები 4–5" },
      keywords: "margin padding border box-sizing border-box width height reset * shorthand",
      theory: {
        en: [
          "Every element is a **box** with four layers, from inside out:\n- **content**: the text or image\n- **padding**: inner space, between the content and the border\n- **border**: the frame\n- **margin**: outer space, between this element and others",
          "Shorthand goes clockwise from the top: `padding: 10px 20px 30px 40px;` = top, right, bottom, left. Two values `padding: 10px 20px` = top/bottom 10, left/right 20. One value = all four sides.",
          "By default `width` is only the content, so padding and border are **added** to it (a 200px box with 20px padding is 240px wide). `box-sizing: border-box` includes padding and border in the width, which makes sizes predictable. That's why in class we start every project with:",
          "`* { margin: 0; padding: 0; box-sizing: border-box; }`: removes the browser's default spacing from all elements and switches everything to border-box."
        ],
        ka: [
          "ყველა ელემენტი **ყუთია** ოთხი ფენით, შიგნიდან გარეთ:\n- **content**: ტექსტი ან სურათი\n- **padding**: შიდა სივრცე, კონტენტსა და ჩარჩოს შორის\n- **border**: ჩარჩო\n- **margin**: გარე სივრცე, ამ ელემენტსა და სხვებს შორის",
          "მოკლე ჩანაწერი ზემოდან საათის ისრის მიმართულებით მიდის: `padding: 10px 20px 30px 40px;` = ზედა, მარჯვენა, ქვედა, მარცხენა. ორი მნიშვნელობა `padding: 10px 20px` = ზედა/ქვედა 10, მარცხენა/მარჯვენა 20. ერთი მნიშვნელობა = ოთხივე მხარე.",
          "ნაგულისხმევად `width` მხოლოდ კონტენტია, ამიტომ padding და border მას **ემატება** (200px ყუთი 20px padding-ით 240px სიგანისაა). `box-sizing: border-box` padding-ს და border-ს სიგანეში ითვლის, რაც ზომებს პროგნოზირებადს ხდის. ამიტომ კლასში ყველა პროექტს ასე ვიწყებთ:",
          "`* { margin: 0; padding: 0; box-sizing: border-box; }`: ყველა ელემენტს ბრაუზერის ნაგულისხმევ დაშორებებს აშორებს და ყველაფერს border-box-ზე გადაიყვანს."
        ]
      },
      code: {
        lang: "css",
        src: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #ddd;
  margin: 0 auto 24px;
}

.btn {
  padding: 10px 24px;
  margin-right: 8px;
}

.box-a { padding: 5px 10px 15px 20px; }`
      },
      explain: [
        { l: "1-5", en: "The reset from class: no default spacing, border-box everywhere.", ka: "კლასის reset: ნაგულისხმევი დაშორებების გარეშე, ყველგან border-box." },
        { l: "8-10", en: "With border-box the card is exactly 300px wide, padding and border included.", ka: "border-box-ით ბარათი ზუსტად 300px სიგანისაა, padding-ისა და border-ის ჩათვლით." },
        { l: "11", en: "Top 0, left/right auto (centers it), bottom 24px.", ka: "ზედა 0, მარცხენა/მარჯვენა auto (ცენტრში აყენებს), ქვედა 24px." },
        { l: "15", en: "Two values: 10px top and bottom, 24px left and right.", ka: "ორი მნიშვნელობა: 10px ზემოთ და ქვემოთ, 24px მარცხნივ და მარჯვნივ." },
        { l: "19", en: "Four values: top 5, right 10, bottom 15, left 20.", ka: "ოთხი მნიშვნელობა: ზედა 5, მარჯვენა 10, ქვედა 15, მარცხენა 20." }
      ],
      practice: [
        {
          task: { en: "Give a box 16px of inner space on all sides and 32px of space below it.", ka: "ბლოკს ყველა მხრიდან 16px შიდა სივრცე და ქვემოთ 32px დაშორება მიეცი." },
          solution: { lang: "css", src: `.box { padding: 16px; margin-bottom: 32px; }` }
        },
        {
          task: { en: "Without border-box: `width: 200px; padding: 10px; border: 5px solid`. What is the real width?", ka: "border-box-ის გარეშე: `width: 200px; padding: 10px; border: 5px solid`. რეალურად რამდენია სიგანე?" },
          note: { en: "200 + 10 + 10 + 5 + 5 = 230px. With `box-sizing: border-box` it's exactly 200px.", ka: "200 + 10 + 10 + 5 + 5 = 230px. `box-sizing: border-box`-ით ზუსტად 200px." }
        },
        {
          task: { en: "Make two side-by-side buttons with 12px vertical and 28px horizontal padding and 10px gap between them, using margin.", ka: "შექმენი ორი გვერდიგვერდ ღილაკი, ვერტიკალურად 12px და ჰორიზონტალურად 28px padding-ით, მათ შორის 10px დაშორებით margin-ის გამოყენებით." },
          solution: { lang: "css", src: `.btn {
  padding: 12px 28px;
  margin-right: 10px;
}
.btn:last-child { margin-right: 0; }` }
        }
      ],
      tips: [
        { t: "do", en: "Start every project with the `*` reset.", ka: "ყველა პროექტი `*` reset-ით დაიწყე." },
        { t: "do", en: "Use DevTools → Computed: the box diagram shows margin, border, padding and content.", ka: "გამოიყენე DevTools → Computed: ყუთის დიაგრამა აჩვენებს margin-ს, border-ს, padding-სა და კონტენტს." },
        { t: "dont", en: "Vertical margins between two blocks **collapse**: 20px + 30px becomes 30px, not 50px.", ka: "ორ ბლოკს შორის ვერტიკალური margin-ები **ერთიანდება**: 20px + 30px ხდება 30px და არა 50px." },
        { t: "note", en: "padding = inside (has the background color), margin = outside (always transparent).", ka: "padding = შიგნით (ფონის ფერი აქვს), margin = გარეთ (ყოველთვის გამჭვირვალეა)." }
      ],
      quiz: [
        { q: { en: "Which is the space INSIDE the border?", ka: "რომელია სივრცე ჩარჩოს შიგნით?" }, a: ["margin", "padding", "outline", "gap"], c: 1, why: { en: "padding = inner space; margin = outer space.", ka: "padding = შიდა სივრცე; margin = გარე სივრცე." } },
        { q: { en: "`margin: 10px 20px` means…", ka: "`margin: 10px 20px` ნიშნავს…" }, a: [{ en: "top/bottom 10, left/right 20", ka: "ზედა/ქვედა 10, მარცხენა/მარჯვენა 20" }, { en: "left 10, right 20", ka: "მარცხენა 10, მარჯვენა 20" }, { en: "top 10, bottom 20", ka: "ზედა 10, ქვედა 20" }], c: 0, why: { en: "Two values = vertical, horizontal.", ka: "ორი მნიშვნელობა = ვერტიკალური, ჰორიზონტალური." } },
        { q: { en: "What does `box-sizing: border-box` do?", ka: "რას აკეთებს `box-sizing: border-box`?" }, a: [{ en: "Includes padding and border in the width", ka: "padding-ს და border-ს სიგანეში ითვლის" }, { en: "Adds a border", ka: "ჩარჩოს ამატებს" }, { en: "Removes margin", ka: "margin-ს აშორებს" }], c: 0, why: { en: "Width becomes the full visible width.", ka: "სიგანე მთლიან ხილულ სიგანედ იქცევა." } },
        { q: { en: "How do you center a block that has a width?", ka: "როგორ დავაყენოთ ცენტრში ბლოკი, რომელსაც სიგანე აქვს?" }, a: ["text-align: center", "margin: 0 auto", "padding: auto", "center: true"], c: 1, why: { en: "Auto left/right margins split the free space equally.", ka: "auto მარცხენა/მარჯვენა margin თავისუფალ სივრცეს თანაბრად ყოფს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_boxmodel.asp" }]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: "borders-shadows",
      title: { en: "Borders, rounded corners, shadows", ka: "ჩარჩოები, მომრგვალებული კუთხეები, ჩრდილები" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "border border-radius box-shadow text-shadow outline circle",
      theory: {
        en: [
          "`border` is a shorthand for three things: width, style and color: `border: 2px solid #333;`. Styles: `solid`, `dashed`, `dotted`, `double`, `none`. You can style one side only: `border-bottom: 1px solid #eee;`.",
          "`border-radius` rounds the corners: `8px` for soft corners, `50%` on a square makes a **circle** (great for avatars).",
          "`box-shadow: x y blur spread color;` adds a shadow around a box, e.g. `0 4px 12px rgba(0,0,0,0.1)`. `text-shadow: x y blur color;` does the same for text. Soft, light shadows look modern; hard black ones look old."
        ],
        ka: [
          "`border` სამი რამის მოკლე ჩანაწერია: სისქე, სტილი და ფერი: `border: 2px solid #333;`. სტილები: `solid`, `dashed`, `dotted`, `double`, `none`. შეგიძლია მხოლოდ ერთი მხარე გასტილო: `border-bottom: 1px solid #eee;`.",
          "`border-radius` კუთხეებს ამრგვალებს: `8px` რბილი კუთხეებისთვის, კვადრატზე `50%` **წრეს** ქმნის (ავატარებისთვის შესანიშნავია).",
          "`box-shadow: x y blur spread color;` ყუთს ჩრდილს უმატებს, მაგ. `0 4px 12px rgba(0,0,0,0.1)`. `text-shadow: x y blur color;` იგივეს ტექსტისთვის აკეთებს. რბილი, ღია ჩრდილები თანამედროვედ გამოიყურება; მკვეთრი შავი — მოძველებულად."
        ]
      },
      code: {
        lang: "css",
        src: `.card {
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid white;
}

.divider { border-bottom: 1px dashed #ccc; }

.hero h1 { text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4); }`
      },
      explain: [
        { l: "2", en: "A thin light gray frame.", ka: "წვრილი ღია ნაცრისფერი ჩარჩო." },
        { l: "3", en: "Rounded corners.", ka: "მომრგვალებული კუთხეები." },
        { l: "4", en: "x = 0, y = 4px down, 16px blur, black at 8%: a soft shadow.", ka: "x = 0, y = 4px ქვემოთ, 16px გაბუნდოვნება, 8%-იანი შავი: რბილი ჩრდილი." },
        { l: "8-10", en: "A square + 50% radius = a perfect circle.", ka: "კვადრატი + 50% რადიუსი = იდეალური წრე." },
        { l: "16", en: "A shadow behind text helps it stay readable on photos.", ka: "ტექსტის უკან ჩრდილი ფოტოზე ტექსტს წაკითხვადს ტოვებს." }
      ],
      practice: [
        {
          task: { en: "Give a button a 2px solid border in your accent color and 6px rounded corners.", ka: "ღილაკს მიეცი 2px solid ჩარჩო შენი აქცენტის ფერით და 6px მომრგვალებული კუთხეები." },
          solution: { lang: "css", src: `.btn { border: 2px solid #4f46e5; border-radius: 6px; }` }
        },
        {
          task: { en: "Make a round profile picture 120px wide.", ka: "შექმენი 120px სიგანის მრგვალი პროფილის სურათი." },
          solution: { lang: "css", src: `.profile-pic {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}` },
          note: { en: "`object-fit: cover` stops a rectangular photo from being stretched.", ka: "`object-fit: cover` მართკუთხა ფოტოს გაწელვას აჩერებს." }
        },
        {
          task: { en: "Make a card that \"lifts\" on hover: the shadow gets bigger.", ka: "შექმენი ბარათი, რომელიც hover-ზე „იწევა“: ჩრდილი იზრდება." },
          solution: { lang: "css", src: `.card {
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 12px 28px rgba(0,0,0,0.15);
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use one radius value across the whole site (e.g. 8px) for a consistent look.", ka: "მთელ საიტზე ერთი რადიუსი გამოიყენე (მაგ. 8px), რომ იერი ერთიანი იყოს." },
        { t: "dont", en: "`border: 1px` alone shows nothing: the style (`solid`) is required.", ka: "მხოლოდ `border: 1px` არაფერს აჩვენებს: სტილი (`solid`) აუცილებელია." },
        { t: "note", en: "Borders add to the size unless you use `box-sizing: border-box`.", ka: "ჩარჩო ზომას ემატება, თუ `box-sizing: border-box` არ გაქვს." }
      ],
      quiz: [
        { q: { en: "How do you make a square element a circle?", ka: "როგორ ვაქციოთ კვადრატული ელემენტი წრედ?" }, a: ["border-radius: 50%", "border: circle", "shape: round", "radius: 100px"], c: 0, why: { en: "50% radius on each corner of a square = circle.", ka: "კვადრატის თითო კუთხეზე 50% რადიუსი = წრე." } },
        { q: { en: "What's missing in `border: 2px red;`?", ka: "რა აკლია `border: 2px red;`-ს?" }, a: [{ en: "the style (e.g. solid)", ka: "სტილი (მაგ. solid)" }, { en: "nothing", ka: "არაფერი" }, { en: "the radius", ka: "რადიუსი" }], c: 0, why: { en: "Without a style the border is not drawn.", ka: "სტილის გარეშე ჩარჩო არ იხატება." } },
        { q: { en: "In `box-shadow: 0 4px 12px black`, what is `12px`?", ka: "`box-shadow: 0 4px 12px black`-ში რა არის `12px`?" }, a: [{ en: "the blur", ka: "გაბუნდოვნება" }, { en: "the x offset", ka: "x წანაცვლება" }, { en: "the border width", ka: "ჩარჩოს სისქე" }], c: 0, why: { en: "Order: x, y, blur, (spread), color.", ka: "თანმიმდევრობა: x, y, blur, (spread), ფერი." } },
        { q: { en: "Which property adds a shadow to text?", ka: "რომელი თვისება ამატებს ტექსტს ჩრდილს?" }, a: ["box-shadow", "text-shadow", "font-shadow", "shadow"], c: 1, why: { en: "text-shadow.", ka: "text-shadow." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css3_borders.asp" }]
    },

    /* ---------------------------------------------------- 10 */
    {
      id: "display",
      title: { en: "display: block, inline, inline-block, none", ka: "display: block, inline, inline-block, none" },
      from: { en: "Lecture 4", ka: "ლექცია 4" },
      keywords: "display block inline inline-block none hide",
      theory: {
        en: [
          "`display` changes how an element is laid out:\n- `block`: starts on a new line, full width, accepts width/height\n- `inline`: stays in the line of text, **ignores** width/height and vertical margin\n- `inline-block`: stays in the line **but** accepts width, height and padding (good for buttons and badges)\n- `none`: the element disappears completely, as if it were not there\n- `flex` / `grid`: layout systems (their own lessons)",
          "`display: none` removes the element from the layout (no space). Compare with `visibility: hidden` or `opacity: 0`, which hide it but keep its space.",
          "We change `display` a lot: making links in a menu `inline-block`, hiding a mobile menu with `none`, and switching to `flex` for layouts."
        ],
        ka: [
          "`display` ცვლის, როგორ ლაგდება ელემენტი:\n- `block`: ახალ ხაზზე იწყება, მთელ სიგანეს იკავებს, width/height-ს იღებს\n- `inline`: ტექსტის ხაზში რჩება, width/height-ს და ვერტიკალურ margin-ს **უგულებელყოფს**\n- `inline-block`: ხაზში რჩება, **მაგრამ** width-ს, height-ს და padding-ს იღებს (ღილაკებისა და ბეჯებისთვის კარგია)\n- `none`: ელემენტი მთლიანად ქრება, თითქოს არ არსებობს\n- `flex` / `grid`: განლაგების სისტემები (მათ ცალკე გაკვეთილები აქვთ)",
          "`display: none` ელემენტს განლაგებიდან შლის (ადგილს არ იკავებს). შეადარე `visibility: hidden`-ს ან `opacity: 0`-ს, რომლებიც მალავს, მაგრამ ადგილს ინარჩუნებს.",
          "`display`-ს ხშირად ვცვლით: მენიუს ბმულებს `inline-block`-ად ვაქცევთ, მობილურ მენიუს `none`-ით ვმალავთ და განლაგებისთვის `flex`-ზე გადავდივართ."
        ]
      },
      code: {
        lang: "css",
        src: `nav a {
  display: inline-block;
  padding: 8px 16px;
}

.badge {
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
}

img { display: block; }

.mobile-menu { display: none; }

.secret-a { display: none; }        /* gone, no space left */
.secret-b { visibility: hidden; }   /* invisible, space kept */`
      },
      explain: [
        { l: "1-4", en: "Links stay side by side but now accept padding on all sides, making a bigger click area.", ka: "ბმულები გვერდიგვერდ რჩება, მაგრამ ახლა ყველა მხრიდან padding-ს იღებენ და დასაჭერი არე იზრდება." },
        { l: "6-11", en: "A round badge inside text: needs width and height, so inline-block.", ka: "მრგვალი ბეჯი ტექსტში: width და height სჭირდება, ამიტომ inline-block." },
        { l: "13", en: "Images are inline by default and leave a small gap below; `block` removes it.", ka: "სურათი ნაგულისხმევად inline-ია და ქვემოთ პატარა ხვრელს ტოვებს; `block` მას აშორებს." },
        { l: "15", en: "Hidden until JavaScript or a media query shows it.", ka: "დამალულია, სანამ JavaScript ან media query არ გამოაჩენს." },
        { l: "17-18", en: "The difference between removing and just hiding.", ka: "განსხვავება წაშლასა და უბრალოდ დამალვას შორის." }
      ],
      practice: [
        {
          task: { en: "Hide an element with class `ad` completely.", ka: "მთლიანად დამალე ელემენტი კლასით `ad`." },
          solution: { lang: "css", src: `.ad { display: none; }` }
        },
        {
          task: { en: "Show list items `<li>` side by side as a horizontal menu, each with padding.", ka: "სიის ელემენტები `<li>` გვერდიგვერდ აჩვენე ჰორიზონტალურ მენიუდ, თითოეულს padding-ით." },
          solution: { lang: "css", src: `nav ul { list-style: none; }
nav li { display: inline-block; padding: 10px; }` }
        },
        {
          task: { en: "You set `width: 200px` on a `<span>` and nothing changes. Why? Fix it.", ka: "`<span>`-ს მიეცი `width: 200px` და არაფერი შეიცვალა. რატომ? გაასწორე." },
          solution: { lang: "css", src: `span.box { display: inline-block; width: 200px; }` },
          note: { en: "Inline elements ignore width/height. `inline-block` (or `block`) accepts them.", ka: "inline ელემენტები width/height-ს უგულებელყოფენ. `inline-block` (ან `block`) მათ იღებს." }
        }
      ],
      tips: [
        { t: "do", en: "Use `inline-block` for buttons/badges inside text; use Flexbox for whole rows of items.", ka: "ტექსტში ღილაკებისა და ბეჯებისთვის `inline-block` გამოიყენე; ელემენტების მთლიანი რიგებისთვის — Flexbox." },
        { t: "dont", en: "inline-block elements get a small gap between them (from the spaces in your HTML). Flexbox doesn't have this problem.", ka: "inline-block ელემენტებს შორის პატარა ხვრელი ჩნდება (HTML-ის სფეისების გამო). Flexbox-ს ეს პრობლემა არ აქვს." },
        { t: "note", en: "Screen readers skip `display: none` content too.", ka: "ეკრანის წამკითხველიც გამოტოვებს `display: none` კონტენტს." }
      ],
      quiz: [
        { q: { en: "Which value removes the element and its space?", ka: "რომელი მნიშვნელობა შლის ელემენტს და მის ადგილს?" }, a: ["visibility: hidden", "display: none", "opacity: 0", "display: hidden"], c: 1, why: { en: "display: none takes it out of the layout.", ka: "display: none მას განლაგებიდან ამოიღებს." } },
        { q: { en: "Which display keeps elements in a line AND accepts width/height?", ka: "რომელი display ტოვებს ელემენტებს ხაზში და width/height-საც იღებს?" }, a: ["inline", "block", "inline-block", "none"], c: 2, why: { en: "inline-block = inline flow + block sizing.", ka: "inline-block = inline განლაგება + block ზომები." } },
        { q: { en: "`<div>` is ___ by default.", ka: "`<div>` ნაგულისხმევად არის ___." }, a: ["inline", "block", "flex", "none"], c: 1, why: { en: "div is a block element.", ka: "div ბლოკური ელემენტია." } },
        { q: { en: "Why does width not work on `<a>`?", ka: "რატომ არ მუშაობს width `<a>`-ზე?" }, a: [{ en: "It's inline", ka: "inline-ია" }, { en: "Links can't be styled", ka: "ბმულები არ სტილდება" }, { en: "You need !important", ka: "!important სჭირდება" }], c: 0, why: { en: "Inline elements ignore width/height.", ka: "inline ელემენტები width/height-ს უგულებელყოფენ." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/display" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_display_visibility.asp" }]
    },

    /* ---------------------------------------------------- 11 */
    {
      id: "backgrounds",
      title: { en: "Background images", ka: "ფონის სურათები" },
      from: { en: "Lecture 9", ka: "ლექცია 9" },
      keywords: "background-image url background-repeat background-size cover contain background-position gradient",
      theory: {
        en: [
          "`background-image: url(\"photo.jpg\")` puts an image **behind** an element's content. Put the image address inside `url(\"\")`.",
          "- `background-repeat`: `repeat` (default, both directions), `repeat-x`, `repeat-y`, `no-repeat`\n- `background-size`: `cover` (fills the whole element, may crop), `contain` (the whole image fits inside, may leave empty space), or exact sizes\n- `background-position`: `center`, `top`, `bottom`, `left`, `right`",
          "A background image is decoration: it has no `alt`. If the image is content (a product photo), use `<img>` instead.",
          "You can also use gradients as images: `background-image: linear-gradient(to right, #4f46e5, #06b6d4);`."
        ],
        ka: [
          "`background-image: url(\"photo.jpg\")` სურათს ელემენტის კონტენტის **უკან** სვამს. სურათის მისამართი `url(\"\")`-ში ჩაწერე.",
          "- `background-repeat`: `repeat` (ნაგულისხმევი, ორივე მიმართულებით), `repeat-x`, `repeat-y`, `no-repeat`\n- `background-size`: `cover` (მთელ ელემენტს ფარავს, შეიძლება ჩამოჭრას), `contain` (მთელი სურათი ეტევა, შეიძლება ცარიელი ადგილი დარჩეს) ან ზუსტი ზომები\n- `background-position`: `center`, `top`, `bottom`, `left`, `right`",
          "ფონის სურათი დეკორაციაა: მას `alt` არ აქვს. თუ სურათი კონტენტია (პროდუქტის ფოტო), `<img>` გამოიყენე.",
          "გრადიენტებიც შეგიძლია სურათად გამოიყენო: `background-image: linear-gradient(to right, #4f46e5, #06b6d4);`."
        ]
      },
      code: {
        lang: "css",
        src: `.hero {
  height: 80vh;
  background-image: url("../images/tbilisi.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.pattern {
  background-image: url("../images/dots.png");
  background-repeat: repeat;
}

.banner {
  background-image: linear-gradient(135deg, #4f46e5, #06b6d4);
  color: white;
}`
      },
      explain: [
        { l: "3", en: "The path is relative to the CSS file.", ka: "მისამართი CSS ფაილის მიმართ ფარდობითია." },
        { l: "4-6", en: "The classic \"hero\" trio: cover, center, no-repeat.", ka: "კლასიკური „hero“ სამეული: cover, center, no-repeat." },
        { l: "9-12", en: "A small image repeated to make a pattern.", ka: "პატარა სურათი, რომელიც მეორდება და ნახატს ქმნის." },
        { l: "15", en: "A gradient from purple to cyan at a 135° angle.", ka: "გრადიენტი იასამნისფერიდან ცისფერამდე 135° კუთხით." }
      ],
      practice: [
        {
          task: { en: "Give the page body a background photo that covers the screen without repeating.", ka: "გვერდის body-ს მიეცი ფონის ფოტო, რომელიც ეკრანს ფარავს და არ მეორდება." },
          solution: { lang: "css", src: `body {
  background-image: url("bg.jpg");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}` }
        },
        {
          task: { en: "Make a header with a horizontal gradient from orange to pink.", ka: "შექმენი ჰედერი ჰორიზონტალური გრადიენტით ნარინჯისფერიდან ვარდისფერამდე." },
          solution: { lang: "css", src: `header { background-image: linear-gradient(to right, orange, hotpink); }` }
        },
        {
          task: { en: "Put readable white text on a photo by adding a dark layer between the photo and the text, in ONE background property.", ka: "ფოტოზე წაკითხვადი თეთრი ტექსტი დადე ფოტოსა და ტექსტს შორის მუქი ფენის დამატებით, ერთი background თვისებით." },
          solution: { lang: "css", src: `.hero {
  background-image:
    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
    url("hero.jpg");
  background-size: cover;
  color: white;
}` },
          note: { en: "Several backgrounds are separated by commas; the first one is on top.", ka: "რამდენიმე ფონი მძიმით გამოიყოფა; პირველი ზემოდან დევს." }
        }
      ],
      tips: [
        { t: "do", en: "Always set a `background-color` too: it shows while the image loads.", ka: "ყოველთვის დააყენე `background-color`-იც: ის ჩანს, სანამ სურათი იტვირთება." },
        { t: "dont", en: "An element with only a background image and no content/height is 0px tall, so you see nothing.", ka: "ელემენტი, რომელსაც მხოლოდ ფონის სურათი აქვს და კონტენტი/სიმაღლე არა, 0px სიმაღლისაა და არაფერი ჩანს." },
        { t: "note", en: "`cover` vs `contain`: cover fills and may crop; contain shows all and may leave gaps.", ka: "`cover` და `contain`: cover ავსებს და შეიძლება ჩამოჭრას; contain ყველაფერს აჩვენებს და შეიძლება ხვრელები დატოვოს." }
      ],
      quiz: [
        { q: { en: "Which value makes the image fill the element (maybe cropped)?", ka: "რომელი მნიშვნელობა ავსებს ელემენტს სურათით (შეიძლება ჩამოჭრით)?" }, a: ["contain", "cover", "fill", "auto"], c: 1, why: { en: "cover covers the whole area.", ka: "cover მთელ არეს ფარავს." } },
        { q: { en: "How do you stop a background from tiling?", ka: "როგორ შევაჩეროთ ფონის გამეორება?" }, a: ["background-repeat: no-repeat", "background-tile: off", "repeat: false"], c: 0, why: { en: "The default is `repeat`.", ka: "ნაგულისხმევია `repeat`." } },
        { q: { en: "A product photo the user must see should be…", ka: "პროდუქტის ფოტო, რომელიც მომხმარებელმა უნდა ნახოს, უნდა იყოს…" }, a: ["<img> with alt", "a background-image"], c: 0, why: { en: "Content images need alt text; backgrounds are decoration.", ka: "კონტენტის სურათს alt სჭირდება; ფონი დეკორაციაა." } },
        { q: { en: "Where does the image path go?", ka: "სად იწერება სურათის მისამართი?" }, a: ["url(\"...\")", "src=\"...\"", "href(\"...\")"], c: 0, why: { en: "CSS uses url().", ka: "CSS url()-ს იყენებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/background" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_background_image.asp" }]
    },

    /* ---------------------------------------------------- 12 */
    {
      id: "float",
      title: { en: "float", ka: "float" },
      from: { en: "Lecture 5", ka: "ლექცია 5" },
      keywords: "float left right clear wrap text around image",
      theory: {
        en: [
          "`float: left` or `float: right` pushes an element to one side, and the text and inline content **wrap around** it, like an image in a magazine article.",
          "`clear: both` on the next element says \"don't wrap, start below the floated elements\".",
          "Years ago floats were used to build whole page layouts (columns). Today we use **Flexbox and Grid** for layout and keep `float` for its original job: wrapping text around an image."
        ],
        ka: [
          "`float: left` ან `float: right` ელემენტს ერთ მხარეს გადასწევს, ტექსტი და inline კონტენტი კი მას **გარს შემოუვლის**, როგორც სურათს ჟურნალის სტატიაში.",
          "შემდეგ ელემენტზე `clear: both` ნიშნავს: „ნუ შემოუვლი, float ელემენტების ქვემოთ დაიწყე“.",
          "წლების წინ float-ით მთელ განლაგებას ვაწყობდით (სვეტებს). დღეს განლაგებისთვის **Flexbox-სა და Grid-ს** ვიყენებთ, `float`-ს კი მის თავდაპირველ საქმეს ვუტოვებთ: სურათის გარშემო ტექსტის შემოვლებას."
        ]
      },
      code: {
        lang: "html",
        src: `<article>
  <img src="chef.jpg" alt="Our chef" class="float-left" width="160">
  <p>Our chef has cooked Georgian food for 20 years.
     This long text wraps around the photo on the right side,
     just like in a magazine.</p>
  <footer class="clear">Posted in 2026</footer>
</article>

<style>
  .float-left { float: left; margin: 0 16px 8px 0; }
  .clear { clear: both; }
</style>`
      },
      explain: [
        { l: "2", en: "The image that will float.", ka: "სურათი, რომელიც float-დება." },
        { l: "3-5", en: "The paragraph flows around the image.", ka: "აბზაცი სურათს გარს უვლის." },
        { l: "6", en: "The footer is cleared: it starts below the image.", ka: "ფუტერი clear-ით: სურათის ქვემოთ იწყება." },
        { l: "10", en: "Margin on the right and bottom keeps text away from the image.", ka: "მარჯვენა და ქვედა margin ტექსტს სურათს აშორებს." }
      ],
      practice: [
        {
          task: { en: "Float an image to the right of a paragraph.", ka: "სურათი აბზაცის მარჯვნივ float-ით გადაიტანე." },
          solution: { lang: "css", src: `img.right { float: right; margin-left: 12px; }` }
        },
        {
          task: { en: "The next heading wraps around a floated image. Fix it so it starts below.", ka: "შემდეგი სათაური float სურათს გარს უვლის. გაასწორე, რომ ქვემოთ დაიწყოს." },
          solution: { lang: "css", src: `h2 { clear: both; }` }
        },
        {
          task: { en: "A parent `div` containing only floated children has 0 height. Fix it with one modern property.", ka: "მშობელი `div`, რომელიც მხოლოდ float შვილებს შეიცავს, 0 სიმაღლისაა. გაასწორე ერთი თანამედროვე თვისებით." },
          solution: { lang: "css", src: `.parent { display: flow-root; }` },
          note: { en: "Floated children don't stretch their parent. `display: flow-root` makes the parent contain them (the old way was a \"clearfix\").", ka: "float შვილები მშობელს არ ჭიმავს. `display: flow-root` მშობელს მათ შემოხვევას აიძულებს (ძველი გზა „clearfix“ იყო)." }
        }
      ],
      tips: [
        { t: "do", en: "Use float only for text wrapping around images.", ka: "float მხოლოდ სურათის გარშემო ტექსტის შემოსავლებად გამოიყენე." },
        { t: "dont", en: "Don't build columns or navbars with float in new projects. Use Flexbox.", ka: "ახალ პროექტებში სვეტები და ნავბარი float-ით ნუ ააწყე. Flexbox გამოიყენე." },
        { t: "note", en: "You'll still see floats in old code and old tutorials, so it's good to recognize them.", ka: "float-ს მაინც შეხვდები ძველ კოდში და ძველ გაკვეთილებში, ამიტომ კარგია, ამოიცნო." }
      ],
      quiz: [
        { q: { en: "What does `float: left` do to nearby text?", ka: "რას უშვრება `float: left` ახლომდებარე ტექსტს?" }, a: [{ en: "Text wraps around the element", ka: "ტექსტი ელემენტს გარს უვლის" }, { en: "Text disappears", ka: "ტექსტი ქრება" }, { en: "Text goes above", ka: "ტექსტი ზემოთ ადის" }], c: 0, why: { en: "That's the purpose of float.", ka: "ეს float-ის დანიშნულებაა." } },
        { q: { en: "Which property stops wrapping?", ka: "რომელი თვისება აჩერებს შემოვლას?" }, a: ["clear: both", "float: none", "wrap: off"], c: 0, why: { en: "clear moves the element below floats.", ka: "clear ელემენტს float-ების ქვემოთ გადაიტანს." } },
        { q: { en: "Today, page layouts should be built with…", ka: "დღეს გვერდის განლაგება უნდა აიწყოს…" }, a: ["float", "Flexbox / Grid", "tables"], c: 1, why: { en: "They are designed for layout.", ka: "ისინი სწორედ განლაგებისთვისაა შექმნილი." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/float" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_float.asp" }]
    },

    /* ---------------------------------------------------- 13 */
    {
      id: "position",
      title: { en: "position and z-index", ka: "position და z-index" },
      from: { en: "Lecture 10", ka: "ლექცია 10" },
      keywords: "position static relative absolute fixed sticky top left right bottom z-index layer",
      theory: {
        en: [
          "`position` sets how an element is placed:\n- `static`: the normal position (default); `top/left/right/bottom` don't work\n- `relative`: stays in its normal place, but can be nudged with `top/left/…`; it also becomes the **anchor** for absolute children\n- `absolute`: taken out of the flow and placed relative to the nearest **positioned** (e.g. relative) ancestor\n- `fixed`: always stays in the same place on the screen, even when scrolling\n- `sticky`: acts like relative until you scroll to it, then sticks like fixed",
          "`top`, `left`, `right`, `bottom` move the element; they only work when position is relative, absolute, fixed or sticky.",
          "`z-index` controls layers: a higher value is on top. It also only works on positioned elements (and flex/grid items)."
        ],
        ka: [
          "`position` ადგენს, როგორ განთავსდება ელემენტი:\n- `static`: ჩვეულებრივი პოზიცია (ნაგულისხმევი); `top/left/right/bottom` არ მუშაობს\n- `relative`: ჩვეულებრივ ადგილზე რჩება, მაგრამ `top/left/…`-ით გადაწევა შეიძლება; ის absolute შვილების **ღუზაც** ხდება\n- `absolute`: ნაკადიდან ამოდის და უახლოესი **პოზიციონირებული** (მაგ. relative) წინაპრის მიმართ თავსდება\n- `fixed`: ეკრანზე ყოველთვის ერთ ადგილას რჩება, სქროლის დროსაც\n- `sticky`: relative-ივით იქცევა, სანამ მასთან არ ჩამოხვალ, შემდეგ კი fixed-ივით „ეწებება“",
          "`top`, `left`, `right`, `bottom` ელემენტს გადაადგილებს; მხოლოდ მაშინ მუშაობს, როცა position არის relative, absolute, fixed ან sticky.",
          "`z-index` ფენებს მართავს: მაღალი მნიშვნელობა ზემოდანაა. ისიც მხოლოდ პოზიციონირებულ ელემენტებზე (და flex/grid შვილებზე) მუშაობს."
        ]
      },
      code: {
        lang: "css",
        src: `.card {
  position: relative;
}

.card .sale-badge {
  position: absolute;
  top: 10px;
  right: 10px;
}

header {
  position: sticky;
  top: 0;
  z-index: 10;
}

.chat-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 100;
}`
      },
      explain: [
        { l: "1-3", en: "The card becomes the anchor for the badge.", ka: "ბარათი ბეჯის ღუზა ხდება." },
        { l: "5-9", en: "The badge sits 10px from the card's top-right corner, not the page's.", ka: "ბეჯი ბარათის ზედა-მარჯვენა კუთხიდან 10px-ზეა და არა გვერდის." },
        { l: "11-15", en: "The header scrolls normally, then sticks at the top; `z-index` keeps it above the content.", ka: "ჰედერი ჩვეულებრივ სქროლდება, შემდეგ ზემოთ ეწებება; `z-index` მას კონტენტზე მაღლა ტოვებს." },
        { l: "17-22", en: "A chat button that always stays in the bottom-right corner of the screen.", ka: "ჩატის ღილაკი, რომელიც ეკრანის ქვედა-მარჯვენა კუთხეში ყოველთვის რჩება." }
      ],
      practice: [
        {
          task: { en: "Make a \"Back to top\" button fixed 24px from the bottom and right of the screen.", ka: "შექმენი „ზემოთ დაბრუნების“ ღილაკი, რომელიც ეკრანის ქვედა და მარჯვენა კიდიდან 24px-ზე ფიქსირებულია." },
          solution: { lang: "css", src: `.to-top { position: fixed; bottom: 24px; right: 24px; }` }
        },
        {
          task: { en: "Put a \"NEW\" label in the top-left corner of a product image.", ka: "პროდუქტის სურათის ზედა-მარცხენა კუთხეში „NEW“ წარწერა მოათავსე." },
          solution: { lang: "css", src: `.product { position: relative; }
.product .new {
  position: absolute;
  top: 8px;
  left: 8px;
  background: crimson;
  color: white;
  padding: 2px 8px;
}` }
        },
        {
          task: { en: "Your absolute badge flies to the corner of the whole page instead of the card. Why? Fix it.", ka: "შენი absolute ბეჯი ბარათის ნაცვლად მთელი გვერდის კუთხეში გაფრინდა. რატომ? გაასწორე." },
          solution: { lang: "css", src: `.card { position: relative; }` },
          note: { en: "Absolute elements look for the nearest positioned ancestor. If none exists, they use the page.", ka: "absolute ელემენტი უახლოეს პოზიციონირებულ წინაპარს ეძებს. თუ არ არსებობს, გვერდს იყენებს." }
        }
      ],
      tips: [
        { t: "do", en: "Remember the pair: parent `relative`, child `absolute`.", ka: "დაიმახსოვრე წყვილი: მშობელი `relative`, შვილი `absolute`." },
        { t: "dont", en: "Don't build whole layouts with absolute positioning: it breaks on other screen sizes.", ka: "მთელი განლაგება absolute-ით ნუ ააწყე: სხვა ზომის ეკრანზე იშლება." },
        { t: "note", en: "`sticky` needs a `top` value and won't work if a parent has `overflow: hidden`.", ka: "`sticky`-ს `top` მნიშვნელობა სჭირდება და არ იმუშავებს, თუ მშობელს `overflow: hidden` აქვს." }
      ],
      quiz: [
        { q: { en: "Which position stays on screen while scrolling?", ka: "რომელი position რჩება ეკრანზე სქროლის დროს?" }, a: ["relative", "absolute", "fixed", "static"], c: 2, why: { en: "fixed = fixed to the viewport.", ka: "fixed = ეკრანზე მიმაგრებული." } },
        { q: { en: "An absolute element is positioned relative to…", ka: "absolute ელემენტი თავსდება…" }, a: [{ en: "the nearest positioned ancestor", ka: "უახლოესი პოზიციონირებული წინაპრის მიმართ" }, { en: "always the body", ka: "ყოველთვის body-ს მიმართ" }, { en: "the previous sibling", ka: "წინა და-ძმის მიმართ" }], c: 0, why: { en: "That's why we put `relative` on the parent.", ka: "ამიტომ ვაძლევთ მშობელს `relative`-ს." } },
        { q: { en: "Higher `z-index` means…", ka: "მაღალი `z-index` ნიშნავს…" }, a: [{ en: "on top", ka: "ზემოდან" }, { en: "bigger", ka: "უფრო დიდს" }, { en: "further down the page", ka: "გვერდზე უფრო ქვემოთ" }], c: 0, why: { en: "It's the stacking order.", ka: "ეს ფენების რიგია." } },
        { q: { en: "Does `top: 20px` work with `position: static`?", ka: "მუშაობს `top: 20px` `position: static`-თან?" }, a: [{ en: "Yes", ka: "კი" }, { en: "No", ka: "არა" }], c: 1, why: { en: "Offsets need a non-static position.", ka: "წანაცვლებას არა-static პოზიცია სჭირდება." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/position" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_positioning.asp" }]
    },

    /* ---------------------------------------------------- 14 */
    {
      id: "overflow",
      title: { en: "overflow", ka: "overflow" },
      from: { en: "Lecture 12", ka: "ლექცია 12" },
      keywords: "overflow hidden scroll auto visible text-overflow ellipsis",
      theory: {
        en: [
          "`overflow` controls what happens when the content is **bigger** than its box:\n- `visible`: the content spills outside (default)\n- `hidden`: the extra content is cut off and not visible\n- `scroll`: cut off, and scrollbars always appear\n- `auto`: scrollbars appear only when needed",
          "You can control one direction: `overflow-x` (horizontal) and `overflow-y` (vertical). For example, a wide table on a phone: `overflow-x: auto` lets it scroll sideways.",
          "To cut a long single line with \"…\", combine three properties: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`."
        ],
        ka: [
          "`overflow` აკონტროლებს, რა ხდება, როცა კონტენტი ყუთზე **დიდია**:\n- `visible`: კონტენტი გარეთ გადმოდის (ნაგულისხმევი)\n- `hidden`: ზედმეტი კონტენტი იჭრება და არ ჩანს\n- `scroll`: იჭრება და scrollbar ყოველთვის ჩანს\n- `auto`: scrollbar მხოლოდ საჭიროების შემთხვევაში ჩნდება",
          "შეგიძლია ერთი მიმართულება მართო: `overflow-x` (ჰორიზონტალური) და `overflow-y` (ვერტიკალური). მაგალითად, ფართო ცხრილი ტელეფონზე: `overflow-x: auto` გვერდულად სქროლვის საშუალებას იძლევა.",
          "გრძელი ერთხაზიანი ტექსტის „…“-ით მოსაჭრელად სამი თვისება გააერთიანე: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`."
        ]
      },
      code: {
        lang: "css",
        src: `.chat-box {
  height: 300px;
  overflow-y: auto;
}

.table-wrapper {
  overflow-x: auto;
}

.card-image {
  height: 180px;
  overflow: hidden;
  border-radius: 12px;
}

.file-name {
  width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`
      },
      explain: [
        { l: "1-4", en: "A fixed-height chat window that scrolls when messages don't fit.", ka: "ფიქსირებული სიმაღლის ჩატის ფანჯარა, რომელიც სქროლდება, როცა შეტყობინებები არ ეტევა." },
        { l: "6-8", en: "Wrap a wide table: it scrolls sideways on phones instead of breaking the page.", ka: "ფართო ცხრილის შეფუთვა: ტელეფონზე გვერდულად სქროლდება და გვერდს არ შლის." },
        { l: "10-14", en: "`hidden` also clips the image to the rounded corners.", ka: "`hidden` სურათს მომრგვალებულ კუთხეებზეც ჭრის." },
        { l: "16-21", en: "A long file name ends with \"…\" instead of breaking the layout.", ka: "გრძელი ფაილის სახელი „…“-ით მთავრდება და განლაგებას არ შლის." }
      ],
      practice: [
        {
          task: { en: "Make a 200px-tall box that scrolls when its text is longer.", ka: "შექმენი 200px სიმაღლის ბლოკი, რომელიც სქროლდება, როცა ტექსტი გრძელია." },
          solution: { lang: "css", src: `.box { height: 200px; overflow: auto; }` }
        },
        {
          task: { en: "Cut product titles to one line with \"…\" at the end.", ka: "პროდუქტის სათაურები ერთ ხაზზე მოჭერი, ბოლოს „…“-ით." },
          solution: { lang: "css", src: `.product-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}` }
        },
        {
          task: { en: "Your page scrolls sideways on phones. Find which element is too wide with DevTools and stop the page from scrolling horizontally.", ka: "შენი გვერდი ტელეფონზე გვერდულად სქროლდება. DevTools-ით იპოვე, რომელი ელემენტია ზედმეტად ფართო და შეაჩერე ჰორიზონტალური სქროლი." },
          solution: { lang: "css", src: `/* quick debug: outline everything */
* { outline: 1px solid red; }

/* then fix the real cause (e.g. an image) */
img { max-width: 100%; height: auto; }` },
          note: { en: "`body { overflow-x: hidden }` hides the symptom; finding the wide element fixes the cause.", ka: "`body { overflow-x: hidden }` სიმპტომს მალავს; ფართო ელემენტის პოვნა მიზეზს ასწორებს." }
        }
      ],
      tips: [
        { t: "do", en: "Prefer `auto` over `scroll`: no empty scrollbars.", ka: "`scroll`-ს `auto` ამჯობინე: ცარიელი scrollbar-ების გარეშე." },
        { t: "dont", en: "`overflow: hidden` on a parent can cut off dropdown menus and break `position: sticky`.", ka: "მშობელზე `overflow: hidden` შეიძლება ჩამოსაშლელ მენიუს მოჭრას და `position: sticky` გააფუჭოს." },
        { t: "note", en: "`img { max-width: 100%; }` prevents most overflow problems from images.", ka: "`img { max-width: 100%; }` სურათებით გამოწვეული overflow-ის უმეტეს პრობლემას აგვარებს." }
      ],
      quiz: [
        { q: { en: "Which shows scrollbars only when needed?", ka: "რომელი აჩენს scrollbar-ს მხოლოდ საჭიროების შემთხვევაში?" }, a: ["scroll", "auto", "visible", "hidden"], c: 1, why: { en: "auto adds them if content overflows.", ka: "auto მათ ამატებს, თუ კონტენტი არ ეტევა." } },
        { q: { en: "What is the default overflow?", ka: "რა არის ნაგულისხმევი overflow?" }, a: ["hidden", "visible", "auto", "scroll"], c: 1, why: { en: "Content spills out by default.", ka: "ნაგულისხმევად კონტენტი გარეთ გადმოდის." } },
        { q: { en: "Which trio makes \"long text…\"?", ka: "რომელი სამეული ქმნის „გრძელ ტექსტს…“?" }, a: ["nowrap + hidden + ellipsis", "wrap + scroll + dots", "clip + cut + …"], c: 0, why: { en: "white-space: nowrap; overflow: hidden; text-overflow: ellipsis.", ka: "white-space: nowrap; overflow: hidden; text-overflow: ellipsis." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_overflow.asp" }]
    },

    /* ---------------------------------------------------- 15 */
    {
      id: "flexbox",
      title: { en: "Flexbox", ka: "Flexbox" },
      from: { en: "Lecture 8", ka: "ლექცია 8" },
      keywords: "display flex flex-direction justify-content align-items flex-wrap gap order align-self main axis cross axis",
      theory: {
        en: [
          "`display: flex` turns an element into a **flex container**: its direct children (flex items) line up in a row and can be aligned easily.",
          "Flexbox has two axes. The **main axis** follows `flex-direction`; the **cross axis** is perpendicular to it.\n- `flex-direction`: `row` (left to right, default) or `column` (top to bottom)\n- `justify-content`: alignment on the main axis: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`\n- `align-items`: alignment on the cross axis: `flex-start`, `center`, `flex-end`, `stretch`\n- `flex-wrap`: `nowrap` (stay on one line), `wrap` (move to the next line if they don't fit), `wrap-reverse`\n- `gap`, `row-gap`, `column-gap`: space between items (`gap: x y` = rows x, columns y)",
          "On a single item:\n- `order`: changes the item's position (lower numbers come first)\n- `align-self`: like align-items, but only for this one item\n- `flex: 1`: the item grows to fill free space",
          "The famous trick: `display: flex; justify-content: center; align-items: center;` centers anything both ways."
        ],
        ka: [
          "`display: flex` ელემენტს **flex კონტეინერად** აქცევს: მისი პირდაპირი შვილები (flex items) რიგში ლაგდება და ადვილად სწორდება.",
          "Flexbox-ს ორი ღერძი აქვს. **მთავარი ღერძი** (main axis) `flex-direction`-ს მიჰყვება; **განივი ღერძი** (cross axis) მისი პერპენდიკულარულია.\n- `flex-direction`: `row` (მარცხნიდან მარჯვნივ, ნაგულისხმევი) ან `column` (ზემოდან ქვემოთ)\n- `justify-content`: გასწორება მთავარ ღერძზე: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`\n- `align-items`: გასწორება განივ ღერძზე: `flex-start`, `center`, `flex-end`, `stretch`\n- `flex-wrap`: `nowrap` (ერთ ხაზზე დარჩეს), `wrap` (თუ არ ეტევა, შემდეგ ხაზზე გადავიდეს), `wrap-reverse`\n- `gap`, `row-gap`, `column-gap`: დაშორება ელემენტებს შორის (`gap: x y` = რიგებს შორის x, სვეტებს შორის y)",
          "ერთ ელემენტზე:\n- `order`: ელემენტის ადგილს ცვლის (დაბალი ნომერი პირველი მოდის)\n- `align-self`: როგორც align-items, მაგრამ მხოლოდ ამ ერთ ელემენტზე\n- `flex: 1`: ელემენტი თავისუფალ სივრცეს ავსებს",
          "ცნობილი ხრიკი: `display: flex; justify-content: center; align-items: center;` ნებისმიერ რამეს ორივე მიმართულებით ცენტრში აყენებს."
        ]
      },
      code: {
        lang: "css",
        src: `/* navbar: logo left, links right */
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
}
header nav {
  display: flex;
  gap: 20px;
}

/* cards that wrap onto new lines */
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.cards .card { flex: 1 1 250px; }

/* perfect centering */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}`
      },
      explain: [
        { l: "3-5", en: "Logo and nav go to opposite ends and are vertically centered.", ka: "ლოგო და ნავიგაცია საპირისპირო ბოლოებში დგება და ვერტიკალურად ცენტრშია." },
        { l: "8-11", en: "The nav is itself a flex container: links in a row with 20px between them.", ka: "nav თავადაც flex კონტეინერია: ბმულები რიგში, მათ შორის 20px." },
        { l: "14-18", en: "Cards wrap to the next line when there's no room.", ka: "ბარათები შემდეგ ხაზზე გადადის, როცა ადგილი აღარ არის." },
        { l: "19", en: "Each card starts at 250px and grows/shrinks to fill the row: responsive without media queries.", ka: "თითოეული ბარათი 250px-დან იწყება და რიგის შესავსებად იზრდება/იკლებს: რესპონსიული media query-ის გარეშე." },
        { l: "22-27", en: "Centers the content horizontally and vertically on a full-screen section.", ka: "კონტენტს ჰორიზონტალურად და ვერტიკალურად ცენტრში აყენებს სრულ ეკრანზე." }
      ],
      practice: [
        {
          task: { en: "Put three boxes side by side with 10px between them.", ka: "სამი ბლოკი გვერდიგვერდ დააყენე, მათ შორის 10px-ით." },
          solution: { lang: "css", src: `.row { display: flex; gap: 10px; }` }
        },
        {
          task: { en: "Center a login form in the middle of the screen.", ka: "შესვლის ფორმა ეკრანის შუაში მოათავსე." },
          solution: { lang: "css", src: `body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}` }
        },
        {
          task: { en: "Build a footer with three columns that stack vertically on phones (under 600px).", ka: "ააწყე ფუტერი სამი სვეტით, რომლებიც ტელეფონზე (600px-ზე ნაკლები) ერთმანეთის ქვეშ ლაგდება." },
          solution: { lang: "css", src: `footer {
  display: flex;
  justify-content: space-between;
  gap: 24px;
}
@media (max-width: 600px) {
  footer { flex-direction: column; }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use `gap` instead of margins between flex items.", ka: "flex ელემენტებს შორის margin-ის ნაცვლად `gap` გამოიყენე." },
        { t: "dont", en: "`display: flex` goes on the **parent**, not on the items you want to arrange.", ka: "`display: flex` **მშობელზე** იწერება და არა იმ ელემენტებზე, რომელთა დალაგებაც გინდა." },
        { t: "note", en: "With `flex-direction: column`, the axes swap: `justify-content` becomes vertical.", ka: "`flex-direction: column`-ით ღერძები იცვლება: `justify-content` ვერტიკალური ხდება." },
        { t: "note", en: "Practice with the game Flexbox Froggy (flexboxfroggy.com).", ka: "ივარჯიშე თამაშით Flexbox Froggy (flexboxfroggy.com)." }
      ],
      quiz: [
        { q: { en: "Which property aligns items on the main axis?", ka: "რომელი თვისება ასწორებს ელემენტებს მთავარ ღერძზე?" }, a: ["align-items", "justify-content", "flex-wrap", "align-self"], c: 1, why: { en: "justify = main axis, align = cross axis.", ka: "justify = მთავარი ღერძი, align = განივი ღერძი." } },
        { q: { en: "Logo on the left, menu on the right: which value?", ka: "ლოგო მარცხნივ, მენიუ მარჯვნივ: რომელი მნიშვნელობა?" }, a: ["center", "space-between", "flex-end", "stretch"], c: 1, why: { en: "space-between pushes the first and last items to the edges.", ka: "space-between პირველს და ბოლოს კიდეებზე გადაწევს." } },
        { q: { en: "Items don't fit and squeeze together. Which property lets them move to a new line?", ka: "ელემენტები არ ეტევა და იკუმშება. რომელი თვისება გადაიტანს მათ ახალ ხაზზე?" }, a: ["flex-wrap: wrap", "flex-direction: column", "gap", "order"], c: 0, why: { en: "wrap allows multiple lines.", ka: "wrap რამდენიმე ხაზს უშვებს." } },
        { q: { en: "Where do you write `display: flex`?", ka: "სად წერ `display: flex`-ს?" }, a: [{ en: "On the parent container", ka: "მშობელ კონტეინერზე" }, { en: "On each child", ka: "თითოეულ შვილზე" }, { en: "On body only", ka: "მხოლოდ body-ზე" }], c: 0, why: { en: "The container controls its children's layout.", ka: "კონტეინერი შვილების განლაგებას მართავს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox" }, { t: "CSS-Tricks guide", u: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" }, { t: "Flexbox Froggy", u: "https://flexboxfroggy.com/" }]
    },

    /* ---------------------------------------------------- 16 */
    {
      id: "grid",
      title: { en: "Grid", ka: "Grid" },
      from: { en: "Lecture 17", ka: "ლექცია 17" },
      keywords: "display grid grid-template-columns rows areas grid-area fr repeat minmax auto-fit",
      theory: {
        en: [
          "`display: grid` turns an element into a **grid container**: its children are placed on a grid of rows and columns. Flexbox is great for one direction (a row *or* a column); Grid is great for two (rows *and* columns).",
          "- `grid-template-columns`: how many columns and how wide, e.g. `200px 1fr 1fr`\n- `grid-template-rows`: how many rows and how tall\n- `gap`: space between cells\n- `grid-template-areas`: \"draw\" the layout with names; then each child gets `grid-area: name;`",
          "**fr** = a fraction of the free space: `1fr 2fr` gives the second column twice as much. Other units work too: px, %, auto, vh, vw, em, rem.",
          "`repeat(3, 1fr)` = three equal columns. `repeat(auto-fit, minmax(220px, 1fr))` = as many columns as fit, each at least 220px: a responsive grid with no media queries."
        ],
        ka: [
          "`display: grid` ელემენტს **grid კონტეინერად** აქცევს: მისი შვილები ბადეზე, მწკრივებად და სვეტებად ლაგდება. Flexbox ერთი მიმართულებისთვისაა კარგი (რიგი *ან* სვეტი); Grid — ორისთვის (მწკრივები *და* სვეტები).",
          "- `grid-template-columns`: რამდენი სვეტი იქნება და რა სიგანის, მაგ. `200px 1fr 1fr`\n- `grid-template-rows`: რამდენი მწკრივი და რა სიმაღლის\n- `gap`: დაშორება უჯრებს შორის\n- `grid-template-areas`: განლაგებას ტექსტურად „ვხატავთ“ სახელებით; შემდეგ თითოეულ შვილს ვანიჭებთ `grid-area: სახელი;`",
          "**fr** = თავისუფალი სივრცის წილი: `1fr 2fr` მეორე სვეტს ორჯერ მეტს აძლევს. სხვა ერთეულებიც მუშაობს: px, %, auto, vh, vw, em, rem.",
          "`repeat(3, 1fr)` = სამი თანაბარი სვეტი. `repeat(auto-fit, minmax(220px, 1fr))` = იმდენი სვეტი, რამდენიც ეტევა, თითოეული მინიმუმ 220px: რესპონსიული ბადე media query-ის გარეშე."
        ]
      },
      code: {
        lang: "css",
        src: `.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  gap: 16px;
  min-height: 100vh;
}
.page header { grid-area: header; }
.page aside  { grid-area: sidebar; }
.page main   { grid-area: main; }
.page footer { grid-area: footer; }

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}`
      },
      explain: [
        { l: "3", en: "Two columns: a fixed 240px sidebar and the rest for content.", ka: "ორი სვეტი: ფიქსირებული 240px გვერდითი ზოლი და დანარჩენი კონტენტისთვის." },
        { l: "4", en: "Three rows: header and footer as tall as their content, the middle takes the rest.", ka: "სამი მწკრივი: ჰედერი და ფუტერი კონტენტის სიმაღლის, შუა კი დანარჩენს იკავებს." },
        { l: "5-8", en: "The layout drawn with names: the header spans both columns.", ka: "განლაგება სახელებით დახატული: ჰედერი ორივე სვეტზეა გაჭიმული." },
        { l: "12-15", en: "Each child is placed in its named area.", ka: "თითოეული შვილი თავის სახელობით არეში თავსდება." },
        { l: "17-21", en: "A responsive gallery: 1 column on phones, 4–5 on wide screens, automatically.", ka: "რესპონსიული გალერეა: ტელეფონზე 1 სვეტი, ფართო ეკრანზე 4–5, ავტომატურად." }
      ],
      practice: [
        {
          task: { en: "Make a grid with 3 equal columns and 20px gap.", ka: "შექმენი ბადე 3 თანაბარი სვეტით და 20px დაშორებით." },
          solution: { lang: "css", src: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }` }
        },
        {
          task: { en: "Make the first item span two columns.", ka: "პირველი ელემენტი ორ სვეტზე გაჭიმე." },
          solution: { lang: "css", src: `.grid .item:first-child { grid-column: span 2; }` }
        },
        {
          task: { en: "Build a dashboard layout with areas: header on top, sidebar + content in the middle, footer at the bottom. On phones, stack everything in one column.", ka: "ააწყე dashboard-ის განლაგება areas-ით: ზემოთ ჰედერი, შუაში გვერდითი ზოლი + კონტენტი, ქვემოთ ფუტერი. ტელეფონზე ყველაფერი ერთ სვეტში დაალაგე." },
          solution: { lang: "css", src: `.app {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "head head"
    "side main"
    "foot foot";
}
@media (max-width: 700px) {
  .app {
    grid-template-columns: 1fr;
    grid-template-areas: "head" "main" "side" "foot";
  }
}` },
          note: { en: "With areas, a media query only has to redraw the map.", ka: "areas-ის გამოყენებისას media query-მ მხოლოდ რუკა უნდა გადახატოს." }
        }
      ],
      tips: [
        { t: "do", en: "Grid for the page skeleton, Flexbox for the small pieces inside (navbar, buttons in a card).", ka: "Grid გვერდის ჩონჩხისთვის, Flexbox შიგნით პატარა ნაწილებისთვის (ნავბარი, ღილაკები ბარათში)." },
        { t: "dont", en: "Every row in `grid-template-areas` must have the same number of names, and areas must be rectangles.", ka: "`grid-template-areas`-ის ყველა რიგში სახელების რაოდენობა ერთნაირი უნდა იყოს, არეები კი მართკუთხედები." },
        { t: "note", en: "DevTools has a Grid inspector: click the \"grid\" badge next to the element to see the lines.", ka: "DevTools-ს Grid inspector აქვს: ელემენტის გვერდით „grid“ ბეჯს დააჭირე და ხაზებს დაინახავ." }
      ],
      quiz: [
        { q: { en: "What does `1fr` mean?", ka: "რას ნიშნავს `1fr`?" }, a: [{ en: "One share of the free space", ka: "თავისუფალი სივრცის ერთი წილი" }, { en: "1 pixel", ka: "1 პიქსელი" }, { en: "1 frame per second", ka: "1 კადრი წამში" }], c: 0, why: { en: "fr = fraction.", ka: "fr = fraction (წილი)." } },
        { q: { en: "`grid-template-columns: repeat(4, 1fr)` creates…", ka: "`grid-template-columns: repeat(4, 1fr)` ქმნის…" }, a: [{ en: "4 equal columns", ka: "4 თანაბარ სვეტს" }, { en: "4 rows", ka: "4 მწკრივს" }, { en: "1 column 4 times wider", ka: "1 სვეტს, 4-ჯერ ფართოს" }], c: 0, why: { en: "repeat(n, size).", ka: "repeat(n, ზომა)." } },
        { q: { en: "How does a child use a named area?", ka: "როგორ იყენებს შვილი სახელობით არეს?" }, a: ["grid-area: name", "area: name", "grid-name: name"], c: 0, why: { en: "grid-area matches a name from grid-template-areas.", ka: "grid-area grid-template-areas-ის სახელს ემთხვევა." } },
        { q: { en: "Grid vs Flexbox: Grid is best for…", ka: "Grid და Flexbox: Grid საუკეთესოა…" }, a: [{ en: "two-dimensional layouts (rows and columns)", ka: "ორგანზომილებიანი განლაგებისთვის (მწკრივები და სვეტები)" }, { en: "a single row of buttons", ka: "ღილაკების ერთი რიგისთვის" }, { en: "text formatting", ka: "ტექსტის ფორმატირებისთვის" }], c: 0, why: { en: "Flexbox is one-dimensional; Grid is two-dimensional.", ka: "Flexbox ერთგანზომილებიანია; Grid — ორგანზომილებიანი." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids" }, { t: "CSS-Tricks guide", u: "https://css-tricks.com/snippets/css/complete-guide-grid/" }, { t: "Grid Garden", u: "https://cssgridgarden.com/" }]
    },

    /* ---------------------------------------------------- 17 */
    {
      id: "pseudo-classes",
      title: { en: "Pseudo-classes", ka: "ფსევდო-კლასები" },
      from: { en: "Lectures 10, 14", ka: "ლექციები 10, 14" },
      keywords: "hover active focus visited link any-link first-child nth-child nth-last-child even odd not",
      theory: {
        en: [
          "A **pseudo-class** selects an element in a special **state** or position. It's written with one colon: `a:hover`.",
          "States:\n- `:hover`: the mouse is over the element\n- `:active`: while it's being pressed (e.g. a button during the click)\n- `:focus`: it has focus (the cursor is inside an input, or you reached it with Tab)\n- `:visited`: a link the user already visited; `:link`: a link not yet visited; `:any-link`: any link, visited or not",
          "Position:\n- `:first-child` / `:last-child`: the first / last element inside its parent\n- `:nth-child(n)`: the n-th element; also `even` / `odd` or formulas like `3n`\n- `:nth-last-child(n)`: the n-th counting from the end\n- `:not(.x)`: everything except `.x`"
        ],
        ka: [
          "**ფსევდო-კლასი** ელემენტს განსაკუთრებულ **მდგომარეობაში** ან პოზიციაზე ირჩევს. ის ერთი ორწერტილით იწერება: `a:hover`.",
          "მდგომარეობები:\n- `:hover`: მაუსი ელემენტზეა\n- `:active`: ელემენტი აქტიურია (მაგ. ღილაკი დაკლიკვის დროს)\n- `:focus`: ელემენტს ფოკუსი აქვს (input-ში კურსორია, ან Tab-ით მიხვედი)\n- `:visited`: ბმული, რომელიც უკვე ნანახია; `:link`: ბმული, რომელიც ჯერ არ არის ნანახი; `:any-link`: ყველა ბმული, ნანახი თუ არა",
          "პოზიცია:\n- `:first-child` / `:last-child`: მშობლის შიგნით პირველი / ბოლო ელემენტი\n- `:nth-child(n)`: n-ე ელემენტი; ასევე `even` / `odd` (ლუწი/კენტი) ან ფორმულები, მაგ. `3n`\n- `:nth-last-child(n)`: n-ე ელემენტი ბოლოდან\n- `:not(.x)`: ყველაფერი `.x`-ის გარდა"
        ]
      },
      code: {
        lang: "css",
        src: `.btn { background: #4f46e5; color: white; cursor: pointer; }
.btn:hover  { background: #4338ca; }
.btn:active { transform: scale(0.97); }

input:focus { outline: 2px solid #4f46e5; border-color: transparent; }

a:link    { color: #4f46e5; }
a:visited { color: #7c3aed; }

li:first-child { font-weight: bold; }
li:last-child  { border-bottom: none; }

tr:nth-child(even) { background: #f6f6f8; }
.cards > .card:nth-child(3n) { margin-right: 0; }

nav a:not(.active) { opacity: 0.7; }`
      },
      explain: [
        { l: "2", en: "A darker color when the mouse is on the button.", ka: "უფრო მუქი ფერი, როცა მაუსი ღილაკზეა." },
        { l: "3", en: "Shrinks slightly while pressed: a \"click\" feeling.", ka: "დაჭერისას ოდნავ პატარავდება: „დაკლიკვის“ შეგრძნება." },
        { l: "5", en: "A clear outline while the user types in the input.", ka: "მკაფიო ჩარჩო, სანამ მომხმარებელი input-ში წერს." },
        { l: "13", en: "\"Zebra\" table: every even row gets a background.", ka: "„ზებრა“ ცხრილი: ყოველ ლუწ რიგს ფონი აქვს." },
        { l: "14", en: "Every 3rd card (3, 6, 9…).", ka: "ყოველი მე-3 ბარათი (3, 6, 9…)." },
        { l: "16", en: "All menu links except the active one are faded.", ka: "მენიუს ყველა ბმული, აქტიურის გარდა, ფერმკრთალია." }
      ],
      practice: [
        {
          task: { en: "Make links turn red when hovered.", ka: "ბმულები hover-ზე წითელი გახადე." },
          solution: { lang: "css", src: `a:hover { color: red; }` }
        },
        {
          task: { en: "Color odd rows of a table light gray.", ka: "ცხრილის კენტი რიგები ღია ნაცრისფერად შეღებე." },
          solution: { lang: "css", src: `tr:nth-child(odd) { background: #f2f2f2; }` }
        },
        {
          task: { en: "Style a form: inputs get a colored border on focus; the submit button darkens on hover and shrinks when pressed.", ka: "გასტილე ფორმა: input-ებს ფოკუსზე ფერადი ჩარჩო ჰქონდეთ; გაგზავნის ღილაკი hover-ზე მუქდებოდეს და დაჭერისას პატარავდებოდეს." },
          solution: { lang: "css", src: `input:focus { border: 2px solid teal; outline: none; }
button[type="submit"]:hover  { background: #0f766e; }
button[type="submit"]:active { transform: scale(0.96); }` }
        }
      ],
      tips: [
        { t: "do", en: "Style `:focus` too, not only `:hover`: keyboard users need it.", ka: "`:hover`-ის გარდა `:focus`-იც გასტილე: კლავიატურის მომხმარებლებს სჭირდებათ." },
        { t: "dont", en: "Phones have no hover. Don't hide important info behind `:hover` only.", ka: "ტელეფონებს hover არ აქვთ. მნიშვნელოვანი ინფორმაცია მხოლოდ `:hover`-ის მიღმა ნუ დამალე." },
        { t: "note", en: "`:nth-child` counts all siblings, regardless of their tag.", ka: "`:nth-child` ყველა და-ძმას ითვლის, მათი თეგის მიუხედავად." }
      ],
      quiz: [
        { q: { en: "Which pseudo-class applies while a button is being pressed?", ka: "რომელი ფსევდო-კლასი მოქმედებს ღილაკზე დაჭერის დროს?" }, a: [":hover", ":active", ":focus", ":visited"], c: 1, why: { en: ":active = during the click.", ka: ":active = დაკლიკვის დროს." } },
        { q: { en: "`li:nth-child(2)` selects…", ka: "`li:nth-child(2)` ირჩევს…" }, a: [{ en: "the second li", ka: "მეორე li-ს" }, { en: "every second li", ka: "ყოველ მეორე li-ს" }, { en: "two li", ka: "ორ li-ს" }], c: 0, why: { en: "Only the 2nd. Every second would be `2n` or `even`.", ka: "მხოლოდ მე-2. ყოველი მეორე იქნებოდა `2n` ან `even`." } },
        { q: { en: "An input with a blinking cursor matches…", ka: "input მოციმციმე კურსორით ემთხვევა…" }, a: [":focus", ":active", ":checked", ":target"], c: 0, why: { en: "It has focus.", ka: "მას ფოკუსი აქვს." } },
        { q: { en: "How many colons does a pseudo-class have?", ka: "რამდენი ორწერტილი აქვს ფსევდო-კლასს?" }, a: ["1", "2", "0"], c: 0, why: { en: "One (`:hover`). Pseudo-elements use two (`::before`).", ka: "ერთი (`:hover`). ფსევდო-ელემენტს ორი აქვს (`::before`)." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_pseudo_classes.asp" }]
    },

    /* ---------------------------------------------------- 18 */
    {
      id: "pseudo-elements",
      title: { en: "Pseudo-elements", ka: "ფსევდო-ელემენტები" },
      from: { en: "Lecture 14", ka: "ლექცია 14" },
      keywords: "::before ::after ::first-letter ::first-line ::placeholder ::selection content",
      theory: {
        en: [
          "A **pseudo-element** styles a **part** of an element, or adds decorative content without touching the HTML. It has two colons: `p::first-line`.",
          "- `::before`: creates content **before** the element's content\n- `::after`: creates content **after** it\n- `::first-letter`: the first letter (e.g. a big magazine-style letter)\n- `::first-line`: the first line of text\n- `::placeholder`: the placeholder text of an input\n- `::selection`: text the user highlights with the mouse",
          "`::before` and `::after` need the `content` property, even if it's empty (`content: \"\"`), otherwise they don't appear. They're used for icons, decorative lines, quotes and badges."
        ],
        ka: [
          "**ფსევდო-ელემენტი** ელემენტის **ნაწილს** ასტილავს ან დეკორატიულ კონტენტს ამატებს HTML-ის შეხების გარეშე. მას ორი ორწერტილი აქვს: `p::first-line`.",
          "- `::before`: ქმნის შინაარსს ელემენტის კონტენტის **წინ**\n- `::after`: ქმნის შინაარსს მის **შემდეგ**\n- `::first-letter`: პირველი ასო (მაგ. ჟურნალის სტილის დიდი ასო)\n- `::first-line`: ტექსტის პირველი სტრიქონი\n- `::placeholder`: input-ის placeholder ტექსტი\n- `::selection`: ტექსტი, რომელსაც მომხმარებელი მაუსით მონიშნავს",
          "`::before`-სა და `::after`-ს `content` თვისება სჭირდება, თუნდაც ცარიელი (`content: \"\"`), თორემ არ გამოჩნდება. მათ იკონებისთვის, დეკორატიული ხაზებისთვის, ციტატებისა და ბეჯებისთვის ვიყენებთ."
        ]
      },
      code: {
        lang: "css",
        src: `.required::after {
  content: " *";
  color: crimson;
}

h2::before {
  content: "";
  display: inline-block;
  width: 6px;
  height: 1em;
  margin-right: 10px;
  background: #4f46e5;
  vertical-align: middle;
}

.article p:first-child::first-letter {
  font-size: 3em;
  float: left;
  line-height: 1;
  margin-right: 6px;
}

input::placeholder { color: #aaa; font-style: italic; }
::selection { background: #fde68a; }`
      },
      explain: [
        { l: "1-4", en: "Adds a red star after every label with class `required`.", ka: "`required` კლასის ყველა label-ს შემდეგ წითელ ვარსკვლავს ამატებს." },
        { l: "6-14", en: "An empty `::before` turned into a small colored bar in front of headings.", ka: "ცარიელი `::before` სათაურების წინ პატარა ფერად ზოლად იქცა." },
        { l: "16-21", en: "A big first letter, like in a printed book.", ka: "დიდი პირველი ასო, როგორც ნაბეჭდ წიგნში." },
        { l: "23-24", en: "Softer placeholder text and a yellow highlight when selecting.", ka: "უფრო რბილი placeholder ტექსტი და ყვითელი მონიშვნა." }
      ],
      practice: [
        {
          task: { en: "Add \"→ \" before every link in the footer using CSS only.", ka: "ფუტერის ყველა ბმულის წინ „→ “ დაამატე მხოლოდ CSS-ით." },
          solution: { lang: "css", src: `footer a::before { content: "→ "; }` }
        },
        {
          task: { en: "Make the first line of every paragraph in `.intro` bold.", ka: "`.intro`-ში ყველა აბზაცის პირველი სტრიქონი მსხვილი გახადე." },
          solution: { lang: "css", src: `.intro p::first-line { font-weight: bold; }` }
        },
        {
          task: { en: "Create an underline that grows from left to right when hovering a link, using `::after`.", ka: "შექმენი ხაზგასმა, რომელიც ბმულზე hover-ისას მარცხნიდან მარჯვნივ იზრდება, `::after`-ით." },
          solution: { lang: "css", src: `.link { position: relative; text-decoration: none; }
.link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 0;
  height: 2px;
  background: currentColor;
  transition: width 0.25s;
}
.link:hover::after { width: 100%; }` }
        }
      ],
      tips: [
        { t: "do", en: "Use pseudo-elements for decoration only. Important text belongs in the HTML.", ka: "ფსევდო-ელემენტები მხოლოდ დეკორაციისთვის გამოიყენე. მნიშვნელოვანი ტექსტი HTML-ს ეკუთვნის." },
        { t: "dont", en: "Forgetting `content: \"\"` is the #1 reason `::before` doesn't show.", ka: "`content: \"\"`-ის დავიწყება ყველაზე ხშირი მიზეზია, რის გამოც `::before` არ ჩანს." },
        { t: "note", en: "`<img>` and `<input>` can't have `::before`/`::after` (they have no content box).", ka: "`<img>`-სა და `<input>`-ს `::before`/`::after` ვერ ექნება (მათ კონტენტის ყუთი არ აქვთ)." }
      ],
      quiz: [
        { q: { en: "Which property is required for `::before` to appear?", ka: "რომელი თვისებაა აუცილებელი, რომ `::before` გამოჩნდეს?" }, a: ["display", "content", "position", "width"], c: 1, why: { en: "Without content the pseudo-element is not created.", ka: "content-ის გარეშე ფსევდო-ელემენტი არ იქმნება." } },
        { q: { en: "Which selects the first letter?", ka: "რომელი ირჩევს პირველ ასოს?" }, a: ["::first-line", "::first-letter", ":first-child", "::letter"], c: 1, why: { en: "::first-letter.", ka: "::first-letter." } },
        { q: { en: "Pseudo-elements are written with…", ka: "ფსევდო-ელემენტი იწერება…" }, a: [{ en: "one colon", ka: "ერთი ორწერტილით" }, { en: "two colons", ka: "ორი ორწერტილით" }, { en: "a dot", ka: "წერტილით" }], c: 1, why: { en: "`::` distinguishes them from pseudo-classes.", ka: "`::` მათ ფსევდო-კლასებისგან განასხვავებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_pseudo_elements.asp" }]
    },

    /* ---------------------------------------------------- 19 */
    {
      id: "transitions",
      title: { en: "Transitions and transform", ka: "Transition და transform" },
      from: { en: "Lecture 15", ka: "ლექცია 15" },
      keywords: "transition duration ease transform scale rotate translate translateX translateY hover effect",
      theory: {
        en: [
          "A **transition** animates a change smoothly instead of jumping. You write it on the normal state: `transition: property duration timing;`, e.g. `transition: background-color 0.3s ease;`.",
          "`transform` moves, resizes or rotates an element without affecting the elements around it:\n- `scale(1.1)`: change size (1 = normal)\n- `rotate(45deg)`: rotate in degrees\n- `translateX(20px)` / `translateY(-5px)`: move horizontally / vertically",
          "Timing functions (shared with animations):\n- `linear`: constant speed\n- `ease`: starts slow, speeds up, slows down at the end\n- `ease-in`: starts slow, then speeds up\n- `ease-out`: starts fast, slows down at the end\n- `ease-in-out`: starts slow and ends slow",
          "Transform + transition on `:hover` is the classic combo for interactive buttons and cards."
        ],
        ka: [
          "**Transition** ცვლილებას რბილად ანიმირებს, ნახტომის ნაცვლად. მას ჩვეულებრივ მდგომარეობაზე ვწერთ: `transition: თვისება ხანგრძლივობა რიტმი;`, მაგ. `transition: background-color 0.3s ease;`.",
          "`transform` ელემენტს ადგილს უცვლის, ზომას უცვლის ან ატრიალებს, გარშემო ელემენტებზე გავლენის გარეშე:\n- `scale(1.1)`: ზომის შეცვლა (1 = ჩვეულებრივი)\n- `rotate(45deg)`: როტაცია გრადუსებით\n- `translateX(20px)` / `translateY(-5px)`: ჰორიზონტალური / ვერტიკალური გადაადგილება",
          "სიჩქარის რიტმები (ანიმაციებთანაც საერთოა):\n- `linear`: მუდმივი სიჩქარით\n- `ease`: ნელა იწყება, ჩქარდება, ბოლოს ნელდება\n- `ease-in`: ნელა იწყება, მერე ჩქარდება\n- `ease-out`: სწრაფად იწყება, ბოლოს ნელდება\n- `ease-in-out`: ნელა იწყება და ნელა მთავრდება",
          "transform + transition `:hover`-ზე ინტერაქტიული ღილაკებისა და ბარათების კლასიკური კომბინაციაა."
        ]
      },
      code: {
        lang: "css",
        src: `.btn {
  background: #4f46e5;
  transition: background-color 0.3s ease, transform 0.2s ease;
}
.btn:hover {
  background: #3730a3;
  transform: translateY(-2px);
}

.card {
  transition: transform 0.3s ease-out;
}
.card:hover {
  transform: scale(1.04);
}

.arrow { transition: transform 0.25s; }
.open .arrow { transform: rotate(180deg); }`
      },
      explain: [
        { l: "3", en: "Two transitions, separated by a comma, each with its own duration.", ka: "ორი transition, მძიმით გამოყოფილი, თითოეულს თავისი ხანგრძლივობით." },
        { l: "5-8", en: "On hover the color darkens and the button rises 2px, both smoothly.", ka: "hover-ზე ფერი მუქდება და ღილაკი 2px-ით მაღლა იწევა, ორივე რბილად." },
        { l: "10-15", en: "The card grows by 4% on hover.", ka: "ბარათი hover-ზე 4%-ით იზრდება." },
        { l: "17-18", en: "An arrow that flips when its parent gets the `open` class (e.g. an accordion).", ka: "ისარი, რომელიც ბრუნდება, როცა მშობელი `open` კლასს მიიღებს (მაგ. accordion)." }
      ],
      practice: [
        {
          task: { en: "Make a link's color change smoothly over 0.4s on hover.", ka: "ბმულის ფერი hover-ზე 0.4 წამში რბილად შეცვალე." },
          solution: { lang: "css", src: `a { color: #333; transition: color 0.4s; }
a:hover { color: #4f46e5; }` }
        },
        {
          task: { en: "Rotate an icon 90° when hovering it.", ka: "იკონი hover-ზე 90°-ით შეატრიალე." },
          solution: { lang: "css", src: `.icon { transition: transform 0.3s; }
.icon:hover { transform: rotate(90deg); }` }
        },
        {
          task: { en: "Make an image zoom in on hover while staying inside its rounded frame.", ka: "გახადე სურათი, რომელიც hover-ზე დიდდება, მაგრამ თავის მომრგვალებულ ჩარჩოში რჩება." },
          solution: { lang: "css", src: `.frame { overflow: hidden; border-radius: 12px; }
.frame img { transition: transform 0.5s ease; display: block; }
.frame:hover img { transform: scale(1.1); }` },
          note: { en: "`overflow: hidden` on the frame clips the bigger image.", ka: "ჩარჩოზე `overflow: hidden` გადიდებულ სურათს ჭრის." }
        }
      ],
      tips: [
        { t: "do", en: "Animate `transform` and `opacity`: they're the smoothest (GPU-accelerated).", ka: "ანიმირე `transform` და `opacity`: ისინი ყველაზე რბილია (GPU-ით აჩქარებული)." },
        { t: "dont", en: "Avoid `transition: all`: it animates things you didn't plan.", ka: "მოერიდე `transition: all`-ს: ისეთ რამეებსაც ანიმირებს, რაც არ დაგიგეგმია." },
        { t: "note", en: "Put `transition` on the normal state so it animates both in and out.", ka: "`transition` ჩვეულებრივ მდგომარეობაზე დაწერე, რომ ორივე მიმართულებით ანიმირდეს." }
      ],
      quiz: [
        { q: { en: "Which transform makes an element 20% bigger?", ka: "რომელი transform ზრდის ელემენტს 20%-ით?" }, a: ["scale(1.2)", "scale(20%)", "size(1.2)", "grow(20)"], c: 0, why: { en: "1 = original size, so 1.2 = +20%.", ka: "1 = თავდაპირველი ზომა, 1.2 = +20%." } },
        { q: { en: "Which timing starts fast and slows down at the end?", ka: "რომელი რიტმი სწრაფად იწყება და ბოლოს ნელდება?" }, a: ["ease-in", "ease-out", "linear", "ease-in-out"], c: 1, why: { en: "ease-out = slows at the end (out).", ka: "ease-out = ბოლოს (out) ნელდება." } },
        { q: { en: "Where should `transition` be written?", ka: "სად უნდა დაიწეროს `transition`?" }, a: [{ en: "On the normal state", ka: "ჩვეულებრივ მდგომარეობაზე" }, { en: "Only in :hover", ka: "მხოლოდ :hover-ში" }, { en: "In HTML", ka: "HTML-ში" }], c: 0, why: { en: "Then it animates when entering AND leaving hover.", ka: "მაშინ hover-ში შესვლისას და გამოსვლისასაც ანიმირდება." } },
        { q: { en: "`translateY(-10px)` moves the element…", ka: "`translateY(-10px)` ელემენტს გადაადგილებს…" }, a: [{ en: "10px up", ka: "10px-ით ზემოთ" }, { en: "10px down", ka: "10px-ით ქვემოთ" }, { en: "10px left", ka: "10px-ით მარცხნივ" }], c: 0, why: { en: "Negative Y = up.", ka: "უარყოფითი Y = ზემოთ." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css3_transitions.asp" }]
    },

    /* ---------------------------------------------------- 20 */
    {
      id: "animations",
      title: { en: "Animations with @keyframes", ka: "ანიმაციები @keyframes-ით" },
      from: { en: "Lecture 15", ka: "ლექცია 15" },
      keywords: "@keyframes animation-name animation-duration animation-iteration-count animation-fill-mode forwards backwards both infinite timing",
      theory: {
        en: [
          "A transition needs a trigger (like hover). An **animation** can run on its own, repeat, and have many steps.",
          "`@keyframes name { ... }` creates an animation and gives it a name. Inside, `from`/`to` or percentages (`0%`, `50%`, `100%`) describe the steps.",
          "Then on the element:\n- `animation-name`: which animation to use\n- `animation-duration`: how long one run takes (`2s`, `5s`)\n- `animation-iteration-count`: how many times (`3`, `infinite`)\n- `animation-timing-function`: the speed rhythm (`linear`, `ease`, …)\n- `animation-delay`: wait before starting\n- `animation-fill-mode`: what the element looks like before/after the animation:",
          "- `forwards`: after the animation, the element stays in the last step\n- `backwards`: before it starts (during the delay), the element takes the first step\n- `both`: combines forwards + backwards\n- `none`: no effect before or after (default)"
        ],
        ka: [
          "transition-ს გამშვები სჭირდება (მაგ. hover). **ანიმაცია** შეიძლება თავისით გაეშვას, განმეორდეს და ბევრი ნაბიჯი ჰქონდეს.",
          "`@keyframes name { ... }` ქმნის ანიმაციას და სახელს არქმევს. შიგნით `from`/`to` ან პროცენტები (`0%`, `50%`, `100%`) ნაბიჯებს აღწერს.",
          "შემდეგ ელემენტზე:\n- `animation-name`: რომელ ანიმაციას ვიყენებთ\n- `animation-duration`: ერთი გავლის ხანგრძლივობა (`2s`, `5s`)\n- `animation-iteration-count`: რამდენჯერ ჩაივლის (`3`, `infinite`)\n- `animation-timing-function`: სიჩქარის რიტმი (`linear`, `ease`, …)\n- `animation-delay`: დაწყებამდე ლოდინი\n- `animation-fill-mode`: როგორ გამოიყურება ელემენტი ანიმაციამდე/შემდეგ:",
          "- `forwards`: ანიმაციის დასრულების შემდეგ ელემენტი ბოლო სტადიაში რჩება\n- `backwards`: დაწყებამდე (delay-ის დროს) ელემენტი საწყის სტადიას იღებს\n- `both`: forwards + backwards ერთად\n- `none`: ანიმაცია ელემენტს არც დასაწყისში და არც ბოლოს არ ცვლის (ნაგულისხმევი)"
        ]
      },
      code: {
        lang: "css",
        src: `@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.08); }
  100% { transform: scale(1); }
}

.hero h1 {
  animation-name: fadeUp;
  animation-duration: 0.8s;
  animation-timing-function: ease-out;
  animation-fill-mode: both;
  animation-delay: 0.2s;
}

.notification-dot {
  animation: pulse 1.5s ease-in-out infinite;
}`
      },
      explain: [
        { l: "1-4", en: "A two-step animation: invisible and lower → visible and in place.", ka: "ორნაბიჯიანი ანიმაცია: უხილავი და ქვემოთ → ხილული და თავის ადგილზე." },
        { l: "6-10", en: "Three steps with percentages: grow in the middle, return at the end.", ka: "სამი ნაბიჯი პროცენტებით: შუაში იზრდება, ბოლოს ბრუნდება." },
        { l: "16", en: "`both`: invisible during the 0.2s delay, and stays visible at the end.", ka: "`both`: 0.2წმ delay-ის დროს უხილავია, ბოლოს კი ხილული რჩება." },
        { l: "21", en: "The shorthand: name, duration, timing, count, all in one line.", ka: "მოკლე ჩანაწერი: სახელი, ხანგრძლივობა, რიტმი, რაოდენობა ერთ ხაზზე." }
      ],
      practice: [
        {
          task: { en: "Make a square that spins forever (one full turn every 2 seconds).", ka: "შექმენი კვადრატი, რომელიც უსასრულოდ ტრიალებს (ერთი სრული ბრუნი ყოველ 2 წამში)." },
          solution: { lang: "css", src: `@keyframes spin {
  to { transform: rotate(360deg); }
}
.square { animation: spin 2s linear infinite; }` }
        },
        {
          task: { en: "A box slides 200px to the right once and should STAY there. Which fill-mode?", ka: "ბლოკი ერთხელ 200px-ით მარჯვნივ მიდის და იქ უნდა დარჩეს. რომელი fill-mode?" },
          solution: { lang: "css", src: `@keyframes slide { to { transform: translateX(200px); } }
.box { animation: slide 1s ease forwards; }` },
          note: { en: "Without `forwards` it jumps back to the start when the animation ends.", ka: "`forwards`-ის გარეშე ანიმაციის ბოლოს თავდაპირველ ადგილზე ხტება." }
        },
        {
          task: { en: "Make a loading indicator: three dots that fade in and out one after another.", ka: "შექმენი ჩატვირთვის ინდიკატორი: სამი წერტილი, რომლებიც რიგრიგობით ჩნდება და ქრება." },
          solution: { lang: "css", src: `@keyframes blink {
  0%, 100% { opacity: 0.2; }
  50%      { opacity: 1; }
}
.dot { animation: blink 1.2s infinite; }
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }` }
        }
      ],
      tips: [
        { t: "do", en: "Respect users who turn off motion: wrap big animations in `@media (prefers-reduced-motion: no-preference) { … }`.", ka: "პატივი ეცი მომხმარებლებს, რომლებიც მოძრაობას თიშავენ: დიდი ანიმაციები `@media (prefers-reduced-motion: no-preference) { … }`-ში ჩასვი." },
        { t: "dont", en: "Too many infinite animations distract and drain phone batteries.", ka: "ბევრი უსასრულო ანიმაცია ყურადღებას ფანტავს და ტელეფონის ბატარეას ხარჯავს." },
        { t: "note", en: "The keyframes name is case-sensitive and must match `animation-name` exactly.", ka: "keyframes-ის სახელში ასოების ზომას მნიშვნელობა აქვს და `animation-name`-ს ზუსტად უნდა ემთხვეოდეს." }
      ],
      quiz: [
        { q: { en: "How do you make an animation repeat forever?", ka: "როგორ გავიმეოროთ ანიმაცია უსასრულოდ?" }, a: ["animation-iteration-count: infinite", "animation-loop: true", "animation-repeat: always"], c: 0, why: { en: "`infinite` as the iteration count.", ka: "`infinite`, როგორც გამეორებების რაოდენობა." } },
        { q: { en: "Which fill-mode keeps the last step after the animation ends?", ka: "რომელი fill-mode ინარჩუნებს ბოლო სტადიას ანიმაციის შემდეგ?" }, a: ["backwards", "forwards", "none", "reverse"], c: 1, why: { en: "forwards = keep the end state.", ka: "forwards = საბოლოო მდგომარეობის შენარჩუნება." } },
        { q: { en: "What does `@keyframes` do?", ka: "რას აკეთებს `@keyframes`?" }, a: [{ en: "Defines the steps of a named animation", ka: "სახელიანი ანიმაციის ნაბიჯებს განსაზღვრავს" }, { en: "Starts the animation", ka: "ანიმაციას იწყებს" }, { en: "Sets the speed", ka: "სიჩქარეს ადგენს" }], c: 0, why: { en: "The element starts it with `animation-name`.", ka: "ელემენტი მას `animation-name`-ით იწყებს." } },
        { q: { en: "Animation vs transition: which can run without a hover/class change?", ka: "ანიმაცია და transition: რომელი შეიძლება გაეშვას hover/კლასის ცვლილების გარეშე?" }, a: ["animation", "transition"], c: 0, why: { en: "Animations can start on page load.", ka: "ანიმაცია გვერდის ჩატვირთვისასაც შეიძლება დაიწყოს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css3_animations.asp" }]
    },

    /* ---------------------------------------------------- 21 */
    {
      id: "responsive",
      title: { en: "Responsive design and media queries", ka: "რესპონსიული დიზაინი და media query" },
      from: { en: "Lecture 12", ka: "ლექცია 12" },
      keywords: "media query @media min-width max-width responsive mobile first breakpoint viewport",
      theory: {
        en: [
          "A **responsive** site looks good on phones, tablets and laptops. Three ingredients: the viewport meta tag, flexible sizes (%, fr, max-width) and **media queries**.",
          "A media query applies CSS only when a condition is true:\n`@media screen and (min-width: 768px) and (max-width: 1024px) { … }`\n- `min-width`: from this width **and wider**\n- `max-width`: up to this width **and narrower**\n- the same works for height: `min-height`, `max-height`",
          "**Mobile first**: write the phone styles as the default, then add `min-width` queries for bigger screens. Common breakpoints: 576px, 768px, 992px, 1200px, but choose them where *your* layout breaks, not by device names."
        ],
        ka: [
          "**რესპონსიული** საიტი კარგად გამოიყურება ტელეფონზე, ტაბლეტზე და ლეპტოპზე. სამი ინგრედიენტი: viewport მეტა თეგი, მოქნილი ზომები (%, fr, max-width) და **media query**-ები.",
          "media query CSS-ს მხოლოდ მაშინ იყენებს, როცა პირობა ჭეშმარიტია:\n`@media screen and (min-width: 768px) and (max-width: 1024px) { … }`\n- `min-width`: ამ სიგანიდან **და უფრო ფართო**\n- `max-width`: ამ სიგანემდე **და უფრო ვიწრო**\n- იგივე მუშაობს სიმაღლეზეც: `min-height`, `max-height`",
          "**Mobile first**: ტელეფონის სტილი ნაგულისხმევად დაწერე, შემდეგ დიდი ეკრანებისთვის `min-width` query-ები დაამატე. გავრცელებული წყვეტის წერტილებია (breakpoints): 576px, 768px, 992px, 1200px, მაგრამ აირჩიე იქ, სადაც *შენი* განლაგება იშლება, და არა მოწყობილობის სახელით."
        ]
      },
      code: {
        lang: "css",
        src: `/* phones first: one column */
.products {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
.menu { display: none; }
.burger { display: block; }

/* tablets: 2 columns */
@media (min-width: 768px) {
  .products { grid-template-columns: repeat(2, 1fr); }
}

/* laptops: 4 columns, full menu */
@media (min-width: 1024px) {
  .products { grid-template-columns: repeat(4, 1fr); }
  .menu { display: flex; }
  .burger { display: none; }
}

img { max-width: 100%; height: auto; }`
      },
      explain: [
        { l: "2-8", en: "Default (phone) styles: one column, burger button, hidden menu.", ka: "ნაგულისხმევი (ტელეფონის) სტილი: ერთი სვეტი, ბურგერ ღილაკი, დამალული მენიუ." },
        { l: "11-13", en: "From 768px up: two columns.", ka: "768px-იდან ზემოთ: ორი სვეტი." },
        { l: "16-20", en: "From 1024px up: four columns, the full menu shows and the burger hides.", ka: "1024px-იდან ზემოთ: ოთხი სვეტი, სრული მენიუ ჩანს, ბურგერი იმალება." },
        { l: "22", en: "Images never get wider than their container.", ka: "სურათი კონტეინერზე ფართო არასდროს ხდება." }
      ],
      practice: [
        {
          task: { en: "Make the body font 18px on screens 1200px and wider.", ka: "1200px და უფრო ფართო ეკრანზე body-ს შრიფტი 18px გახადე." },
          solution: { lang: "css", src: `@media (min-width: 1200px) {
  body { font-size: 18px; }
}` }
        },
        {
          task: { en: "Hide the sidebar on screens narrower than 768px.", ka: "768px-ზე ვიწრო ეკრანზე გვერდითი ზოლი დამალე." },
          solution: { lang: "css", src: `@media (max-width: 767px) {
  aside { display: none; }
}` }
        },
        {
          task: { en: "A two-column layout (image left, text right) must stack on phones, image on top. Write it mobile first.", ka: "ორსვეტიანი განლაგება (სურათი მარცხნივ, ტექსტი მარჯვნივ) ტელეფონზე ერთმანეთის ქვეშ უნდა ჩალაგდეს, სურათი ზემოთ. დაწერე mobile first მიდგომით." },
          solution: { lang: "css", src: `.split {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
@media (min-width: 768px) {
  .split { flex-direction: row; align-items: center; }
  .split > * { flex: 1; }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Test with DevTools' device toolbar (Ctrl + Shift + M) and on a real phone.", ka: "შეამოწმე DevTools-ის მოწყობილობების პანელით (Ctrl + Shift + M) და ნამდვილ ტელეფონზე." },
        { t: "dont", en: "Without `<meta name=\"viewport\" …>`, media queries won't work as expected on phones.", ka: "`<meta name=\"viewport\" …>`-ის გარეშე media query ტელეფონზე სწორად არ იმუშავებს." },
        { t: "note", en: "Media queries go at the end of the CSS file, so they override the earlier rules.", ka: "media query CSS ფაილის ბოლოს იწერება, რომ ადრინდელი წესები გადაფაროს." }
      ],
      quiz: [
        { q: { en: "`@media (min-width: 768px)` applies when the screen is…", ka: "`@media (min-width: 768px)` მოქმედებს, როცა ეკრანი…" }, a: [{ en: "768px or wider", ka: "768px ან უფრო ფართოა" }, { en: "narrower than 768px", ka: "768px-ზე ვიწროა" }, { en: "exactly 768px", ka: "ზუსტად 768px-ია" }], c: 0, why: { en: "min = this is the minimum.", ka: "min = ეს მინიმუმია." } },
        { q: { en: "\"Mobile first\" means…", ka: "„Mobile first“ ნიშნავს…" }, a: [{ en: "default styles for phones, then min-width for bigger screens", ka: "ნაგულისხმევი სტილი ტელეფონისთვის, შემდეგ min-width დიდი ეკრანებისთვის" }, { en: "build only for phones", ka: "მხოლოდ ტელეფონისთვის აწყობა" }, { en: "use max-width everywhere", ka: "ყველგან max-width-ის გამოყენება" }], c: 0, why: { en: "Start small, add complexity as space grows.", ka: "პატარით დაიწყე და სივრცის ზრდასთან ერთად სირთულე დაამატე." } },
        { q: { en: "Which rule stops images from overflowing?", ka: "რომელი წესი აჩერებს სურათების გადმოსვლას?" }, a: ["img { max-width: 100%; }", "img { width: 100vw; }", "img { overflow: none; }"], c: 0, why: { en: "max-width: 100% keeps them inside their parent.", ka: "max-width: 100% მათ მშობლის შიგნით ტოვებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css_rwd_mediaqueries.asp" }]
    },

    /* ---------------------------------------------------- 22 */
    {
      id: "variables",
      title: { en: "CSS variables", ka: "CSS ცვლადები" },
      keywords: "custom properties var --color :root theme dark mode",
      theory: {
        en: [
          "**CSS variables** (custom properties) store a value once and reuse it everywhere. They start with two dashes and are usually declared on `:root` (the `<html>` element), so the whole page can use them: `:root { --accent: #4f46e5; }`.",
          "Use them with `var()`: `color: var(--accent);`. A fallback is possible: `var(--accent, blue)`.",
          "The big advantage: change the value in **one place** and the whole site updates. That makes themes easy: redefine the variables under `[data-theme=\"dark\"]` and you have dark mode. (This very site works that way.)",
          "Unlike SCSS variables, CSS variables live in the browser, so JavaScript and media queries can change them while the page is running."
        ],
        ka: [
          "**CSS ცვლადები** (custom properties) მნიშვნელობას ერთხელ ინახავს და ყველგან იყენებს. ისინი ორი დეფისით იწყება და ჩვეულებრივ `:root`-ზე (`<html>` ელემენტზე) ცხადდება, რომ მთელმა გვერდმა გამოიყენოს: `:root { --accent: #4f46e5; }`.",
          "მათ `var()`-ით ვიყენებთ: `color: var(--accent);`. სათადარიგო მნიშვნელობაც შეიძლება: `var(--accent, blue)`.",
          "დიდი უპირატესობა: მნიშვნელობას **ერთ ადგილას** ცვლი და მთელი საიტი განახლდება. ეს თემებს ამარტივებს: `[data-theme=\"dark\"]`-ის ქვეშ ცვლადებს თავიდან განსაზღვრავ და dark mode მზადაა. (სწორედ ეს საიტიც ასე მუშაობს.)",
          "SCSS ცვლადებისგან განსხვავებით, CSS ცვლადები ბრაუზერში „ცოცხლობს“, ამიტომ JavaScript-სა და media query-ს გვერდის მუშაობისას მათი შეცვლა შეუძლია."
        ]
      },
      code: {
        lang: "css",
        src: `:root {
  --accent: #4f46e5;
  --bg: #ffffff;
  --text: #1c1c22;
  --radius: 10px;
  --space: 16px;
}

[data-theme="dark"] {
  --bg: #111114;
  --text: #ececf1;
}

body { background: var(--bg); color: var(--text); }

.btn {
  background: var(--accent);
  border-radius: var(--radius);
  padding: calc(var(--space) / 2) var(--space);
}`
      },
      explain: [
        { l: "1-7", en: "The design tokens of the site, all in one place.", ka: "საიტის დიზაინის „ტოკენები“, ყველა ერთ ადგილას." },
        { l: "9-12", en: "In dark mode only two variables change; everything that uses them follows.", ka: "dark mode-ში მხოლოდ ორი ცვლადი იცვლება; ყველაფერი, რაც მათ იყენებს, მას მიჰყვება." },
        { l: "14", en: "Using variables with `var()`.", ka: "ცვლადების გამოყენება `var()`-ით." },
        { l: "19", en: "`calc()` can do math with variables: half the spacing vertically.", ka: "`calc()` ცვლადებით ითვლის: ვერტიკალურად დაშორების ნახევარი." }
      ],
      practice: [
        {
          task: { en: "Create a variable `--main-color` and use it for all `h1` and buttons.", ka: "შექმენი ცვლადი `--main-color` და გამოიყენე ყველა `h1`-სა და ღილაკზე." },
          solution: { lang: "css", src: `:root { --main-color: teal; }
h1 { color: var(--main-color); }
button { background: var(--main-color); }` }
        },
        {
          task: { en: "Add a dark theme: when `<html data-theme=\"dark\">`, background black and text white.", ka: "დაამატე მუქი თემა: როცა `<html data-theme=\"dark\">`, ფონი შავი და ტექსტი თეთრი." },
          solution: { lang: "css", src: `:root { --bg: white; --text: black; }
[data-theme="dark"] { --bg: #121212; --text: #f5f5f5; }
body { background: var(--bg); color: var(--text); }` }
        },
        {
          task: { en: "Make the spacing variable bigger on large screens, so all paddings grow at once.", ka: "დიდ ეკრანზე დაშორების ცვლადი გაზარდე, რომ ყველა padding ერთდროულად გაიზარდოს." },
          solution: { lang: "css", src: `:root { --space: 12px; }
@media (min-width: 1024px) {
  :root { --space: 24px; }
}
.card { padding: var(--space); }` }
        }
      ],
      tips: [
        { t: "do", en: "Name variables by role (`--accent`, `--text`), not by value (`--purple`).", ka: "ცვლადებს როლით დაარქვი სახელი (`--accent`, `--text`) და არა მნიშვნელობით (`--purple`)." },
        { t: "dont", en: "`--Accent` and `--accent` are different variables: names are case-sensitive.", ka: "`--Accent` და `--accent` სხვადასხვა ცვლადია: სახელებში ასოების ზომას მნიშვნელობა აქვს." },
        { t: "note", en: "JS can set one: `document.documentElement.style.setProperty('--accent', 'red')`.", ka: "JS-ით შეცვლა: `document.documentElement.style.setProperty('--accent', 'red')`." }
      ],
      quiz: [
        { q: { en: "How do you use a CSS variable named `--gap`?", ka: "როგორ გამოვიყენოთ CSS ცვლადი `--gap`?" }, a: ["$gap", "var(--gap)", "@gap", "--gap()"], c: 1, why: { en: "var() reads a custom property.", ka: "var() custom property-ს კითხულობს." } },
        { q: { en: "Where are global variables usually declared?", ka: "სად ცხადდება ჩვეულებრივ გლობალური ცვლადები?" }, a: [":root", "body p", "@media"], c: 0, why: { en: ":root = the html element; everything inherits from it.", ka: ":root = html ელემენტი; ყველა მისგან იმემკვიდრებს." } },
        { q: { en: "Can JavaScript change a CSS variable while the page runs?", ka: "შეუძლია JavaScript-ს CSS ცვლადის შეცვლა გვერდის მუშაობისას?" }, a: [{ en: "Yes", ka: "კი" }, { en: "No", ka: "არა" }], c: 0, why: { en: "CSS variables live in the browser (SCSS variables don't).", ka: "CSS ცვლადები ბრაუზერში ცოცხლობს (SCSS ცვლადები — არა)." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties" }, { t: "W3Schools", u: "https://www.w3schools.com/css/css3_variables.asp" }]
    },

    /* ---------------------------------------------------- 23 */
    {
      id: "scss",
      title: { en: "SCSS", ka: "SCSS" },
      from: { en: "Lecture 16", ka: "ლექცია 16" },
      keywords: "sass scss watch sass variables $ nesting mixin include extend import partial",
      theory: {
        en: [
          "**SCSS** (Sass) is a tool that makes writing CSS easier. The browser doesn't understand SCSS, so it is **compiled** to normal CSS. In VS Code we use the **Live Sass Compiler** extension: press \"Watch Sass\" at the bottom bar and it turns `style.scss` into `style.css` on every save. We don't touch the `style.css.map` file, and in HTML the `<link>` always points to `style.css`, never `style.scss`.",
          "What SCSS gives us:\n- **variables** with `$`: `$main: #4f46e5;`: reuse a value many times and change the design in one place\n- **nesting**: write child selectors inside the parent, which mirrors the HTML structure\n- `@mixin` + `@include`: a reusable \"function\" of styles, often with arguments\n- `@extend`: share the styles of an existing class with another\n- partials and `@import`: split code into files whose names start with `_` (e.g. `_buttons.scss`), then `@import \"buttons\";` without the `_` and `.scss`",
          "Angular projects can use SCSS out of the box (we chose SCSS when creating the project)."
        ],
        ka: [
          "**SCSS** (Sass) CSS-ის ხელსაწყოა, რომელიც სტილების წერას გვიადვილებს. ბრაუზერს SCSS არ ესმის, ამიტომ ის ჩვეულებრივ CSS-ად **კომპილირდება**. VS Code-ში ვიყენებთ **Live Sass Compiler** გაფართოებას: ქვედა ზოლზე დააჭირე „Watch Sass“-ს და ის `style.scss`-ს ყოველ შენახვაზე `style.css`-ად აქცევს. `style.css.map` ფაილს არ ვეხებით, HTML-ში კი `<link>` ყოველთვის `style.css`-ზე მიუთითებს და არა `style.scss`-ზე.",
          "რას გვაძლევს SCSS:\n- **ცვლადები** `$`-ით: `$main: #4f46e5;`: მნიშვნელობა ბევრჯერ გამოიყენე და დიზაინი ერთ ადგილას შეცვალე\n- **nesting** (ჩადგმა): შვილი სელექტორები მშობლის შიგნით იწერება, რაც HTML-ის სტრუქტურას იმეორებს\n- `@mixin` + `@include`: სტილების მრავალჯერადი „ფუნქცია“, ხშირად არგუმენტებით\n- `@extend`: არსებული კლასის სტილის სხვასთვის გაზიარება\n- partial-ები და `@import`: კოდი ფაილებად დაყავი, რომელთა სახელი `_`-ით იწყება (მაგ. `_buttons.scss`), შემდეგ კი `@import \"buttons\";` — `_`-ისა და `.scss`-ის გარეშე",
          "Angular პროექტებში SCSS თავიდანვე მუშაობს (პროექტის შექმნისას SCSS ავირჩიეთ)."
        ]
      },
      code: {
        lang: "scss",
        src: `// _variables.scss
$main: #4f46e5;
$radius: 10px;

// style.scss
@import "variables";

@mixin box($color, $pad: 16px) {
  background-color: $color;
  padding: $pad;
  border-radius: $radius;
}

.card {
  @include box(white);

  h3 { color: $main; }
  img { width: 100%; }

  &:hover { box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1); }
}

.message { padding: 12px; border: 1px solid #ddd; }
.error { @extend .message; border-color: crimson; }`
      },
      explain: [
        { l: "2-3", en: "SCSS variables, defined in a partial file.", ka: "SCSS ცვლადები, partial ფაილში განსაზღვრული." },
        { l: "6", en: "Imports `_variables.scss` (no underscore, no extension).", ka: "`_variables.scss`-ის იმპორტი (ქვედატირეს და გაფართოების გარეშე)." },
        { l: "8-12", en: "A mixin with a required `$color` argument and an optional `$pad` (default 16px).", ka: "mixin სავალდებულო `$color` არგუმენტით და არჩევითი `$pad`-ით (ნაგულისხმევი 16px)." },
        { l: "14-21", en: "Nesting: `h3` and `img` inside `.card` compile to `.card h3`, `.card img`. `&` means \"this element\", so `&:hover` = `.card:hover`.", ka: "Nesting: `.card`-ში ჩაწერილი `h3` და `img` კომპილირდება `.card h3`, `.card img`-ად. `&` ნიშნავს „ეს ელემენტი“, ამიტომ `&:hover` = `.card:hover`." },
        { l: "23-24", en: "`.error` gets all of `.message`'s styles, plus its own.", ka: "`.error` `.message`-ის ყველა სტილს იღებს და საკუთარსაც ამატებს." }
      ],
      practice: [
        {
          task: { en: "Rewrite with nesting: `nav {}`, `nav ul {}`, `nav a {}`, `nav a:hover {}`.", ka: "გადაწერე nesting-ით: `nav {}`, `nav ul {}`, `nav a {}`, `nav a:hover {}`." },
          solution: { lang: "scss", src: `nav {
  ul { list-style: none; }
  a {
    color: #333;
    &:hover { color: $main; }
  }
}` }
        },
        {
          task: { en: "Create a mixin `flex-center` and use it on two elements.", ka: "შექმენი mixin `flex-center` და ორ ელემენტზე გამოიყენე." },
          solution: { lang: "scss", src: `@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}
.hero { @include flex-center; height: 100vh; }
.modal { @include flex-center; }` }
        },
        {
          task: { en: "Split a project into `_variables.scss`, `_header.scss`, `_footer.scss` and import them into `style.scss`.", ka: "დაყავი პროექტი `_variables.scss`, `_header.scss`, `_footer.scss` ფაილებად და `style.scss`-ში დააიმპორტე." },
          solution: { lang: "scss", src: `// style.scss
@import "variables";
@import "header";
@import "footer";` },
          note: { en: "Order matters: variables first, because the other files use them. (Newer Sass recommends `@use`, which works similarly.)", ka: "თანმიმდევრობას მნიშვნელობა აქვს: ჯერ ცვლადები, რადგან სხვა ფაილები მათ იყენებს. (ახალი Sass `@use`-ს გირჩევს, რომელიც მსგავსად მუშაობს.)" }
        }
      ],
      tips: [
        { t: "do", en: "Keep nesting at most 3 levels deep, or the CSS becomes too specific.", ka: "nesting მაქსიმუმ 3 დონის სიღრმეზე შეინარჩუნე, თორემ CSS ზედმეტად სპეციფიკური ხდება." },
        { t: "dont", en: "Editing `style.css` by hand: your changes are overwritten on the next SCSS save.", ka: "`style.css`-ის ხელით რედაქტირება: შემდეგ SCSS შენახვაზე ცვლილებები გადაიწერება." },
        { t: "note", en: "SCSS variables (`$`) disappear after compiling; CSS variables (`--`) stay live in the browser.", ka: "SCSS ცვლადები (`$`) კომპილაციის შემდეგ ქრება; CSS ცვლადები (`--`) ბრაუზერში ცოცხლობს." }
      ],
      quiz: [
        { q: { en: "Which file does HTML link to?", ka: "რომელ ფაილს უკავშირდება HTML?" }, a: ["style.scss", "style.css", "style.css.map"], c: 1, why: { en: "Browsers read only CSS; SCSS is compiled into it.", ka: "ბრაუზერი მხოლოდ CSS-ს კითხულობს; SCSS მასში კომპილირდება." } },
        { q: { en: "How do you declare an SCSS variable?", ka: "როგორ გამოვაცხადოთ SCSS ცვლადი?" }, a: ["--main: red;", "$main: red;", "@main: red;", "var main = red;"], c: 1, why: { en: "SCSS variables start with $.", ka: "SCSS ცვლადი $-ით იწყება." } },
        { q: { en: "How do you use a mixin?", ka: "როგორ გამოვიყენოთ mixin?" }, a: ["@include name;", "@mixin name;", "@extend name;", "@use name;"], c: 0, why: { en: "@mixin defines, @include uses.", ka: "@mixin განსაზღვრავს, @include იყენებს." } },
        { q: { en: "A partial file must be named…", ka: "partial ფაილს უნდა ერქვას…" }, a: ["_buttons.scss", "buttons.partial", "#buttons.scss"], c: 0, why: { en: "The leading underscore marks a partial.", ka: "წინ ქვედატირე partial-ს აღნიშნავს." } }
      ],
      links: [{ t: "Sass docs", u: "https://sass-lang.com/guide/" }, { t: "W3Schools", u: "https://www.w3schools.com/sass/" }]
    },

    /* ---------------------------------------------------- 24 */
    {
      id: "bootstrap",
      title: { en: "Bootstrap", ka: "Bootstrap" },
      from: { en: "Lecture 19", ka: "ლექცია 19" },
      keywords: "bootstrap cdn container row col grid 12 btn card navbar carousel modal accordion",
      theory: {
        en: [
          "**Bootstrap** is a CSS (and JS) library with ready-made classes and components. To use it we take two links from the documentation: the **CSS** link in `<head>` and the **JS** script right before `</body>`.",
          "Bootstrap's classes are reserved: `container`, `row`, `col`, `btn`, `card`, `carousel` and so on already have styles written for them. We can't rename them. If you want a different design, add your own class next to them.",
          "Layout works on a **12-column grid**: the parent gets `container` (fixed width) or `container-fluid` (full width), inside it a `row`, and inside the row columns `col` or `col-n` (n out of 12). With breakpoints: `col-12 col-md-6 col-lg-4` = full width on phones, half on tablets, a third on laptops.",
          "Bootstrap has many ready components: Carousel, Accordion, Navbar, Card, Modal, Tabs, Buttons, Alerts. Find one in the docs, copy it into your HTML and it works."
        ],
        ka: [
          "**Bootstrap** CSS (და JS) ბიბლიოთეკაა მზა კლასებითა და კომპონენტებით. გამოსაყენებლად დოკუმენტაციიდან ორ ბმულს ვიღებთ: **CSS** ბმულს `<head>`-ში და **JS** სკრიპტს `</body>`-ს წინ.",
          "Bootstrap-ის კლასები დარეზერვებულია: `container`, `row`, `col`, `btn`, `card`, `carousel` და ა.შ. უკვე გაწერილი სტილები აქვს. მათ ვერ გადავარქმევთ. თუ განსხვავებული დიზაინი გინდა, მათ გვერდით საკუთარი კლასი დაამატე.",
          "განლაგება **12-სვეტიან ბადეზე** მუშაობს: მშობელს ვაძლევთ `container`-ს (ფიქსირებული სიგანე) ან `container-fluid`-ს (სრული სიგანე), შიგნით ვაკეთებთ `row`-ს, row-ში კი სვეტებს `col` ან `col-n` (n 12-დან). წყვეტის წერტილებით: `col-12 col-md-6 col-lg-4` = ტელეფონზე სრული სიგანე, ტაბლეტზე ნახევარი, ლეპტოპზე მესამედი.",
          "Bootstrap-ს უამრავი მზა კომპონენტი აქვს: Carousel, Accordion, Navbar, Card, Modal, Tabs, Buttons, Alerts. იპოვე დოკუმენტაციაში, დააკოპირე HTML-ში და უკვე მუშაობს."
        ]
      },
      code: {
        lang: "html",
        src: `<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body>
  <div class="container my-4">
    <div class="row g-3">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">HTML course</h5>
            <p class="card-text">From zero to your first site.</p>
            <a href="#" class="btn btn-primary my-btn">Enroll</a>
          </div>
        </div>
      </div>
      <!-- more columns... -->
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>`
      },
      explain: [
        { l: "2", en: "Bootstrap's CSS from the CDN, in the head.", ka: "Bootstrap-ის CSS CDN-იდან, head-ში." },
        { l: "5", en: "`container` centers the content; `my-4` is a utility class: vertical margin.", ka: "`container` კონტენტს ცენტრში აყენებს; `my-4` დამხმარე კლასია: ვერტიკალური margin." },
        { l: "6", en: "`row` starts a grid row; `g-3` sets the gap between columns.", ka: "`row` ბადის რიგს იწყებს; `g-3` სვეტებს შორის დაშორებას ადგენს." },
        { l: "7", en: "12/12 on phones, 6/12 from md, 4/12 from lg.", ka: "ტელეფონზე 12/12, md-იდან 6/12, lg-იდან 4/12." },
        { l: "12", en: "Bootstrap's button classes plus our own `my-btn` for custom styling.", ka: "Bootstrap-ის ღილაკის კლასები და ჩვენი `my-btn` საკუთარი სტილისთვის." },
        { l: "20", en: "The JS bundle before `</body>`: needed for interactive parts (navbar toggle, modal, carousel).", ka: "JS bundle `</body>`-ს წინ: ინტერაქტიული ნაწილებისთვის სჭირდება (navbar, modal, carousel)." }
      ],
      practice: [
        {
          task: { en: "Connect Bootstrap and make a green button and a red button.", ka: "დააკავშირე Bootstrap და შექმენი მწვანე და წითელი ღილაკი." },
          solution: { lang: "html", src: `<button class="btn btn-success">Save</button>
<button class="btn btn-danger">Delete</button>` }
        },
        {
          task: { en: "Build a row with 3 equal columns that stack on phones.", ka: "ააწყე რიგი 3 თანაბარი სვეტით, რომლებიც ტელეფონზე ერთმანეთის ქვეშ ლაგდება." },
          solution: { lang: "html", src: `<div class="container">
  <div class="row">
    <div class="col-12 col-md-4">One</div>
    <div class="col-12 col-md-4">Two</div>
    <div class="col-12 col-md-4">Three</div>
  </div>
</div>` }
        },
        {
          task: { en: "Copy the Accordion component from the docs with 3 FAQ questions, then change its header color with your own CSS.", ka: "დოკუმენტაციიდან დააკოპირე Accordion კომპონენტი 3 FAQ კითხვით და შემდეგ სათაურის ფერი საკუთარი CSS-ით შეცვალე." },
          solution: { lang: "css", src: `/* your style.css, linked AFTER bootstrap.min.css */
.faq .accordion-button:not(.collapsed) {
  background-color: #eef0ff;
  color: #4f46e5;
}` },
          note: { en: "Add `class=\"accordion faq\"` to the accordion so your rule only affects this one.", ka: "accordion-ს დაამატე `class=\"accordion faq\"`, რომ შენი წესი მხოლოდ მასზე იმოქმედოს." }
        }
      ],
      tips: [
        { t: "do", en: "Link your own CSS **after** Bootstrap so your rules can override it.", ka: "საკუთარი CSS Bootstrap-ის **შემდეგ** დააკავშირე, რომ შენმა წესებმა გადაფაროს." },
        { t: "dont", en: "Forgetting the JS bundle: the burger menu, modals and carousel won't work.", ka: "JS bundle-ის დავიწყება: ბურგერ მენიუ, modal-ები და carousel არ იმუშავებს." },
        { t: "note", en: "Every Bootstrap site looks the same if you don't customize it. Learn plain CSS first, then use Bootstrap to go faster.", ka: "ყველა Bootstrap საიტი ერთნაირად გამოიყურება, თუ არ შეცვლი. ჯერ სუფთა CSS ისწავლე, შემდეგ Bootstrap სისწრაფისთვის გამოიყენე." }
      ],
      quiz: [
        { q: { en: "How many columns does Bootstrap's grid have?", ka: "რამდენი სვეტი აქვს Bootstrap-ის ბადეს?" }, a: ["10", "12", "16", "24"], c: 1, why: { en: "12 divides nicely into halves, thirds, quarters.", ka: "12 კარგად იყოფა ნახევრებად, მესამედებად, მეოთხედებად." } },
        { q: { en: "Where does the Bootstrap JS script go?", ka: "სად იწერება Bootstrap-ის JS სკრიპტი?" }, a: [{ en: "Before `</body>`", ka: "`</body>`-ს წინ" }, { en: "In the CSS file", ka: "CSS ფაილში" }, { en: "Inside `<title>`", ka: "`<title>`-ში" }], c: 0, why: { en: "At the end, after the HTML it works with.", ka: "ბოლოს, იმ HTML-ის შემდეგ, რომელთანაც მუშაობს." } },
        { q: { en: "`col-md-6` means…", ka: "`col-md-6` ნიშნავს…" }, a: [{ en: "half width from the md breakpoint up", ka: "ნახევარი სიგანე md წერტილიდან ზემოთ" }, { en: "6 pixels", ka: "6 პიქსელს" }, { en: "6 columns on phones only", ka: "6 სვეტს მხოლოდ ტელეფონზე" }], c: 0, why: { en: "6 of 12 = 50%, from medium screens.", ka: "12-დან 6 = 50%, საშუალო ეკრანებიდან." } },
        { q: { en: "Can you rename Bootstrap's `btn` class?", ka: "შეგიძლია Bootstrap-ის `btn` კლასის გადარქმევა?" }, a: [{ en: "No, add your own class next to it", ka: "არა, მის გვერდით საკუთარი კლასი დაამატე" }, { en: "Yes, any name works", ka: "კი, ნებისმიერი სახელი იმუშავებს" }], c: 0, why: { en: "Its styles are written for that exact class name.", ka: "მისი სტილი სწორედ ამ სახელისთვისაა დაწერილი." } }
      ],
      links: [{ t: "Bootstrap docs", u: "https://getbootstrap.com/" }, { t: "Accordion", u: "https://getbootstrap.com/docs/5.3/components/accordion/" }]
    }
  ]
});
